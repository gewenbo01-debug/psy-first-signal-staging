"""Offline tests for Sky Relay Duo, run with python3 -B duo-contract/test_contract.py.

Use psy_user_cli v0.1.2 on PATH. Set SKY_RELAY_VM to the optional native adapter
documented in contract/verify_vm.rs to run against the unchanged compiled methods.
The fixtures contain public hash roots and two previously completed signatures per
round. No secrets, wallet, node, or live session are required.
"""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT.parent / "scripts"))
from psy_output import loads_result

VM = os.environ.get("SKY_RELAY_VM")
OPEN, SETTLE = "open_duo", "settle_duo"
SLOTS = 20
EMPTY = [0] * SLOTS
WALLET = 1 << 32
CP = 399820
FIRST, SECOND = json.loads((ROOT / "vectors.json").read_bytes())
UID, CID = FIRST["uid"], FIRST["cid"]


def opening(vector):
    # Public keys use decimal strings to keep Goldilocks field elements exact.
    return [vector["round"] - 1, vector["course"], *vector["nonce"],
            *map(int, vector["captain"]), *map(int, vector["wing"])]


def settlement(vector):
    return [vector["round"], vector["moves"], *map(int, vector["sigA"]), *map(int, vector["sigB"])]


START, PERFECT = opening(FIRST), settlement(FIRST)
ACTIVE = [1, 18065, CP + 180, 1, 0, 0, 0, 0, *START[2:]]


def cli_fixture(artifact, target):
    """Only the CLI needs a disposable copy to set caller ID and initial slots."""
    data = json.loads(artifact.read_bytes())
    for circuit in data["circuit_definitions"]:
        ops = circuit["definitions"]
        caller, = [op for op in ops if op["op_type"] == 79]
        caller["op_type"] = 49  # The unused --nonce carries the caller contract ID.
        start = 1 + max(op["index"] for op in ops if op["data_type"] == 0)
        circuit["circuit_inputs"].extend(range(start, start + 2 + SLOTS))
        # Execute an additional slot write at step zero without renumbering commands.
        circuit["state_commands"].append({
            "type": "SetContractStateSlotRange", "sub_slot_index": start,
            "condition": start + 1, "value": list(range(start + 2, start + 2 + SLOTS)),
        })
        circuit["state_command_resolution_indices"].append(0)
    target.write_text(json.dumps(data))


def execute(cmd, request=None):
    proc = subprocess.run(cmd, input=request, text=True, capture_output=True, timeout=30)
    if proc.returncode:
        raise RuntimeError(proc.stderr or proc.stdout)
    return loads_result(proc.stdout) if request is None else json.loads(proc.stdout)


def cli(artifact, method, args, uid=UID, cid=CID, cp=CP, caller=0):
    return execute([
        "psy_user_cli", "simulate", "--circuit-defs-path", artifact, "--method", method,
        "--user-id", str(uid), "--contract-id", str(cid), "--checkpoint-id", str(cp),
        "--nonce", str(caller), "--format", "json",
        *(word for arg in args for word in ("--inputs", str(arg))),
    ])


class SimulationOutput(unittest.TestCase):
    prefix = (
        "2026-12-22T03:56:19.448037Z  INFO client_prover/psy_cli/psy_user_cli/src/main.rs:320: psy user cli\n"
        "2026-12-22T03:56:19.448828Z  INFO client_prover/psy_cli/psy_user_cli/src/subcommand/simulate.rs:12: simulating contract method: open_duo\n"
    )

    def test_raw_and_logged_results(self):
        for success in (True, False):
            result = {"success": success, "failure": None if success else {"message": "stale round"}}
            body = json.dumps(result, indent=2)
            for text in (body, self.prefix + body, (self.prefix + body).replace("\n", "\r\n")):
                self.assertEqual(loads_result(text), result)
                self.assertEqual(loads_result(text.encode()), result)

    def test_invalid_output_is_not_skipped(self):
        body = '{"success":true}'
        for text in ("", "[]", "broken\n" + body, "INFO noise\n" + body, body + body,
                     body + "\n" + self.prefix, self.prefix + "!", self.prefix + "junk\n" + body,
                     self.prefix.replace("INFO", "ERROR") + body, self.prefix + '{"success":'):
            with self.subTest(text=text), self.assertRaises(json.JSONDecodeError):
                loads_result(text)

    def test_nonzero_exit_and_native_adapter_remain_strict(self):
        proc = subprocess.CompletedProcess([], 1, self.prefix + '{"success":true}', "simulator error")
        with patch.object(subprocess, "run", return_value=proc):
            with self.assertRaisesRegex(RuntimeError, "simulator error"):
                execute(["psy_user_cli", "simulate"])
            proc.returncode = 0
            with self.assertRaises(json.JSONDecodeError):
                execute(["verify"], "[]")


class DuoContract(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        tmp = tempfile.TemporaryDirectory()
        cls.addClassCleanup(tmp.cleanup)
        cls.build = Path(tmp.name)
        subprocess.run([
            "psy_user_cli", "compile", "--source", ROOT / "main.psy.rs", "--output-dir", cls.build,
        ], check=True, stdout=subprocess.DEVNULL, timeout=30)
        cls.artifact = cls.build / "compilation_artifact.json"
        cls.fixture = cls.build / "fixture.json"
        if not VM:
            cli_fixture(cls.artifact, cls.fixture)

    def simulate(self, method, args, state, *, uid=UID, cid=CID, cp=CP, caller=None):
        self.assertEqual(len(args), {OPEN: 14, SETTLE: 50}[method])
        self.assertEqual(len(state), SLOTS)
        if VM:
            return execute([VM, self.build / "circuit_defs.json"],
                           json.dumps([method, uid, cid, caller, cp, state, args]))
        result = cli(self.fixture, method, [*args, 0, 1, *state], uid, cid, cp,
                     WALLET if caller is None else caller)
        seed = result["state_writes"].pop(0)
        self.assertEqual((seed["slot_index"], seed["new_value"]), (0, state))
        return result

    def reject(self, reason, method, args, state, **context):
        result = self.simulate(method, args, state, **context)
        self.assertFalse(result["success"])
        self.assertEqual(result["failure"]["message"], reason)

    def apply(self, method, args, state, event, cp=CP):
        result = self.simulate(method, args, state, cp=cp)
        self.assertTrue(result["success"], result["failure"])
        self.assertEqual(result["events"], [{
            "user_id": UID, "contract_id": CID, "checkpoint_id": cp, "data": event,
        }])
        updated = state.copy()
        for write in result["state_writes"]:
            self.assertEqual((write["user_id"], write["contract_id"]), (UID, CID))
            if write["condition"]:
                start = write["slot_index"]
                updated[start:start + len(write["new_value"])] = write["new_value"]
        return updated

    def test_build_and_abi(self):
        for name in ("abi.json", "contract_code.bin", "circuit_defs.json", "compilation_artifact.json"):
            self.assertEqual((self.build / name).read_bytes(), (ROOT / "build" / name).read_bytes(), name)
        abi = json.loads(self.artifact.read_bytes())["abi"]["contract"]
        self.assertEqual(abi["state_layout"]["slot_count"], SLOTS)
        fields = "round course deadline status last_moves last_hits best_hits finished nonce".split()
        self.assertEqual([(s["offset"], s["name"]) for s in abi["state"]],
                         [*enumerate(fields), (12, "captain"), (16, "wing")])
        self.assertEqual([(m["name"], m["method_id"], m["input_felt_count"],
                           [i["name"] for i in m["inputs"]]) for m in abi["methods"]], [
            (OPEN, 788934269, 14, ["expected_round", "course", "nonce", "captain", "wing"]),
            (SETTLE, 2711772114, 50, ["round", "moves", "sigA", "sigB"]),
        ])

    def test_direct_wallet(self):
        for method, args, state in [(OPEN, START, EMPTY), (SETTLE, PERFECT, ACTIVE)]:
            result = cli(self.artifact, method, args)  # Default CLI caller is contract 0.
            self.assertFalse(result["success"])
            self.assertEqual(result["failure"]["message"], "direct wallet call required")
            self.reject("direct wallet call required", method, args, state, caller=CID + 1)

    def test_open_guards(self):
        for uid in (0, 1 << 24):
            self.reject("registered pilot required", OPEN, START, EMPTY, uid=uid)
        self.reject("stale round", OPEN, START, ACTIVE)
        self.reject("unknown course", OPEN, [0, 18066, *START[2:]], EMPTY)
        self.reject("round limit reached", OPEN, [0xffffffff, *START[1:]], [0xffffffff, *EMPTY[1:]])
        self.reject("deadline overflow", OPEN, START, EMPTY, cp=(1 << 32) - 180)
        for course in (18065, 25625, 25185, 33929):
            args = [0, course, 0, 0, 0, 0xffffffff, *START[6:]]
            state = self.apply(OPEN, args, EMPTY, [1, UID, 1, course, 0xffffffff], 0xffffffff - 180)
            self.assertEqual(state, [1, course, 0xffffffff, 1, 0, 0, 0, 0, *args[2:]])

    def test_nonce_and_keys(self):
        for index in range(2, 6):
            args = START.copy()
            args[index] = 1 << 32
            self.reject("invalid nonce limb", OPEN, args, EMPTY)
        for index, name in ((2, "nonce"), (6, "captain key"), (10, "wing key")):
            args = START.copy()
            args[index:index + 4] = [0] * 4
            self.reject("empty " + name, OPEN, args, EMPTY)
        self.reject("duplicate route keys", OPEN, [*START[:10], *START[6:10]], EMPTY)

    def test_two_rounds_expiry_and_replay(self):
        active = self.apply(OPEN, START, EMPTY, [1, UID, 1, 18065, 400000])
        self.assertEqual(active, ACTIVE)
        self.reject("no open session", SETTLE, PERFECT, EMPTY)
        self.reject("session expired", SETTLE, PERFECT, active, cp=400001)
        first = self.apply(SETTLE, PERFECT, active, [2, UID, 1, 18065, 18065, 8, 8, 1], 400000)
        self.assertEqual(first, [1, 18065, 400000, 2, 18065, 8, 8, 1, *START[2:]])
        self.reject("no open session", SETTLE, PERFECT, first, cp=400000)
        args = opening(SECOND)
        second = self.apply(OPEN, args, first, [1, UID, 2, 25625, 400190], 400010)
        self.assertEqual(second, [2, 25625, 400190, 1, 18065, 8, 8, 1, *args[2:]])
        self.reject("stale round", SETTLE, PERFECT, second, cp=400011)
        self.reject("invalid captain signature", SETTLE, [2, *PERFECT[1:]], second, cp=400011)
        done = self.apply(SETTLE, settlement(SECOND), second, [2, UID, 2, 25625, 0, 2, 8, 2], 400011)
        self.assertEqual(done, [2, 25625, 400190, 2, 0, 2, 8, 2, *args[2:]])

    def test_replacement_even_with_same_commitments(self):
        # Reopening even with the old nonce, course and roots changes the signed round.
        new = self.apply(OPEN, [1, *START[1:]], ACTIVE, [1, UID, 2, 18065, 400001], CP + 1)
        self.reject("stale round", SETTLE, PERFECT, new, cp=CP + 1)
        self.reject("invalid captain signature", SETTLE, [2, *PERFECT[1:]], new, cp=CP + 1)

    def test_domain_separation(self):
        reason = "invalid captain signature"
        self.reject(reason, SETTLE, PERFECT, ACTIVE, cid=CID + 1)
        self.reject(reason, SETTLE, PERFECT, ACTIVE, uid=UID + 1)
        self.reject(reason, SETTLE, PERFECT, [1, 25625, *ACTIVE[2:]])
        for slot in range(8, 12):
            state = ACTIVE.copy()
            state[slot] ^= 1
            self.reject(reason, SETTLE, PERFECT, state)
        # Swapping both roots AND signatures still fails because each role is bound.
        swapped_state = [*ACTIVE[:12], *ACTIVE[16:], *ACTIVE[12:16]]
        swapped_args = [*PERFECT[:2], *PERFECT[26:], *PERFECT[2:26]]
        self.reject(reason, SETTLE, swapped_args, swapped_state)

    def test_both_signatures_required(self):
        reason = "invalid captain signature"
        self.reject(reason, SETTLE, [1, 0, *PERFECT[2:]], ACTIVE)
        self.reject(reason, SETTLE, [1, 18065, *([0] * 24), *PERFECT[26:]], ACTIVE)
        self.reject("invalid wing signature", SETTLE, [*PERFECT[:26], *([0] * 24)], ACTIVE)
        self.reject("invalid wing signature", SETTLE, [*PERFECT[:26], *PERFECT[2:26]], ACTIVE)
        for slot in range(12, 20):
            state = ACTIVE.copy()
            state[slot] ^= 1
            self.reject(reason if slot < 16 else "invalid wing signature", SETTLE, PERFECT, state)
        for index in range(2, 50):
            args = PERFECT.copy()
            args[index] ^= 1
            self.reject(reason if index < 26 else "invalid wing signature", SETTLE, args, ACTIVE)

    def test_invalid_routes(self):
        self.reject("extra gate data", SETTLE, [1, 65536, *PERFECT[2:]], ACTIVE)
        for gate in range(8):
            self.reject("invalid lane", SETTLE, [1, 3 << (gate * 2), *PERFECT[2:]], ACTIVE)


if __name__ == "__main__":
    unittest.main()

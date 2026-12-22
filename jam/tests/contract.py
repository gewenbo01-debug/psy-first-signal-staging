"""Run python3 -B tests/contract.py with Node.js 22 and psy_user_cli on PATH. Offline only.

Use the psy-0.1.2 toolchain's bin directory. Its psy_user_cli reports 0.1.0.
The CLI cannot set caller_contract_id or pre-load state. Tests use a temporary
copy with those two simulator inputs exposed. For a second run against the exact
unchanged circuits, set SKY_RELAY_VM to the native contract/verify_vm.rs adapter.
"""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from psy_output import loads_result


ROOT = Path(__file__).resolve().parents[1] / "contract"
BUILD = ROOT / "build"
VM = os.environ.get("SKY_RELAY_VM")
CID, UID = 3141, 1048579
WALLET = 1 << 32  # Psy DEFAULT_CALLER_CONTRACT_ID_U64
COURSES = [18065, 25625, 25185, 33929]
OPEN, SETTLE = "open_session", "settle"

# Public browser receipt keys. The contract checks the 16 coordinate limbs
# when opening a round. A separate one-time key authenticates the final route.
PK = [
    2824675509, 1769920582, 2174917162, 2836670676, 2183350845, 225649724, 4205016332, 4082147456,
    2639146889, 595147270, 2033781448, 564634950, 809458587, 4022434316, 2773077606, 222860963,
]
SECOND_PK = [
    2500491798, 4234268767, 851592740, 3359549890, 1018047275, 823324855, 314663998, 369653261,
    2723795109, 237877677, 3289372994, 3845859543, 4110246085, 657292815, 2124719780, 2917511231,
]
SLOTS = 28
EMPTY = [0] * SLOTS


def route_fixtures():
    """Sign each route once with a fresh browser key, preserving 64-bit felts."""
    routes = [*COURSES, 0, *(3 << (2 * gate) for gate in range(8))]
    program = """
        import assert from 'node:assert/strict';
        import { createOnce, verify } from './src/route-key.js';
        import { twoToOne } from './src/poseidon.js';
        const rows = JSON.parse(process.argv[1]).map(moves => {
            const key = createOnce();
            const signature = key.record(moves);
            assert.equal(verify(key.pk, moves, signature), true);
            assert.throws(() => key.record(moves));
            // Anyone can advance the first hash chain from 0 to 1. A forgery
            // still needs an earlier point on one of the checksum chains.
            let advanced = [];
            if (moves === 0) {
                const first = twoToOne(signature.slice(0, 4).map(BigInt), [0n, 0n, 1n, 7n]);
                advanced = [...first.map(String), ...signature.slice(4)];
                assert.equal(verify(key.pk, 1, advanced), false);
            }
            return [moves, key.pk, signature, advanced];
        });
        process.stdout.write(JSON.stringify(rows));
    """
    result = subprocess.run(
        ["node", "--input-type=module", "-e", program, json.dumps(routes)],
        cwd=ROOT.parent, check=True, text=True, stdout=subprocess.PIPE, timeout=30,
    )
    return {moves: tuple([int(word) for word in words] for words in (pk, sig, advanced))
            for moves, pk, sig, advanced in json.loads(result.stdout)}


def cli_fixture(artifact, path):
    """Supply only the missing execution context in a disposable artifact copy."""
    data = json.loads(artifact.read_bytes())
    for circuit in data["circuit_definitions"]:
        ops = circuit["definitions"]
        # Map GetCallerContractId to the CLI's otherwise unused --nonce input.
        caller, = [op for op in ops if op["op_type"] == 79]
        caller["op_type"] = 49  # GetNonce
        # Load the initial state at step 0. Append the command so that existing
        # state reads, writes and command references retain their original IDs.
        start = 1 + max(op["index"] for op in ops if op["data_type"] == 0)
        circuit["circuit_inputs"].extend(range(start, start + 2 + SLOTS))
        circuit["state_commands"].append({
            "type": "SetContractStateSlotRange", "sub_slot_index": start,
            "condition": start + 1, "value": list(range(start + 2, start + 2 + SLOTS)),
        })
        circuit["state_command_resolution_indices"].append(0)
    path.write_text(json.dumps(data))


def execute(cmd, request=None):
    result = subprocess.run(cmd, input=request, text=True, capture_output=True, timeout=30)
    if result.returncode:
        if "CastU32: invalid u32 value" in result.stderr:
            raise OverflowError(result.stderr)
        raise RuntimeError(result.stderr or result.stdout)
    return loads_result(result.stdout) if cmd[1] == "simulate" else json.loads(result.stdout)


def cli(artifact, method, args, uid=UID, cid=CID, checkpoint=399910, nonce=0):
    return execute([
        "psy_user_cli", "simulate", "--circuit-defs-path", artifact,
        "--method", method, "--user-id", str(uid), "--contract-id", str(cid),
        "--checkpoint-id", str(checkpoint), "--nonce", str(nonce), "--format", "json",
        *(part for arg in args for part in ("--inputs", str(arg))),
    ])


class SkyRelayTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        tmp = tempfile.TemporaryDirectory()
        cls.addClassCleanup(tmp.cleanup)
        cls.build = Path(tmp.name)
        cls.routes = route_fixtures()
        cls.root, signature, _ = cls.routes[18065]
        cls.start = [0, 18065, *PK, *cls.root]
        cls.active = [1, 18065, 400000, 1, 0, 0, 0, 0, *PK, *cls.root]
        cls.perfect = [1, 18065, *signature]
        subprocess.run([
            "psy_user_cli", "compile", "--source", ROOT / "main.psy.rs", "--output-dir", cls.build,
        ], check=True, stdout=subprocess.DEVNULL, timeout=30)
        cls.artifact = cls.build / "compilation_artifact.json"
        cls.fixture = cls.build / "cli-test-only.json"
        if not VM:
            cli_fixture(cls.artifact, cls.fixture)

    def simulate(self, method, args, state=EMPTY, *, uid=UID, cid=CID, checkpoint=399910, caller=None):
        self.assertEqual(len(args), {OPEN: 22, SETTLE: 26}[method])
        self.assertEqual(len(state), SLOTS)
        if VM:
            return execute([VM, self.build / "circuit_defs.json"],
                           json.dumps([method, uid, cid, caller, checkpoint, state, args]))
        result = cli(self.fixture, method, [*args, 0, 1, *state], uid, cid, checkpoint,
                     WALLET if caller is None else caller)
        seed = result["state_writes"].pop(0)
        self.assertEqual((seed["slot_index"], seed["new_value"]), (0, state))
        return result

    def reject(self, reason, *args, **kwargs):
        result = self.simulate(*args, **kwargs)
        self.assertFalse(result["success"])
        self.assertEqual(result["failure"]["message"], reason)

    def apply(self, method, args, state, event, checkpoint=399910):
        result = self.simulate(method, args, state, checkpoint=checkpoint)
        self.assertTrue(result["success"], result["failure"])
        self.assertEqual(result["events"], [{
            "user_id": UID, "contract_id": CID, "checkpoint_id": checkpoint, "data": event,
        }])
        slots = state.copy()
        for write in result["state_writes"]:
            self.assertEqual((write["user_id"], write["contract_id"]), (UID, CID))
            if write["condition"]:
                start = write["slot_index"]
                slots[start:start + len(write["new_value"])] = write["new_value"]
        return slots

    def test_reproducible_build_and_abi(self):
        for name in ("abi.json", "contract_code.bin", "circuit_defs.json", "compilation_artifact.json"):
            self.assertEqual((self.build / name).read_bytes(), (BUILD / name).read_bytes(), name)
        abi = json.loads(self.artifact.read_bytes())["abi"]["contract"]
        self.assertEqual(abi["state_layout"]["slot_count"], SLOTS)
        fields = "round course deadline status last_moves last_hits best_hits finished pk".split()
        self.assertEqual([(s["offset"], s["name"]) for s in abi["state"]],
                         [*enumerate(fields), (24, "route_key")])
        self.assertEqual([(m["name"], m["method_id"], m["input_felt_count"],
                           [i["name"] for i in m["inputs"]]) for m in abi["methods"]], [
            (OPEN, 2127440940, 22, ["expected_round", "course", "pk", "key"]),
            (SETTLE, 142181694, 26, ["round", "moves", "sig"]),
        ])

    def test_direct_wallet_only(self):
        for method, args, state in [(OPEN, self.start, EMPTY), (SETTLE, self.perfect, self.active)]:
            # The unmodified artifact sees the CLI's default caller, contract 0.
            result = cli(self.artifact, method, args)
            self.assertFalse(result["success"])
            self.assertEqual(result["failure"]["message"], "direct wallet call required")
            self.reject("direct wallet call required", method, args, state, caller=3142)

    def test_open_guards_and_replacement(self):
        self.reject("registered pilot required", OPEN, self.start, uid=0)
        self.reject("registered pilot required", OPEN, self.start, uid=1 << 24)
        self.reject("unknown course", OPEN, [0, 18066, *PK, *self.root])
        self.reject("stale round", OPEN, self.start, self.active)
        self.reject("empty public key", OPEN, [0, 18065, *([0] * 16), *self.root])
        self.reject("empty route key", OPEN, [0, 18065, *PK, 0, 0, 0, 0])
        self.reject("deadline overflow", OPEN, self.start, checkpoint=(1 << 32) - 90)
        self.reject("round limit reached", OPEN, [0xffffffff, *self.start[1:]], [0xffffffff, *EMPTY[1:]])
        root, _, _ = self.routes[33929]
        fresh = self.apply(OPEN, [1, 33929, *SECOND_PK, *root], self.active,
                           [1, UID, 2, 33929, 400001], 399911)
        self.assertEqual(fresh, [2, 33929, 400001, 1, 0, 0, 0, 0, *SECOND_PK, *root])
        self.reject("stale round", SETTLE, self.perfect, fresh)
        self.reject("no open session", SETTLE, self.perfect, EMPTY)

    def test_signed_scoring_expiry_and_replay(self):
        for moves in [*COURSES, 0]:
            with self.subTest(moves=moves):
                course, hits = (moves, 8) if moves else (18065, 2)
                root, sig, _ = self.routes[moves]
                active = self.apply(OPEN, [0, course, *PK, *root], EMPTY, [1, UID, 1, course, 400000])
                self.assertEqual(active, [1, course, 400000, 1, 0, 0, 0, 0, *PK, *root])
                args = [1, moves, *sig]
                self.reject("session expired", SETTLE, args, active, checkpoint=400001)
                event = [2, UID, 1, course, moves, hits, hits, 1]
                done = self.apply(SETTLE, args, active, event, 400000)
                self.assertEqual(done, [1, course, 400000, 2, moves, hits, hits, 1, *PK, *root])
                self.reject("no open session", SETTLE, args, done, checkpoint=400000)

    def test_invalid_paths(self):
        self.reject("extra gate data", SETTLE, [1, 65536, *self.perfect[2:]], self.active)
        for gate in range(8):
            moves = 3 << (gate * 2)
            root, sig, _ = self.routes[moves]
            self.reject("invalid lane", SETTLE, [1, moves, *sig], [*self.active[:24], *root])

    def test_second_round_rotates_key_and_keeps_best(self):
        first = self.apply(SETTLE, self.perfect, self.active, [2, UID, 1, 18065, 18065, 8, 8, 1], 399999)
        root, sig, _ = self.routes[0]
        second = self.apply(OPEN, [1, 25625, *SECOND_PK, *root], first, [1, UID, 2, 25625, 400120], 400030)
        self.assertEqual(second, [2, 25625, 400120, 1, 18065, 8, 8, 1, *SECOND_PK, *root])
        self.reject("stale round", SETTLE, self.perfect, second, checkpoint=400035)
        self.reject("invalid route signature", SETTLE, [2, *self.perfect[1:]], second, checkpoint=400035)
        final = self.apply(SETTLE, [2, 0, *sig], second, [2, UID, 2, 25625, 0, 2, 8, 2], 400035)
        self.assertEqual(final, [2, 25625, 400120, 2, 0, 2, 8, 2, *SECOND_PK, *root])

    def test_route_signature_binds_moves_and_key(self):
        reason = "invalid route signature"
        for slot in range(24, SLOTS):
            state = self.active.copy()
            state[slot] ^= 1
            self.reject(reason, SETTLE, self.perfect, state)
        for index in range(1, len(self.perfect)):
            args = self.perfect.copy()
            args[index] ^= 1
            self.reject(reason, SETTLE, args, self.active)

    def test_checksum_rejects_advanced_chain(self):
        root, _, advanced = self.routes[0]
        self.reject("invalid route signature", SETTLE, [1, 1, *advanced],
                    [*self.active[:24], *root])

    def test_public_key_limb_bounds(self):
        self.reject("invalid public key limb", OPEN, [0, 18065, *PK[:-1], 0xffffffff, *self.root])
        with self.assertRaises(OverflowError):
            self.simulate(OPEN, [0, 18065, *PK[:-1], 1 << 32, *self.root])


if __name__ == "__main__":
    unittest.main()

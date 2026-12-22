"""Offline Season 1 contract checks. Run python3 -B flight-contract/test_contract.py.

Put the psy-0.1.2 toolchain's bin directory on PATH. Its psy_user_cli reports
0.1.0. Set SKY_RELAY_VM to the optional adapter described
in contract/verify_vm.rs for exact native execution. No RPC or wallet.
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


ROOT = Path(__file__).resolve().parent
VM = os.environ.get("SKY_RELAY_VM")
UID, CID, CP = 994800, 123, 43000  # offline simulation only
DIRECT = 1 << 32
SYNC = "sync_pilot"
EMPTY = (0,) * 12  # 11 fields plus zero padding in the third four-word RPC leaf.
ALL = (2393, 150, 38294)


def execute(command, request=None):
    result = subprocess.run(command, text=True, input=request, capture_output=True, timeout=30)
    if result.returncode:
        raise RuntimeError(result.stderr or result.stdout)
    return loads_result(result.stdout) if command[1] == "simulate" else json.loads(result.stdout)


def compile_test(source, out, slots=len(EMPTY), *, native=False):
    subprocess.run(["psy_user_cli", "compile", "--source", source, "--output-dir", out],
                   check=True, timeout=30, stdout=subprocess.DEVNULL)
    if native:
        return
    # The CLI has no flags for initial state or direct wallet calls. Only in
    # a temporary fixture, supply the caller via the otherwise unused nonce
    # and inject the starting account slots before executing the method.
    artifact = json.loads((out / "compilation_artifact.json").read_bytes())
    for circuit in artifact["circuit_definitions"]:
        ops = circuit["definitions"]
        caller, = [op for op in ops if op["op_type"] == 79]
        caller["op_type"] = 49
        start = 1 + max(op["index"] for op in ops if op["data_type"] == 0)
        slot_inputs = list(range(start + 2, start + 2 + slots))
        circuit["circuit_inputs"].extend([start, start + 1, *slot_inputs])
        circuit["state_commands"].append({
            "type": "SetContractStateSlotRange", "sub_slot_index": start,
            "condition": start + 1, "value": slot_inputs,
        })
        circuit["state_command_resolution_indices"].append(0)
    (out / "fixture.json").write_text(json.dumps(artifact))


def cli(file, method, args, uid, cid, cp, caller):
    return execute([
        "psy_user_cli", "simulate", "--circuit-defs-path", file, "--method", method,
        "--user-id", str(uid), "--contract-id", str(cid), "--checkpoint-id", str(cp),
        "--nonce", str(caller), "--format", "json",
        *(word for n in args for word in ("--inputs", str(n))),
    ])


def trial(round_id, uid=UID):
    return 1 + ((uid * 37 + round_id * 811 + 137) % 4096)


class ContractRunner(unittest.TestCase):
    source_root = ROOT
    state_size = len(EMPTY)
    vm = VM

    @classmethod
    def setUpClass(cls):
        tmp = tempfile.TemporaryDirectory()
        cls.addClassCleanup(tmp.cleanup)
        cls.folder = Path(tmp.name)
        cls.build = cls.folder / "build"
        compile_test(cls.source_root / "main.psy.rs", cls.build, cls.state_size, native=bool(cls.vm))

    def run_method(self, args, state=EMPTY, *, method=SYNC, uid=UID, cid=CID, cp=CP,
                   caller=DIRECT, build=None):
        self.assertEqual(len(state), self.state_size)
        build = build or self.build
        if self.vm:
            request = json.dumps([method, uid, cid, caller, cp, state, args])
            return execute([self.vm, build / "circuit_defs.json"], request)
        result = cli(build / "fixture.json", method, [*args, 0, 1, *state], uid, cid, cp, caller)
        seed = result["state_writes"].pop(0)
        self.assertEqual((seed["slot_index"], seed["new_value"]), (0, list(state)))
        return result

    def reject(self, reason, *args, **kw):
        result = self.run_method(*args, **kw)
        self.assertFalse(result["success"])
        self.assertEqual(result["failure"]["message"], reason)

    def apply_writes(self, result, state):
        self.assertTrue(result["success"], result["failure"])
        self.assertEqual(result["outputs"], [])
        updated = list(state)
        for write in result["state_writes"]:
            self.assertEqual((write["user_id"], write["contract_id"]), (UID, CID))
            i, words = write["slot_index"], write["new_value"]
            self.assertTrue(0 <= i < i + len(words) <= self.fields)
            if write["condition"]:
                updated[i:i + len(words)] = words
        return updated

    def check_artifact(self):
        files = ("abi.json", "contract_code.bin", "circuit_defs.json", "compilation_artifact.json")
        for name in files:
            self.assertEqual((self.build / name).read_bytes(), (self.source_root / "build" / name).read_bytes(), name)
        artifact = json.loads((self.build / files[-1]).read_bytes())
        abi = artifact["abi"]["contract"]
        self.assertEqual(abi["state_layout"]["slot_count"], self.fields)
        circuit, = artifact["circuit_definitions"]
        self.assertLessEqual({cmd["type"] for cmd in circuit["state_commands"]}, {
            "GetSelfUserCurrentContractStateSlotSingle",
            "SetContractStateSlotSingle", "SetContractStateSlotRange",
        })
        return abi

    def check_direct_call(self, method, args, state):
        # The unadjusted CLI simulates an indirect call by default.
        original = cli(self.build / "compilation_artifact.json", method, args, UID, CID, CP, 0)
        self.assertFalse(original["success"])
        self.assertEqual(original["failure"]["message"], "direct wallet call required")
        self.reject("direct wallet call required", args, state, method=method, caller=CID + 1)
        for uid in (0, 1 << 21):
            self.reject("registered pilot required", args, state, method=method, uid=uid)


class PassportContract(ContractRunner):
    fields = 11

    def commit(self, args, state=EMPTY, *, cp=CP):
        result = self.run_method(args, state, cp=cp)
        updated = self.apply_writes(result, state)
        expected, crew, stars, sprint, dusk, signal, slot = args
        mask = state[1] | int(bool(stars)) | (2 if sprint else 0) | (4 if dusk else 0)
        trials = state[3] + int(bool(signal))
        xp = (mask.bit_count() + trials) * 50
        days = list(state[8:11])
        if slot:
            days[slot - 1] = cp
        self.assertEqual(updated, [
            expected + 1, mask, crew, trials, xp, 1 + xp // 100, cp,
            cp if signal else state[7], *days, 0,
        ])
        self.assertEqual(result["events"], [{
            "user_id": UID, "contract_id": CID, "checkpoint_id": cp,
            "data": [1, UID, expected + 1, mask, xp, crew, cp, slot],
        }])
        return updated

    def test_reproducible_build_and_closed_entry_points(self):
        abi = self.check_artifact()
        self.assertEqual(abi["state_tree_height"], 4)
        names = "round mask crew trials xp level last_cp trial_cp day_a day_b day_c".split()
        self.assertEqual([(s["offset"], s["name"]) for s in abi["state"]], list(enumerate(names)))
        # No XP, level, timestamp, recipient, transfer or admin method.
        method, = abi["methods"]
        self.assertEqual((method["name"], method["input_felt_count"]), (SYNC, 7))
        self.assertEqual([p["name"] for p in method["inputs"]],
                         ["expected", "crew", "stars", "sprint", "dusk", "signal", "slot"])

    def test_caller_and_staging_uid(self):
        self.check_direct_call(SYNC, [0, 1, *ALL, trial(0), 1], EMPTY)

    def test_ordered_day_slots(self):
        state = self.commit([0, 1, 2393, 0, 0, 0, 1], cp=CP - 20000)
        state = self.commit([1, 1, 0, 150, 0, 0, 2], state, cp=CP - 10000)
        state = self.commit([2, 1, 0, 0, 38294, trial(2), 3], state)
        self.assertEqual(state[8:12], [CP - 20000, CP - 10000, CP, 0])
        self.assertEqual(state[4:6], [200, 3])

    def test_mission_sets_and_stale_or_duplicate_writes(self):
        for mask in range(1, 8):
            moves = [move if mask & (1 << i) else 0 for i, move in enumerate(ALL)]
            state = self.commit([0, 2, *moves, 0, 1])
            self.assertEqual(state[1], mask)
            self.reject("stale round", [0, 2, *moves, 0, 2], state, cp=CP + 1)
            self.reject("duplicate stamp", [1, 2, *ALL, 0, 2], state, cp=CP + 1)
            self.reject("companion locked", [1, 3, *ALL, 0, 2], state, cp=CP + 1)
            if mask != 7:
                remaining = [0 if taken else move for taken, move in zip(moves, ALL)]
                self.commit([1, 2, *remaining, trial(1), 2], state, cp=CP + 1)
        for move in (38294, 38297, 39257):
            state = self.commit([0, 3, 2393, 150, move, trial(0), 1])
            self.assertEqual(state[4:6], [200, 3])
        self.reject("no new progress", [0, 1, 0, 0, 0, 0, 1])
        self.reject("stale round", [1, 1, *ALL, 0, 0])
        self.reject("invalid checkpoint", [0, 1, *ALL, 0, 1], cp=0)
        self.reject("invalid checkpoint", [0, 1, *ALL, 0, 1], cp=1 << 32)
        self.reject("invalid checkpoint", [1, 3, 0, 0, 0, trial(1), 2], state, cp=CP)
        for crew in (0, 4):
            self.reject("unknown companion", [0, crew, *ALL, 0, 1])
        for slot in (4, CP):
            self.reject("invalid day slot", [0, 1, *ALL, 0, slot])

    def test_fabricated_progress_and_wrong_signal(self):
        for i, label in enumerate(("Starweave", "Sprint", "Duskseed")):
            for value in (ALL[i] + 1, ALL[(i + 1) % 3], 200, 4900):
                moves = list(ALL)
                moves[i] = value
                self.reject(f"invalid {label} path", [0, 1, *moves, 0, 1])
        self.reject("complete all games first", [0, 1, 2393, 150, 0, trial(0), 1])
        for signal in (trial(1), trial(0, UID + 1), 4097):
            self.reject("wrong signal", [0, 1, *ALL, signal, 1])
        self.reject("wrong signal", [0, 1, *ALL, trial(0), 1], uid=UID + 1)

    def test_trial_cooldown_and_season_limit(self):
        state = self.commit([0, 1, *ALL, trial(0), 1])
        self.reject("signal cooling down", [1, 1, 0, 0, 0, trial(1), 2], state, cp=CP + 7199)
        self.reject("wrong signal", [1, 1, 0, 0, 0, trial(0), 2], state, cp=CP + 7200)
        for i in range(1, 95):
            state = self.commit([i, 1, 0, 0, 0, trial(i), i + 1 if i <= 2 else 0],
                                state, cp=CP + i * 7200)
        self.assertEqual(state[3:6], [95, 4900, 50])
        self.reject("season limit", [95, 1, 0, 0, 0, trial(95), 0], state, cp=CP + 95 * 7200)


if __name__ == "__main__":
    unittest.main()

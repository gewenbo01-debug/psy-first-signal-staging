"""Run python3 -B tests/contract.py with psy_user_cli on PATH. Offline only.

The CLI cannot set caller_contract_id or pre-load state. Tests use a temporary
copy with those two simulator inputs exposed. For a second run against the exact
unchanged circuits, set SKY_RELAY_VM to the native contract/verify_vm.rs adapter.
"""
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest


ROOT = Path(__file__).resolve().parents[1] / "contract"
BUILD = ROOT / "build"
VM = os.environ.get("SKY_RELAY_VM")
CID, UID = 3141, 1048579
WALLET = 1 << 32  # Psy DEFAULT_CALLER_CONTRACT_ID_U64
COURSES = [18065, 25625, 25185, 33929]
OPEN, SETTLE = "open_session", "settle"

# Public fixtures for round 1, course 18065, deadline 400000.
# Even the malformed paths below have real signatures over those exact words.
PK = [
    2824675509, 1769920582, 2174917162, 2836670676, 2183350845, 225649724, 4205016332, 4082147456,
    2639146889, 595147270, 2033781448, 564634950, 809458587, 4022434316, 2773077606, 222860963,
]
SIGNATURES = {
    18065: [
        1591715837, 3585002823, 1233447091, 4257328635, 2968459291, 3881430798, 3370202113, 2910979952,
        3227092278, 2279766835, 1820779138, 1928904277, 4195897078, 3263542179, 1206761724, 1599529862,
    ],
    0: [
        1600172726, 33679303, 4237714397, 4241751302, 3574431507, 3477425666, 4218232730, 4250852536,
        1040397281, 2305910835, 2606885, 1044979754, 1683161938, 3063466020, 2127354921, 170408082,
    ],
    3: [
        3262380362, 3198898335, 3984195835, 2017470023, 2626447703, 3864875505, 1091755805, 3853561328,
        1473014223, 3118293523, 1939059588, 3250565533, 3566039657, 4221242831, 1928217885, 1585055320,
    ],
    65536: [
        1754299235, 489787628, 4012242285, 1750891607, 3567753758, 2877751342, 60166546, 1780522355,
        2990882759, 1763393258, 336197342, 3752480378, 3380855033, 1033007121, 1022453172, 626597091,
    ],
}
EMPTY = [0] * 24
ACTIVE = [1, 18065, 400000, 1, 0, 0, 0, 0, *PK]
START = [0, 18065, *PK]
PERFECT = [1, 18065, *SIGNATURES[18065]]

# A distinct createSession() key for round 2, course 25625, deadline 400120.
SECOND_PK = [
    2500491798, 4234268767, 851592740, 3359549890, 1018047275, 823324855, 314663998, 369653261,
    2723795109, 237877677, 3289372994, 3845859543, 4110246085, 657292815, 2124719780, 2917511231,
]
SECOND_RUN = [
    2, 0,
    1284675849, 2850641447, 646970916, 1171175389, 2981320377, 934827389, 4135131459, 1361969889,
    4135780457, 2698385882, 2915575215, 1477545506, 3836511383, 4226559676, 2860810441, 430131901,
]


def cli_fixture(artifact, path):
    """Supply only the missing execution context in a disposable artifact copy."""
    data = json.loads(artifact.read_bytes())
    for circuit in data["circuit_definitions"]:
        ops = circuit["definitions"]
        # Map GetCallerContractId to the CLI's otherwise unused --nonce input.
        caller, = [op for op in ops if op["op_type"] == 79]
        caller["op_type"] = 49  # GetNonce
        # Load 24 initial felts at step 0. Append the command so that existing
        # state reads, writes and command references retain their original IDs.
        start = 1 + max(op["index"] for op in ops if op["data_type"] == 0)
        circuit["circuit_inputs"].extend(range(start, start + 26))
        circuit["state_commands"].append({
            "type": "SetContractStateSlotRange", "sub_slot_index": start,
            "condition": start + 1, "value": list(range(start + 2, start + 26)),
        })
        circuit["state_command_resolution_indices"].append(0)
    path.write_text(json.dumps(data))


def execute(cmd, request=None):
    result = subprocess.run(cmd, input=request, text=True, capture_output=True, timeout=30)
    if result.returncode:
        if "CastU32: invalid u32 value" in result.stderr:
            raise OverflowError(result.stderr)
        raise RuntimeError(result.stderr or result.stdout)
    return json.loads(result.stdout)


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
        subprocess.run([
            "psy_user_cli", "compile", "--source", ROOT / "main.psy.rs", "--output-dir", cls.build,
        ], check=True, stdout=subprocess.DEVNULL, timeout=30)
        cls.artifact = cls.build / "compilation_artifact.json"
        cls.fixture = cls.build / "cli-test-only.json"
        if not VM:
            cli_fixture(cls.artifact, cls.fixture)

    def simulate(self, method, args, state=EMPTY, *, uid=UID, cid=CID, checkpoint=399910, caller=None):
        self.assertEqual(len(args), 18)
        self.assertEqual(len(state), 24)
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
        self.assertEqual(abi["state_layout"]["slot_count"], 24)
        fields = "round course deadline status last_moves last_hits best_hits finished pk".split()
        self.assertEqual([(s["offset"], s["name"]) for s in abi["state"]], list(enumerate(fields)))
        self.assertEqual([(m["name"], m["method_id"], m["input_felt_count"],
                           [i["name"] for i in m["inputs"]]) for m in abi["methods"]], [
            (OPEN, 2518630453, 18, ["expected_round", "course", "pk"]),
            (SETTLE, 2227331213, 18, ["round", "moves", "sig"]),
        ])

    def test_direct_wallet_only(self):
        for method, args, state in [(OPEN, START, EMPTY), (SETTLE, PERFECT, ACTIVE)]:
            # The unmodified artifact sees the CLI's default caller, contract 0.
            result = cli(self.artifact, method, args)
            self.assertFalse(result["success"])
            self.assertEqual(result["failure"]["message"], "direct wallet call required")
            self.reject("direct wallet call required", method, args, state, caller=3142)

    def test_open_guards_and_replacement(self):
        for course in COURSES:
            opened = self.apply(OPEN, [0, course, *PK], EMPTY, [1, UID, 1, course, 400000])
            self.assertEqual(opened, [1, course, *ACTIVE[2:]])
        self.reject("registered pilot required", OPEN, START, uid=0)
        self.reject("registered pilot required", OPEN, START, uid=1 << 24)
        self.reject("unknown course", OPEN, [0, 18066, *PK])
        self.reject("stale round", OPEN, START, ACTIVE)
        self.reject("empty public key", OPEN, [0, 18065, *([0] * 16)])
        self.reject("deadline overflow", OPEN, START, checkpoint=(1 << 32) - 90)
        self.reject("round limit reached", OPEN, [0xffffffff, 18065, *PK], [0xffffffff, *EMPTY[1:]])
        fresh = self.apply(OPEN, [1, 33929, *PK], ACTIVE, [1, UID, 2, 33929, 400001], 399911)
        self.assertEqual(fresh, [2, 33929, 400001, *ACTIVE[3:]])
        self.reject("stale round", SETTLE, PERFECT, fresh)
        self.reject("no open session", SETTLE, PERFECT, EMPTY)

    def test_signed_scoring_expiry_and_replay(self):
        active = self.apply(OPEN, START, EMPTY, [1, UID, 1, 18065, 400000])
        self.reject("session expired", SETTLE, PERFECT, active, checkpoint=400001)
        for moves, hits in ((18065, 8), (0, 2)):
            args = [1, moves, *SIGNATURES[moves]]
            event = [2, UID, 1, 18065, moves, hits, hits, 1]
            done = self.apply(SETTLE, args, active, event, 400000)
            self.assertEqual(done, [1, 18065, 400000, 2, moves, hits, hits, 1, *PK])
            self.reject("no open session", SETTLE, args, done, checkpoint=400000)

    def test_invalid_paths_even_with_valid_signatures(self):
        self.reject("extra gate data", SETTLE, [1, 65536, *SIGNATURES[65536]], ACTIVE)
        for gate in range(8):
            self.reject("invalid lane", SETTLE, [1, 3 << (gate * 2), *SIGNATURES[3]], ACTIVE)

    def test_second_round_rotates_key_and_keeps_best(self):
        first = self.apply(SETTLE, PERFECT, ACTIVE, [2, UID, 1, 18065, 18065, 8, 8, 1], 399999)
        second = self.apply(OPEN, [1, 25625, *SECOND_PK], first, [1, UID, 2, 25625, 400120], 400030)
        self.assertEqual(second, [2, 25625, 400120, 1, 18065, 8, 8, 1, *SECOND_PK])
        self.reject("stale round", SETTLE, PERFECT, second, checkpoint=400035)
        self.reject("invalid session signature", SETTLE, SECOND_RUN, [*second[:8], *PK], checkpoint=400035)
        final = self.apply(SETTLE, SECOND_RUN, second, [2, UID, 2, 25625, 0, 2, 8, 2], 400035)
        self.assertEqual(final, [2, 25625, 400120, 2, 0, 2, 8, 2, *SECOND_PK])

    def test_signature_binds_context_and_moves(self):
        reason = "invalid session signature"
        self.reject(reason, SETTLE, PERFECT, ACTIVE, uid=UID + 1)
        self.reject(reason, SETTLE, PERFECT, ACTIVE, cid=CID + 1)
        self.reject(reason, SETTLE, [2, *PERFECT[1:]], [2, *ACTIVE[1:]])
        for slot in (1, 2, 8, 23):
            state = ACTIVE.copy()
            state[slot] = 25625 if slot == 1 else state[slot] ^ 1
            self.reject(reason, SETTLE, PERFECT, state)
        for index in range(1, 18):
            args = PERFECT.copy()
            args[index] ^= 1
            self.reject(reason, SETTLE, args, ACTIVE)

    def test_limb_bounds(self):
        for method, args, state, field in [(OPEN, START, EMPTY, "public key"), (SETTLE, PERFECT, ACTIVE, "signature")]:
            self.reject(f"invalid {field} limb", method, [*args[:-1], 0xffffffff], state)
            with self.assertRaises(OverflowError):
                self.simulate(method, [*args[:-1], 1 << 32], state)


if __name__ == "__main__":
    unittest.main()

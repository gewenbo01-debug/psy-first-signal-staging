"""Run python3 -B moon-contract/test_contract.py with Node and psy_user_cli on PATH.

Use the psy-0.1.2 toolchain's bin directory. Its psy_user_cli reports 0.1.0.
No key, wallet, RPC, or network is needed. Set SKY_RELAY_VM to the compiled
adapter from contract/verify_vm.rs to test the exact circuits in the native VM.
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
METHOD = "settle_moon"
UID, CID, CP = 42, 123, 43000  # simulator fixtures
WALLET = 1 << 32
MAX = (1 << 32) - 1
EMPTY = [0] * 8
PERFECT = 0xA5A659


def execute(cmd, request=None):
    proc = subprocess.run(cmd, input=request, text=True, capture_output=True, timeout=30)
    if proc.returncode:
        raise RuntimeError(proc.stderr or proc.stdout)
    return loads_result(proc.stdout) if cmd[1] == "simulate" else json.loads(proc.stdout)


def fixture(artifact, target):
    # The CLI has no initial-state or direct-wallet flag. Set up a test-only
    # circuit copy in the temporary directory, preserving the scored method.
    data = json.loads(artifact.read_bytes())
    circuit, = data["circuit_definitions"]
    ops = circuit["definitions"]
    caller, = [op for op in ops if op["op_type"] == 79]
    caller["op_type"] = 49  # supply caller via the otherwise unused nonce
    start = 1 + max(op["index"] for op in ops if op["data_type"] == 0)
    circuit["circuit_inputs"].extend(range(start, start + 2 + len(EMPTY)))
    circuit["state_commands"].append({
        "type": "SetContractStateSlotRange", "sub_slot_index": start, "condition": start + 1,
        "value": list(range(start + 2, start + 2 + len(EMPTY))),
    })
    circuit["state_command_resolution_indices"].append(0)
    target.write_text(json.dumps(data))


def cli(artifact, args, uid=UID, cp=CP, caller=0):
    return execute([
        "psy_user_cli", "simulate", "--circuit-defs-path", artifact, "--method", METHOD,
        "--user-id", str(uid), "--contract-id", str(CID), "--checkpoint-id", str(cp),
        "--nonce", str(caller), "--format", "json",
        *(word for n in args for word in ("--inputs", str(n))),
    ])


def from_game(words):
    # Drive the actual JavaScript scoring engine with the first valid input
    # at each wave boundary. Timeouts have no input.
    return execute(["node", "--input-type=module", "-e", """
        import {readFileSync} from 'node:fs'
        const {roundAt} = await import(process.argv[1])
        const starts = [0,2500,5000,7500,10000,12000,14000,16000,18000,19500,21000,22500]
        console.log(JSON.stringify(JSON.parse(readFileSync(0)).map(word => {
          const attempts = starts.map((at,i) => ({at, side: ' LR'[(word >>> (i * 2)) & 3]}))
                                 .filter(input => input.side !== ' ')
          const {done, catches, points, won} = roundAt(24000, attempts)
          if (!done) throw Error('Round still running')
          return [catches,points,Number(won)]
        })))
    """, (ROOT.parent / "src/game-moon-mirror.js").as_uri()], json.dumps(words))


class MoonMirrorContract(unittest.TestCase):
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
            fixture(cls.artifact, cls.fixture)

    def simulate(self, expected, moves, state=EMPTY, *, uid=UID, cp=CP, caller=None):
        self.assertEqual(len(state), 8)
        if VM:
            request = json.dumps([METHOD, uid, CID, caller, cp, state, [expected, moves]])
            return execute([VM, self.build / "circuit_defs.json"], request)
        result = cli(self.fixture, [expected, moves, 0, 1, *state], uid, cp,
                     WALLET if caller is None else caller)
        seed = result["state_writes"].pop(0)
        self.assertEqual((seed["slot_index"], seed["new_value"]), (0, state))
        return result

    def reject(self, reason, *args, **kwargs):
        result = self.simulate(*args, **kwargs)
        self.assertFalse(result["success"])
        self.assertEqual(result["failure"]["message"], reason)

    def settle(self, moves, state=EMPTY, cp=CP):
        result = self.simulate(state[0], moves, state, cp=cp)
        self.assertTrue(result["success"], result["failure"])
        self.assertEqual(result["outputs"], [])
        updated = state.copy()
        for write in result["state_writes"]:
            self.assertEqual((write["user_id"], write["contract_id"]), (UID, CID))
            self.assertTrue(0 <= write["slot_index"] < 8)
            self.assertEqual(len(write["new_value"]), 1)
            if write["condition"]:
                updated[write["slot_index"]] = write["new_value"][0]
        r, path, hits, points, best, wins, checkpoint, win = updated
        self.assertEqual([r, path, wins, checkpoint, best], [
            state[0] + 1, moves, state[5] + win, cp, max(state[4], points),
        ])
        self.assertEqual(result["events"], [{
            "user_id": UID, "contract_id": CID, "checkpoint_id": cp,
            "data": [1, UID, r, path, hits, points, best, win],
        }])
        return updated

    def test_reproducible_build_abi_and_only_local_state(self):
        for name in ("abi.json", "contract_code.bin", "circuit_defs.json", "compilation_artifact.json"):
            self.assertEqual((self.build / name).read_bytes(), (ROOT / "build" / name).read_bytes(), name)
        data = json.loads(self.artifact.read_bytes())
        abi = data["abi"]["contract"]
        self.assertEqual(abi["state_tree_height"], 3)
        self.assertEqual(abi["state_layout"]["slot_count"], 8)
        names = "round last_moves last_catches last_points best_points wins last_checkpoint last_win".split()
        self.assertEqual([(s["offset"], s["name"]) for s in abi["state"]], list(enumerate(names)))
        method, = abi["methods"]
        self.assertEqual([method["name"], method["method_id"], method["input_felt_count"],
                          method["output_felt_count"]], [METHOD, 643843111, 2, 0])
        self.assertEqual([i["name"] for i in method["inputs"]], ["expected_round", "moves"])
        circuit, = data["circuit_definitions"]
        # No cross-contract calls, account transfers, mint, or payout commands.
        self.assertEqual({op["type"] for op in circuit["state_commands"]}, {
            "GetSelfUserCurrentContractStateSlotSingle", "SetContractStateSlotSingle",
        })

    def test_authorized_caller(self):
        # Also verify that the original artifact rejects the CLI's default caller.
        result = cli(self.artifact, [0, PERFECT])
        self.assertFalse(result["success"])
        self.assertEqual(result["failure"]["message"], "direct wallet call required")
        self.reject("direct wallet call required", 0, PERFECT, caller=CID+1)
        for uid in (0, 1 << 24):
            self.reject("registered pilot required", 0, PERFECT, uid=uid)

    def test_matches_browser_scoring(self):
        routes = [PERFECT, 0, 0x555555, 0xAAAAAA, PERFECT ^ 0xFFFFFF]
        for i in range(12):
            # Every position, both possible kinds of miss.
            routes.extend([PERFECT & ~(3 << (2*i)), PERFECT ^ (3 << (2*i))])
        # Every prefix length followed by timeouts, including 8/9 boundary.
        routes.extend(PERFECT & ((1 << (2 * k)) - 1) for k in range(1, 12))
        for word, expected in zip(routes, from_game(routes), strict=True):
            with self.subTest(word=word):
                state = self.settle(word)
                self.assertEqual([state[2], state[3], state[7]], expected)

    def test_win_boundary_replay_best_and_total(self):
        eight = self.settle(PERFECT & 0xFFFF)
        self.assertEqual(eight, [1, PERFECT & 0xFFFF, 8, 980, 980, 0, CP, 0])
        self.reject("stale round", 0, eight[1], eight)
        self.reject("stale round", 2, PERFECT, eight)
        nine = self.settle(PERFECT & 0x3FFFF, eight, CP+1)
        self.assertEqual(nine, [2, PERFECT & 0x3FFFF, 9, 1110, 1110, 1, CP+1, 1])
        perfect = self.settle(PERFECT, nine, CP+2)
        self.assertEqual(perfect, [3, PERFECT, 12, 1500, 1500, 2, CP+2, 1])
        zero = self.settle(0, perfect, CP+3)
        self.assertEqual(zero, [4, 0, 0, 0, 1500, 2, CP+3, 0])
        self.reject("stale round", 2, PERFECT, zero)

    def test_invalid_pair_and_extra_bits(self):
        for i in range(12):
            self.reject("invalid choice", 0, PERFECT | (3 << (2*i)))
        for word in (1 << 24, PERFECT | (1 << 24), MAX, 1 << 32, 1 << 62, 0xffffffff00000000):
            self.reject("extra wave data", 0, word)

    def test_counter_bounds(self):
        almost = [MAX-1, 0, 0, 0, 0, MAX-1, CP, 0]
        final = self.settle(PERFECT, almost, MAX)
        self.assertEqual(final, [MAX, PERFECT, 12, 1500, 1500, MAX, MAX, 1])
        self.reject("round limit reached", MAX, PERFECT, final)
        self.reject("invalid win count", 0, PERFECT, [0,0,0,0,0,MAX,0,0])
        self.reject("checkpoint overflow", 0, PERFECT, cp=1 << 32)


if __name__ == "__main__":
    unittest.main()

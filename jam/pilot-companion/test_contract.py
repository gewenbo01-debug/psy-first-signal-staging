"""Exact native execution of the Season 1 companion contract in memory.

Use Python 3.10+, Node 22 and the mcp-16 Staging toolchain. From this folder
set PILOT_PSY_CLI to psy_user_cli, DARGO_STD_PATH to 902625f/psy-std/std.psy,
and PILOT_DEPS to the matching target/release/deps. Then run
    bash build_vm.sh /tmp/pilot-companion-vm
    PILOT_COMPANION_VM=/tmp/pilot-companion-vm python3 -B test_contract.py -v

The adapter injects a public account identifier into an isolated executor.
Nothing signs, proves, submits or contacts a chain. Fake IDs are local only.
"""
import hashlib
import json
import os
from pathlib import Path
import struct
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parent
PASSPORT = ROOT.parent / "flight-contract"
UID, ISSUER, CID, PASSPORT_ID = 42, 55, 777, 1642
DIRECT = 1 << 32
LIMIT = 1 << 21
DATES = [1000, 10000, 19000]
CP, DEADLINE = 19100, 19200
PUB = "768bc7b2e4b640398becc1b8549c50ff3cbb73a70946503a0d7982806000320e"
EMPTY = "0" * 64
GAMES = [2393, 150, 38294]


def run(command, request=None):
    result = subprocess.run(command, input=request, text=True, capture_output=True,
                            timeout=30, env={name: os.environ[name] for name in
                                             ["PATH", "HOME", "DARGO_STD_PATH"] if name in os.environ})
    if result.returncode:
        raise RuntimeError(result.stderr or result.stdout)
    return result.stdout


def hashes(*preimages):
    # Independently compute expected full-width field values in the Arcade SDK.
    source = """
        const {twoToOne} = await import(process.argv[1])
        console.log(JSON.stringify(JSON.parse(process.argv[2]).map(preimage=>{
          const words=preimage.map(BigInt)
          return twoToOne(words.slice(0,4),words.slice(4)).map(String)
        })))
    """
    result = run(["node", "--input-type=module", "-e", source,
                  (ROOT.parent / "src/poseidon.js").as_uri(), json.dumps(preimages)])
    return [list(map(int, row)) for row in json.loads(result)]


def leaf(state, owner, contract, slot, size=4):
    return [state.get((owner, contract, i), 0) for i in range(slot, slot + size)]


class Companion(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.vm = os.environ.get("PILOT_COMPANION_VM")
        if not cls.vm:
            raise RuntimeError("Build verify_native.rs and set PILOT_COMPANION_VM first.")

    def execute(self, state, method, inputs, *, actor=UID, key=EMPTY, cid=CID, cp=CP, caller=DIRECT,
                reject=None):
        origin = PASSPORT if method == "sync_pilot" else ROOT
        slots = [[*keyspace, value] for keyspace, value in state.items()]
        packet = json.dumps([method, actor, cid, caller, cp, key, slots, inputs])
        result = json.loads(run([self.vm, origin / "build/circuit_defs.json"], packet))
        if reject is not None:
            self.assertFalse(result["success"])
            self.assertEqual(result["failure"]["message"], reject)
            return result
        self.assertTrue(result["success"], result["failure"])
        self.assertEqual(result["outputs"], [])
        for item in result["state_writes"]:
            self.assertEqual((item["user_id"], item["contract_id"]), (actor, cid))
            if item["condition"]:
                for i, value in enumerate(item["new_value"], item["slot_index"]):
                    state[actor, cid, i] = value
        return result

    def passport(self, *, uid=UID, crew=2):
        state = {}
        for i, cp in enumerate(DATES):
            turns = [value if j == i else 0 for j, value in enumerate(GAMES)]
            trial = 1 + (uid * 37 + i * 811 + 137) % 4096 if i == 2 else 0
            self.execute(state, "sync_pilot", [i, crew, *turns, trial, i + 1],
                         actor=uid, cid=PASSPORT_ID, cp=cp)
            self.assertEqual(state[uid, PASSPORT_ID, 4], [50, 100, 200][i])
        self.assertEqual(leaf(state, uid, PASSPORT_ID, 8, 3), DATES)
        return state

    def authorize(self, state, *, uid=UID, crew=2, dates=DATES, deadline=DEADLINE,
                  actor=ISSUER, key=PUB, **kwargs):
        return self.execute(state, "authorize_pilot", [uid, crew, *dates, deadline],
                            actor=actor, key=key, **kwargs)

    def claim(self, state, *, issuer=ISSUER, deadline=DEADLINE, cp=CP+5, **kwargs):
        return self.execute(state, "claim_pilot", [issuer, deadline], cp=cp, **kwargs)

    def test_build_and_layout(self):
        cli = os.environ.get("PILOT_PSY_CLI", "psy_user_cli")
        with tempfile.TemporaryDirectory() as tmp:
            run([cli, "compile", "--source", ROOT / "main.psy", "--output-dir", tmp])
            for name in ["abi.json", "contract_code.bin", "compilation_artifact.json", "circuit_defs.json"]:
                self.assertEqual((Path(tmp) / name).read_bytes(), (ROOT / "build" / name).read_bytes(), name)
        abi = json.loads((ROOT / "build/abi.json").read_text())["contract"]
        self.assertEqual(abi["state_tree_height"], 22)
        self.assertEqual([(r["name"], r["offset"], r["felt_size"]) for r in abi["state"]],
                         [("records", 0, 12), ("approvals", 12, LIMIT * 4)])
        self.assertEqual([(r["name"], r["method_id"], r["input_felt_count"]) for r in abi["methods"]],
                         [("authorize_pilot", 1940403150, 6), ("claim_pilot", 1425881530, 2)])
        self.assertEqual(json.loads((PASSPORT / "deployment.json").read_text())["cid"], PASSPORT_ID)

    def test_three_dates_then_one_mint_for_each_companion(self):
        manifest = (PASSPORT / "collection.json").read_bytes()
        words = struct.unpack(">8I", hashlib.sha256(manifest).digest())
        for crew in [1, 2, 3]:
            state = self.passport(crew=crew)
            ticket, token, metadata = hashes([CID, 1, UID, DEADLINE, crew, *DATES],
                                             [CID, 1, 0, 0, UID, 0, 0, 0], words)
            self.claim(state, reject="invalid eligibility")
            approved = self.authorize(state, crew=crew)
            self.assertEqual(approved["events"][0]["data"], [1, UID, DEADLINE, *ticket])
            self.assertEqual(leaf(state, ISSUER, CID, 12 + 4 * UID), ticket)
            self.assertEqual(leaf(state, UID, CID, 0, 12), [0]*12)
            confirmed = self.claim(state)
            self.assertEqual(confirmed["events"][0]["data"], [2, UID, *token, *metadata])
            self.assertEqual(leaf(state, UID, CID, 0, 12), [1, crew, CP+5, 3, *token, *metadata])
            reads = [(r["user_id"], r["contract_id"], r["slot_index"]) for r in confirmed["state_reads"]
                     if r["command_type"] in ["GetSelfUserExternalContractStateSlotSingle",
                                              "GetOtherUserContractStateSlotRange"]]
            self.assertEqual(reads, [(UID, PASSPORT_ID, i) for i in [1, 2, 3, 4, 5, 8, 9, 10]] +
                             [(ISSUER, CID, 12+4*UID)])
            self.claim(state, reject="already collected")
            self.authorize(state, crew=crew, deadline=CP+110)
            self.claim(state, deadline=CP+110, reject="already collected")

    def test_operator_public_identifier_and_caller(self):
        self.authorize({}, caller=123, reject="direct wallet call required")
        for i in range(8):
            changed = int(PUB, 16) ^ (1 << (32*i))
            self.authorize({}, key=f"{changed:064x}", reject="issuer only")
        self.authorize({}, key=EMPTY, actor=UID, reject="issuer only")
        self.authorize({}, key=bytes.fromhex(PUB)[::-1].hex(), reject="issuer only")
        self.claim({}, caller=123, reject="direct wallet call required")
        for wrong in [0, LIMIT]:
            self.authorize({}, uid=wrong, reject="registered recipient required")
            self.authorize({}, actor=wrong, reject="registered issuer required")
            self.claim({}, actor=wrong, reject="registered pilot required")
            self.claim({}, issuer=wrong, reject="invalid issuer")

    def test_expiry_bounds_and_approval_inputs(self):
        self.authorize({}, dates=[1, 1, 2], reject="three checkpoints required")
        self.authorize({}, dates=[0, 1, 2], reject="three checkpoints required")
        self.authorize({}, dates=[1, 2, CP+1], reject="future checkpoint")
        for crew in [0, 4]:
            self.authorize({}, crew=crew, reject="unknown companion")
        for deadline in [CP-1, CP+121]:
            self.authorize({}, deadline=deadline, reject="expired attestation")
        state = self.passport()
        self.authorize(state, deadline=CP+120)
        self.claim(state, deadline=CP+120, cp=CP+121, reject="expired attestation")
        self.claim(state, deadline=CP+120, cp=CP+120)

    def test_missing_stamps_dates_and_issuer(self):
        state = self.passport()
        self.authorize(state)
        for slot, value in [(1, 3), (3, 0), (4, 150), (5, 2)]:
            self.claim({**state, (UID, PASSPORT_ID, slot):value}, reject="progress required")
        for slot in (8, 9, 10):
            self.claim({**state, (UID, PASSPORT_ID, slot):0}, reject="three checkpoints required")
        self.claim(state, issuer=UID, reject="invalid eligibility")
        self.claim(state, issuer=ISSUER+1, reject="invalid eligibility")
        self.claim(state, cid=CID+1, reject="invalid eligibility")

    def test_exact_binding_and_grant_replacement(self):
        state = self.passport()
        self.authorize(state)
        self.claim(state, deadline=DEADLINE+1, reject="invalid eligibility")
        for slot in (2, 8, 9, 10):
            k = (UID, PASSPORT_ID, slot)
            self.claim({**state, k:state[k]+1}, reject="invalid eligibility")
        for i in range(4):
            k = (ISSUER, CID, 12+4*UID+i)
            self.claim({**state, k:0}, reject="invalid eligibility")
        self.authorize(state, deadline=DEADLINE+1)
        self.claim(state, reject="invalid eligibility")
        self.claim(state, deadline=DEADLINE+1)

    def test_independent_wallets_and_upper_storage_boundary(self):
        state = self.passport()
        self.authorize(state)
        for uid in [1, UID+1, LIMIT-1]:
            state.update(self.passport(uid=uid))
            self.claim(state, actor=uid, reject="invalid eligibility")
            self.authorize(state, uid=uid)
            self.claim(state, actor=uid)
            self.assertEqual(leaf(state, uid, CID, 0, 1), [1])
        self.claim(state)
        self.assertEqual(len({tuple(leaf(state, uid, CID, 4)) for uid in [UID, 1, UID+1, LIMIT-1]}), 4)


if __name__ == "__main__":
    unittest.main()

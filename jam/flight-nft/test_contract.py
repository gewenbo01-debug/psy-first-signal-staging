"""Offline companion checks. Run python3 -B flight-nft/test_contract.py.

Use the testnet mcp-16 CLI with the standard library from the compiler
revision 902625f7c9d3d2785c03106df0f8e787bceaf63f. Export PILOT_PSY_CLI
to its psy_user_cli and DARGO_STD_PATH to that revision's psy-std/std.psy.
The default CLI uses a temporary fixture for external Passport reads.
For exact cross-contract execution, set PILOT_VM to an adapter compiled like
contract/verify_vm.rs, loading slots 0..11 into the NFT and slots 12..23
into contract 1642 at indices 0..11 for the same user. No RPC or wallet.
"""
import hashlib
import json
import os
from pathlib import Path
import re
import runpy
import struct
import subprocess
import tempfile
import unittest


ROOT = Path(__file__).resolve().parent
PASSPORT = ROOT.parent / "flight-contract"
PASSPORT_ID = 1642
CLAIM = "claim_pilot"
VM = os.environ.get("PILOT_VM")
tools = runpy.run_path(str(PASSPORT / "test_contract.py"))
execute = tools["execute"]
CLI = os.getenv("PILOT_PSY_CLI") or os.getenv("PSY_STAGING_CLI") or "psy_user_cli"
UID, CID, CP = (tools[k] for k in ("UID", "CID", "CP"))
EMPTY = (0,) * 12
CHECKPOINTS = (CP - 20000, CP - 10000, CP)
QUALIFIED = (3, 7, 1, 1, 200, 3, CP, CP, *CHECKPOINTS, 0)
EXTERNAL = "GetSelfUserExternalContractStateSlotSingle"
LOCAL = "GetSelfUserCurrentContractStateSlotSingle"
OFFSETS = [1, 2, 3, 4, 5, 8, 9, 10]


def verify_reads(build):
    circuit, = json.loads((build / "circuit_defs.json").read_bytes())
    # References have the type tag in the high word and index in the low word.
    ops = {op["data_type"] * 2**32 + op["index"]: op for op in circuit["definitions"]}

    def resolve(ref, kind):
        op = ops[ref]
        if op["op_type"] != kind:
            raise AssertionError(f"Expected operation {kind}, got {op['op_type']}")
        return op["inputs"]

    commands = circuit["state_commands"]
    local, external = commands[:2]
    if [local["type"], external["type"]] != ["GetContractLeaf", "GetContractLeaf"]:
        raise AssertionError("Contract leaf lookup missing")
    resolve(local["contract_id"], 47)  # current contract ID
    if resolve(external["contract_id"], 1) != [PASSPORT_ID]:
        raise AssertionError("Unexpected Season 1 Passport")
    reads, writes = [], []
    for command in commands[2:]:
        kind = command["type"]
        slot, = resolve(command["sub_slot_index"], 1)
        if kind == EXTERNAL:
            if command["contract_id"] != external["contract_id"]:
                raise AssertionError("Cross-contract read was not pinned to Passport")
            # The published height must come from field 9 of the second
            # contract leaf, never a hardcoded height or a user input.
            leaf, offset = resolve(command["contract_state_tree_height"], 20)
            if resolve(leaf, 55) != [1] or resolve(offset, 1) != [9]:
                raise AssertionError("Passport height was not obtained from its leaf")
            reads.append((EXTERNAL, slot))
        elif kind == LOCAL:
            reads.append((LOCAL, slot))
        elif kind == "SetContractStateSlotSingle":
            writes.append(slot)
        else:
            raise AssertionError(f"Unexpected state command {kind}")
    if reads[:9] != [(LOCAL, 0)] + [(EXTERNAL, i) for i in OFFSETS] or any(
            kind != LOCAL or not 1 <= slot <= 11 for kind, slot in reads[9:]):
        raise AssertionError(f"Unexpected account reads {reads}")
    if sorted(writes) != list(range(12)):
        raise AssertionError("Unexpected mint destinations")


def compile_test(source, build):
    subprocess.run([CLI, "compile", "--source", source, "--output-dir", build],
                   check=True, timeout=30, stdout=subprocess.DEVNULL)
    verify_reads(build)
    if VM:
        return
    # CLI simulate starts with an empty account, no external slots and
    # caller 0. Use its nonce to model the direct wallet caller. The method
    # checks only local slot 0 and eight disjoint Passport slots before the
    # first write. Overlay those in the private fixture. The actual compiled
    # artifact is checked separately and is never edited.
    data = json.loads((build / "compilation_artifact.json").read_bytes())
    circuit, = data["circuit_definitions"]
    ops = circuit["definitions"]
    caller, = [op for op in ops if op["op_type"] == 79]
    caller["op_type"] = 49
    start = 1 + max(op["index"] for op in ops if op["data_type"] == 0)
    slot_inputs = list(range(start + 2, start + 2 + len(EMPTY)))
    circuit["circuit_inputs"].extend([start, start + 1, *slot_inputs])
    for i, cmd in enumerate(circuit["state_commands"]):
        if cmd["type"] == EXTERNAL:
            circuit["state_commands"][i] = {"type": LOCAL, "sub_slot_index": cmd["sub_slot_index"]}
    circuit["state_commands"].append({
        "type": "SetContractStateSlotRange", "sub_slot_index": start,
        "condition": start + 1, "value": slot_inputs,
    })
    circuit["state_command_resolution_indices"].append(0)
    (build / "fixture.json").write_text(json.dumps(data))


def simulate(file, args, uid=UID, cid=CID, cp=CP, caller=0):
    cmd = [CLI, "simulate", "--circuit-defs-path", file, "--method", CLAIM,
           "--user-id", str(uid), "--contract-id", str(cid), "--checkpoint-id", str(cp),
           "--nonce", str(caller), "--start-session-user-balance", "0", "--format", "json",
           *(word for n in args for word in ("--inputs", str(n)))]
    return json.loads(subprocess.check_output(cmd, env={**os.environ, "RUST_LOG":"error"}, timeout=30))


class CompanionContract(tools["ContractRunner"]):
    fields = 12
    source_root = ROOT

    @classmethod
    def setUpClass(cls):
        tmp = tempfile.TemporaryDirectory()
        cls.addClassCleanup(tmp.cleanup)
        cls.folder = Path(tmp.name)
        cls.build = cls.folder / "build"
        compile_test(ROOT / "main.psy", cls.build)

    def run_method(self, args, state=EMPTY, *, uid=UID, cid=CID, cp=CP, caller=tools["DIRECT"],
                   build=None, passport=QUALIFIED):
        self.assertEqual((len(passport), len(state)), (12, 12))
        build = build or self.build
        if VM:
            request = [CLAIM, uid, cid, caller, cp, [*state, *passport], args]
            result = execute([VM, build / "circuit_defs.json"], json.dumps(request))
            reads = result["state_reads"]
            self.assertEqual([r["contract_id"] for r in reads[:2]], [cid, PASSPORT_ID])
            self.assertEqual([(r["user_id"], r["contract_id"], r["slot_index"], r["value"])
                              for r in reads if r["command_type"] == EXTERNAL],
                             [(uid, PASSPORT_ID, i, [passport[i]]) for i in OFFSETS])
            return result
        combined = [state[0], *passport[1:]]
        result = simulate(build / "fixture.json", [*args, 0, 1, *combined], uid, cid, cp, caller)
        seed = result["state_writes"].pop(0)
        self.assertEqual((seed["slot_index"], seed["new_value"]), (0, combined))
        return result

    def test_pinned_passport_and_manifest(self):
        verify_reads(self.build)
        for name in ("abi.json", "contract_code.bin", "circuit_defs.json", "compilation_artifact.json"):
            self.assertEqual((self.build / name).read_bytes(), (ROOT / "build" / name).read_bytes(), name)
        abi = json.loads((self.build / "abi.json").read_bytes())["contract"]
        method, = abi["methods"]
        self.assertEqual([method["name"], method["method_id"], method["input_felt_count"]],
                         [CLAIM, 2534380919, 17])
        self.assertEqual([p["name"] for p in method["inputs"]], ["deadline", "sig"])
        self.assertEqual((abi["state_layout"]["slot_count"], abi["state_tree_height"]), (12, 4))
        deployment = json.loads((PASSPORT / "deployment.json").read_bytes())
        self.assertEqual(deployment["cid"], PASSPORT_ID)
        self.assertEqual(deployment["artifact"], hashlib.sha256(
            (PASSPORT / "build/compilation_artifact.json").read_bytes()).hexdigest())
        manifest = (PASSPORT / "collection.json").read_bytes()
        digest = list(struct.unpack(">8I", hashlib.sha256(manifest).digest()))
        self.assertIn(f"hash_two_to_one({digest[:4]}, {digest[4:]})",
                      (ROOT / "main.psy").read_text())
        data = json.loads(manifest)
        self.assertIs(data["transferable"], False)
        self.assertEqual(data["season"], 1)
        names = ["psychonaut", "ghost", "66"]
        for i, (entry, name) in enumerate(zip(data["companions"], names, strict=True), 1):
            self.assertEqual(entry["crew"], i)
            self.assertEqual(entry["image"], f"../assets/{name}.png")
            self.assertEqual(entry["sha256"], hashlib.sha256((PASSPORT / entry["image"]).read_bytes()).hexdigest())

    def test_claim_conditions_and_issuer_guard(self):
        args = [CP + 100, *([1] * 16)]
        original = simulate(self.build / "compilation_artifact.json", args)
        self.assertFalse(original["success"])
        self.assertEqual(original["failure"]["message"], "direct wallet call required")
        self.reject("direct wallet call required", args, caller=CID + 1)
        for uid in (0, 1 << 21):
            self.reject("registered pilot required", args, uid=uid)
        self.reject("progress required", args, passport=EMPTY)
        self.reject("already collected", args, state=(1, *EMPTY[1:]))
        for i, value in [(1, 3), (3, 0), (4, 150), (5, 2), (8, 0), (9, CP), (10, CP - 20000)]:
            invalid = list(QUALIFIED)
            invalid[i] = value
            reason = "progress required" if i < 8 else "three checkpoints required"
            self.reject(reason, args, passport=invalid)
        for deadline in (CP - 1, CP + 121):
            self.reject("expired attestation", [deadline, *args[1:]])
        for deadline in (CP, CP + 120):
            self.reject("invalid eligibility", [deadline, *args[1:]])

    @unittest.skipUnless((ROOT.parent / "flight-issuer/sign.mjs").is_file(),
                         "Offline issuer round trip requires the private source tree")
    def test_issuer_round_trip_and_binding(self):
        deadline = CP + 100
        # The temporary signer never leaves the subprocess. Only a throwaway
        # build binds this key. The shipping build rejects its authorization.
        signer = (ROOT.parent / "flight-issuer/sign.mjs").as_uri()
        pair = execute(["node", "--input-type=module", "-e", """
            import {randomBytes} from 'node:crypto'
            const {publicKeyLimbs, signClaim} = await import(process.argv[1])
            const key = randomBytes(32).toString('hex')
            const sig = signClaim(key, JSON.parse(process.argv[2]))
            console.log(JSON.stringify({sig, pub:publicKeyLimbs(key)}))
        """, signer, json.dumps(dict(cid=CID, uid=UID, deadline=deadline,
                                     crew=QUALIFIED[2], checkpoints=CHECKPOINTS))])
        source = (ROOT / "main.psy").read_text()
        limbs = ",".join(f"{v}u32" for v in pair["pub"])
        replacement, count = re.subn(r"let issuer = \[(?:\d+u32,?)+\];",
                                     f"let issuer = [{limbs}];", source)
        self.assertEqual(count, 1)
        self.assertNotEqual(source, replacement)
        path, build = self.folder / "main.psy", self.folder / "isolated"
        path.write_text(replacement)
        compile_test(path, build)
        args = [deadline, *pair["sig"]]
        self.reject("invalid eligibility", args)
        result = self.run_method(args, build=build)
        minted = self.apply_writes(result, EMPTY)
        self.assertEqual(minted[:4], [1, QUALIFIED[2], CP, QUALIFIED[5]])
        self.assertEqual(result["events"], [{
            "user_id": UID, "contract_id": CID, "checkpoint_id": CP,
            "data": [2, UID, *minted[4:]],
        }])
        expected = execute(["node", "--input-type=module", "-e", """
            import {readFileSync} from 'node:fs'
            import {createHash} from 'node:crypto'
            const {twoToOne} = await import(process.argv[1])
            const digest = createHash('sha256').update(readFileSync(process.argv[2])).digest()
            const limbs = Array.from({length:8}, (_, i) => BigInt(digest.readUInt32BE(i*4)))
            const metadata = twoToOne(limbs.slice(0,4), limbs.slice(4))
            const token = twoToOne([BigInt(process.argv[3]),1n,0n,0n],
                                   [BigInt(process.argv[4]),0n,0n,0n])
            console.log(JSON.stringify([...token,...metadata].map(String)))
        """, (ROOT.parent / "src/poseidon.js").as_uri(), PASSPORT / "collection.json", str(CID), str(UID)])
        self.assertEqual(minted[4:], list(map(int, expected)))
        self.reject("already collected", args, minted, build=build)
        self.reject("invalid eligibility", args, uid=UID + 1, build=build)
        self.reject("invalid eligibility", args, cid=CID + 1, build=build)
        self.reject("invalid eligibility", [deadline - 1, *pair["sig"]], build=build)
        for slot in (2, 8, 9, 10):
            changed = list(QUALIFIED)
            changed[slot] += 1
            self.reject("invalid eligibility", args, passport=changed, build=build)


if __name__ == "__main__":
    unittest.main()

"""Offline finite-state compiler tests. Run python3 -B tests/rules_contract.py.

Use the psy-0.1.2 toolchain (CLI banner 0.1.0). Optionally set SKY_RELAY_VM to a native test adapter
built from contract/verify_vm.rs. No live account, key, or network is required.
"""

import copy
import hashlib
import itertools
import json
from pathlib import Path
import random
import shutil
import sys
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from scripts import rules_contract as rc


# An opening left choice charges the reactor. Right then banks the stored bonus.
REACTOR = dict(turns=4, actions=2, start=0, target=90, table=[
    [[0, 0], [1, 10], [0, 5]],
    [[0, 0], [1, 10], [0, 35]],
])
# Three buttons stay valid even at the highest possible packed value.
TRIO = dict(turns=15, actions=3, start=0, target=14985, table=[
    [[0, 0], [0, 0], [0, 998], [0, 999]],
])
# A graph with the maximum state count and a nonzero starting state.
rng = random.Random(47)
MAZE = dict(turns=15, actions=3, start=31, target=6500, table=[
    [[rng.randrange(32), 0], [(i + 1) % 32, 12*i], [i, 999-12*i],
     [rng.randrange(32), rng.randrange(1000)]] for i in range(32)
])


class GameRules(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name) / "game"

    def test_schema_rejects_uncounted_code_and_noninteger_inputs(self):
        for invalid in [None, [], {}, {**REACTOR, "source": "untrusted"},
                        {**REACTOR, "turns": '1); arbitrary_code('}]:
            with self.assertRaises(ValueError):
                rc.contract_source(invalid)
        bad_values = dict(turns=[0, True, 1.0, 16], start=[-1, 2, False], actions=[1, 4, 2.0],
                          target=[True, "50", 0, 4*999 + 1], table=[None, [], ["x"], REACTOR["table"] * 17])
        for name, values in bad_values.items():
            for v in values:
                with self.subTest(name=name, value=v), self.assertRaises(ValueError):
                    rc.compile_rules({**REACTOR, name: v}, self.root)
        self.assertFalse(self.root.exists())

    def test_invalid_rows_edges_and_timeout_gain(self):
        for row in [None, [], [[0, 0], [0, 1]], TRIO["table"][0], [[0, 1], [0, 0], [0, 0]]]:
            with self.assertRaises(ValueError):
                rc.validate_rules({**REACTOR, "table": [row]})
        for edge in [[], [0], [0, 1, 2], [1.0, 1], [-1, 5], [2, 1], [1, -1], [1, 1000],
                     [0, True], [0, "500"], "0"]:
            game = copy.deepcopy(REACTOR)
            game["table"][1][1] = edge
            with self.assertRaises(ValueError):
                rc.score(game, 0)

    def test_low_pair_first_choice_timeout_and_exact_threshold(self):
        self.assertEqual(rc.score(REACTOR, 0x99), {"state": 0, "points": 90, "win": True})
        self.assertEqual(rc.score(REACTOR, 0x66), {"state": 1, "points": 60, "win": False})
        self.assertEqual(rc.score(REACTOR, 0x21), {"state": 0, "points": 15, "win": False})
        self.assertEqual(rc.score(TRIO, (1 << 30)-1), {"state": 0, "points": 14985, "win": True})
        for word in [False, -1, 1.0, None, "5", 1 << 8, 1 << 80, *[3 << (i*2) for i in range(4)]]:
            with self.assertRaises(ValueError):
                rc.score(REACTOR, word)

    def test_best_path_covers_every_reactor_play(self):
        all_scores = [rc.score(REACTOR, sum(choice << (2*i) for i, choice in enumerate(play)))
                      for play in itertools.product(range(3), repeat=4)]
        best = rc.score(REACTOR, rc._vectors(REACTOR)[0])
        self.assertEqual(best["points"], max(run["points"] for run in all_scores))
        self.assertTrue(best["win"])

    def test_release_hash_uses_domain_canonical_json_and_exact_utf8(self):
        html = "<p>☀</p>"
        digest = rc.binding_hash({"z": 1, "a": "花"}, html)
        self.assertEqual(digest, "cd2fb693fc860fd018de95a354e6765d193504e1eb2aa650dd5f8332cf0eab09")
        self.assertEqual(digest, rc.binding_hash({"a": "花", "z": 1}, html))
        self.assertNotEqual(digest, rc.binding_hash({"a": "花", "z": 2}, html))
        self.assertNotEqual(digest, rc.binding_hash({"a": "花", "z": 1}, html + "\n"))
        with self.assertRaises(ValueError):
            rc.binding_hash({"a": float("nan")}, html)
        for invalid in ["", digest.upper(), digest[:-1], digest+"\n", "0x"+digest, "g"*64,
                        digest.encode(), True, 0, "0); untrusted("]:
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                rc.compile_rules(REACTOR, self.root, invalid)
        self.assertFalse(self.root.exists())

    def test_bound_release_changes_runtime_code_without_changing_v1(self):
        legacy = rc.compile_rules(REACTOR, self.root)
        self.assertEqual(hashlib.sha256(rc.contract_source(REACTOR).encode()).hexdigest(),
                         "940bbcab9d34c0a8ca3a351cc54302e323ebe328e5c3092451e7718fd9e73730")
        self.assertEqual(legacy["code_sha256"], "abaed25726987eb382e8eaba26bf4fbff127c46fd379d31c663aa58ee4cdb535")
        self.assertEqual(legacy, rc.compile_rules(REACTOR, self.root, None))
        game = {"id": "reactor", "rules": REACTOR}
        original = rc.binding_hash(game, "<p>Light</p>")
        changed = rc.binding_hash(game, "<p>Night</p>")
        hashes = [legacy]
        for binding in [original, changed, "00000000ffffffff"*4]:
            hashes.append(rc.compile_rules(REACTOR, self.root, binding))
            words = [str(int(binding[i:i+8], 16)) for i in range(0, 64, 8)]
            self.assertIn("psystd::emit_event(" + ", ".join(words) + ");",
                          (self.root / "main.psy.rs").read_text())
            rc.simulate_check(REACTOR, self.root, binding)
            with self.assertRaisesRegex(ValueError, "differs from rules"):
                rc.simulate_check(REACTOR, self.root, changed if binding == original else original)
        for key in ["artifact_sha256", "code_sha256"]:
            self.assertEqual(len({item[key] for item in hashes}), len(hashes))

    def test_compiled_graphs_and_native_code_digests(self):
        seen = set()
        for game in [REACTOR, TRIO, MAZE, {**TRIO, "turns": 1, "target": 1}]:
            with self.subTest(turns=game["turns"], states=len(game["table"])):
                build = self.root / "build"
                summary = rc.compile_rules(game, self.root)
                artifact = (build / "compilation_artifact.json").read_bytes()
                self.assertLess(len(artifact), 1_800_000)
                code = (build / "contract_code.bin").read_bytes()
                self.assertEqual(int.from_bytes(code[26:34], "little"), len(code)-34)
                self.assertEqual(summary, {
                    "method_id": 397247112,
                    "artifact_sha256": hashlib.sha256(artifact).hexdigest(),
                    "code_sha256": hashlib.sha256(code[34:]).hexdigest(),
                })
                self.assertNotIn(summary["code_sha256"], seen)
                seen.add(summary["code_sha256"])
                self.assertEqual((self.root / "main.psy.rs").read_text(), rc.contract_source(game))
                self.assertEqual(json.loads(artifact)["circuit_definitions"],
                                 json.loads((build / "circuit_defs.json").read_text()))
                rc.simulate_check(game, self.root)
                self.assertEqual(artifact, (build / "compilation_artifact.json").read_bytes())

    def test_mismatched_provenance_and_abi_rejected(self):
        rc.compile_rules(REACTOR, self.root)
        with self.assertRaisesRegex(ValueError, "differs from rules"):
            rc.simulate_check({**REACTOR, "target": 89}, self.root)
        build = self.root / "build"
        code = build / "contract_code.bin"
        code.write_bytes(code.read_bytes() + b"extra")
        with self.assertRaisesRegex(ValueError, "header"):
            rc._metadata(build)
        with self.assertRaisesRegex(ValueError, "differs from rules"):
            rc.simulate_check(REACTOR, self.root)

    def test_compiler_override_and_output_link_guard(self):
        compiler = shutil.which(rc._compiler())
        self.assertTrue(compiler)
        with patch.dict("os.environ", {"PSY_COMPILER":compiler}):
            rc.compile_rules(REACTOR, self.root)
        code = self.root / "build/contract_code.bin"
        source = self.root / "main.psy.rs"
        code.unlink()
        code.symlink_to(source)
        with self.assertRaisesRegex(ValueError, "symbolic link"):
            rc.compile_rules(TRIO, self.root)
        self.assertEqual(source.read_text(), rc.contract_source(REACTOR))


if __name__ == "__main__":
    unittest.main()

"""Verify a practice replay and run the contract offline with a test account."""
from pathlib import Path
import json
import runpy
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
if len(sys.argv) != 2:
    sys.exit("Usage: python3 -B scripts/simulate.py receipts/replay.json")
file = Path(sys.argv[1]).resolve()
subprocess.run(["node", "scripts/verify-replay.mjs", "--", file], cwd=root, check=True)
replay = json.loads(file.read_text())
if replay["context"]["cid"] != 0:
    sys.exit("This simulator expects a practice export.")
fixture = runpy.run_path(str(root / "tests/contract.py"))
case_type = fixture["SkyRelayTest"]
# Use a disposable local wallet context. No submission or identity conversion.
case_type.setUpClass()
try:
    test = case_type()
    course = replay["context"]["course"]
    final = replay["receipts"][-1]
    pk = [*replay["publicKey"], *map(int,replay["routeKey"])]
    first = test.simulate("open_session", [0, course, *pk])
    if not first["success"]:
        sys.exit("Session rejected by local VM.")
    state = [0] * fixture["SLOTS"]
    def update(result):
        for write in result["state_writes"]:
            if write["condition"]:
                start = write["slot_index"]
                state[start:start+len(write["new_value"])] = write["new_value"]
    update(first)
    if state[:4] != [1,course,400000,1] or state[8:] != pk:
        sys.exit("Invalid session state.")
    args = [1, final["moves"], *map(int, final["routeSignature"])]
    result = test.simulate("settle", args, state, checkpoint=399911)
    if not result["success"]:
        sys.exit("The VM rejected the final route.")
    update(result)
    score = sum(((course >> i) & 3) == ((final["moves"] >> i) & 3) for i in range(0,16,2))
    if state[3:8] != [2,final["moves"],score,score,1]:
        sys.exit("The VM score differs from the signed replay.")
    repeat = test.simulate("settle", args, state, checkpoint=399912)
    if repeat["success"] or repeat["failure"]["message"] != "no open session":
        sys.exit("Replay protection failed.")
    print(f"Offline VM verified open_session and settle. Score {score}/8. Duplicate rejected. No transaction sent.")
finally:
    case_type.doClassCleanups()

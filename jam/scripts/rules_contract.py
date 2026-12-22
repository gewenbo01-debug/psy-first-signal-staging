"""Offline Psy compiler for finite-state score games. Requires Python 3.10+.

Only validated integers from the rules and release digest enter the source. No network
or wallet is used. Set PSY_COMPILER to psy-0.1.2/bin/psy_user_cli if needed.
That toolchain's CLI reports version 0.1.0.
"""

import hashlib
import json
import os
from pathlib import Path
import re
import struct
import subprocess
import sys
import tempfile

# stage_game.py also loads this file directly, outside the scripts package.
sys.path.insert(0, str(Path(__file__).resolve().parent))
from psy_output import loads_result


MAX_STATES = 32
METHOD_ID = 397247112
METHOD = "settle_game"
SLOTS = "round moves final_state points best wins last_checkpoint last_win".split()
FILES = ("abi.json", "circuit_defs.json", "contract_code.bin", "compilation_artifact.json")
HEADER = struct.Struct("<HQIIIIQ")  # height, methods, id, in, out, VM, code length


def _integer(value, lo, hi, name):
    # bool is a subclass of int. Reject it and all implicit coercions.
    if type(value) is not int or not lo <= value <= hi:
        raise ValueError(f"{name} must be an integer from {lo} to {hi}.")


def validate_rules(rules):
    """Validate the bounded rules schema. Game design checks belong to the editor."""
    if type(rules) is not dict or set(rules) != {"turns", "actions", "start", "target", "table"}:
        raise ValueError("Expected exactly turns, actions, start, target and table.")
    _integer(rules["turns"], 1, 15, "turns")
    _integer(rules["actions"], 2, 3, "actions")
    _integer(rules["target"], 1, 999 * rules["turns"], "target")
    table = rules["table"]
    if type(table) is not list or not 1 <= len(table) <= MAX_STATES:
        raise ValueError(f"table must have 1 to {MAX_STATES} states.")
    _integer(rules["start"], 0, len(table) - 1, "start")
    for i, row in enumerate(table):
        if type(row) is not list or len(row) != rules["actions"] + 1:
            raise ValueError(f"table[{i}] must define timeout followed by each action.")
        for j, edge in enumerate(row):
            if type(edge) is not list or len(edge) != 2:
                raise ValueError(f"table[{i}][{j}] must be [nextState, points].")
            _integer(edge[0], 0, len(table) - 1, f"table[{i}][{j}] nextState")
            _integer(edge[1], 0, 999 if j else 0, f"table[{i}][{j}] points")
    return rules


def score(rules, moves):
    """Score packed choices in order, starting at the least significant pair."""
    validate_rules(rules)
    _integer(moves, 0, (1 << (2 * rules["turns"])) - 1, "moves")
    state, points = rules["start"], 0
    for _ in range(rules["turns"]):
        choice = moves & 3
        if choice > rules["actions"]:
            raise ValueError("Invalid action in moves.")
        state, gain = rules["table"][state][choice]
        points += gain
        moves >>= 2
    return {"state": state, "points": points, "win": points >= rules["target"]}


def binding_hash(game, html):
    """Commit to the complete release before its on-chain receipt exists."""
    payload = json.dumps({"game": game, "html": html}, sort_keys=True, ensure_ascii=False,
                         allow_nan=False, separators=(",", ":")).encode("utf8")
    return hashlib.sha256(b"Psy Arcade release v2\x00" + payload).hexdigest()


def _binding_words(binding):
    if type(binding) is not str or not re.fullmatch(r"[0-9a-f]{64}", binding):
        raise ValueError("Expected a lowercase SHA-256 release digest.")
    return list(struct.unpack(">8I", bytes.fromhex(binding)))


def contract_source(rules, binding=None):
    """Generate fixed, bounded code. Do not pass through names or user text."""
    validate_rules(rules)
    # Preserve the V1 source byte-for-byte when no binding is requested.
    event = ""
    if binding is not None:
        words = ", ".join(map(str, _binding_words(binding)))
        event = f"\n        psystd::emit_event({words});"
    rows = []
    for i, row in enumerate(rules["table"]):
        # Four byte-sized states fit one u32. Omit the zero timeout gain so
        # the three remaining 10-bit scores also fit a single u32.
        destinations = sum(edge[0] << (8 * j) for j, edge in enumerate(row))
        rewards = sum(edge[1] << (10 * j) for j, edge in enumerate(row[1:]))
        rows.append(f"""            let row{i} = (state == {i}).to_felt();
            targets = targets + row{i} * {destinations};
            gains = gains + row{i} * {rewards};""")
    transitions = "\n".join(rows)
    return f"""// Psy Arcade v{1 if binding is None else 2}. Validates a sequence of choices and scores it.
// No clock, proof of human input, token transfers or prizes.
#[contract]
pub struct ArcadeGame {{
    pub round: Felt,
    pub moves: Felt,
    pub final_state: Felt,
    pub points: Felt,
    pub best: Felt,
    pub wins: Felt,
    pub last_checkpoint: Felt,
    pub last_win: Felt,
}}

#[contract_implementation]
impl ArcadeGame {{
    #[contract_method]
    pub fn settle_game(
        &mut self, ctx: &mut ChainContext, expected_round: Felt, moves: Felt,
    ) {{
        require(ctx.calling_contract == 4294967296, "direct wallet call required");
        require(ctx.user_id > 0 && ctx.user_id < 16777216, "registered pilot required");
        require(self.round == expected_round, "stale round");
        require(expected_round < 4294967295, "round limit reached");
        require(self.wins <= expected_round, "invalid win count");
        require(ctx.checkpoint_id <= 4294967295, "checkpoint overflow");
        let fits = moves < {1 << (2 * rules['turns'])};
        require(fits, "extra turn data");

        // Circuits also evaluate rejected paths. Keep shifts within u32.
        let path = moves * fits.to_felt();
        let state: Felt = {rules['start']};
        let points: Felt = 0;
        for i in 0..{rules['turns']} {{
            let action = path & 3;
            require(action <= {rules['actions']}, "invalid action");
            // Exactly one row is active. Its packed targets and scores
            // occupy eight and ten bits respectively per choice.
            let targets: Felt = 0;
            let gains: Felt = 0;
{transitions}
            state = (targets >> (action * 8)) & 255;
            let played = (action != 0).to_felt();
            let offset = (action - played) * 10;
            points = points + played * ((gains >> offset) & 1023);
            path = path >> 2;
        }}

        let win = (points >= {rules['target']}).to_felt();
        let round = expected_round + 1;
        self.round = round;
        self.moves = moves;
        self.final_state = state;
        self.points = points;
        if points > self.best {{
            self.best = points;
        }}
        self.wins += win;
        self.last_checkpoint = ctx.checkpoint_id;
        self.last_win = win;
        psystd::emit_event(1, ctx.user_id, round, moves, state, points, self.best, win);{event}
    }}
}}
"""


def _run(command, request=None):
    # Keep credentials and wallet config out of these offline child processes.
    with tempfile.TemporaryDirectory() as home:
        env = {"PATH": os.environ.get("PATH", os.defpath), "LC_ALL":"C", "HOME":home, "RUST_LOG":"off"}
        proc = subprocess.run(command, input=request, capture_output=True, text=True, timeout=30, env=env)
    if proc.returncode:
        raise RuntimeError(f"Offline Psy tool failed with status {proc.returncode}. Check the psy-0.1.2 toolchain path.")
    return proc.stdout


def _compiler():
    return os.environ.get("PSY_COMPILER") or "psy_user_cli"


def _metadata(build):
    artifact = (build / "compilation_artifact.json").read_bytes()
    data = json.loads(artifact)
    abi = data["abi"]["contract"]
    method, = abi["methods"]
    circuit, = data["circuit_definitions"]
    if (data["state_tree_height"] != 3 or
            [(f["offset"], f["name"]) for f in abi["state"]] != list(enumerate(SLOTS)) or
            method["name"] != METHOD or method["method_id"] != METHOD_ID or
            [field["name"] for field in method["inputs"]] != ["expected_round", "moves"] or
            method["input_felt_count"] != 2 or method["output_felt_count"] != 0 or
            circuit["name"] != METHOD or circuit["method_id"] != METHOD_ID or
            any(op["type"] not in {"GetSelfUserCurrentContractStateSlotSingle", "SetContractStateSlotSingle"}
                for op in circuit["state_commands"])):
        raise ValueError("Unexpected compiled game layout or state operation.")
    binary = (build / "contract_code.bin").read_bytes()
    code = binary[HEADER.size:]
    if not code or HEADER.unpack_from(binary) != (3, 1, METHOD_ID, 2, 0, 1, len(code)):
        raise ValueError("Unexpected single-method Psy code header.")
    return {"method_id": METHOD_ID, "artifact_sha256": hashlib.sha256(artifact).hexdigest(),
            "code_sha256": hashlib.sha256(code).hexdigest()}


def compile_rules(rules, out_dir, binding=None):
    """Compile the rules into main.psy.rs and build/ under the selected directory."""
    source = contract_source(rules, binding)
    root = Path(out_dir)
    build = root / "build"
    build.mkdir(parents=True, exist_ok=True)
    paths = [root / "main.psy.rs", *(build / name for name in FILES)]
    if build.is_symlink() or any(p.is_symlink() for p in paths):
        raise ValueError("Refusing to write through a symbolic link.")
    with tempfile.TemporaryDirectory() as tmp:
        stage = Path(tmp)
        (stage / "main.psy.rs").write_text(source, encoding="utf-8")
        _run([_compiler(), "compile", "--source", stage / "main.psy.rs", "--output-dir", stage])
        metadata = _metadata(stage)
        for path in paths:
            path.write_bytes((stage / path.name).read_bytes())
    return metadata


def _fixture(artifact, path):
    # psy_user_cli simulate cannot seed caller or slots. As in moon-contract,
    # add a single seed write to a disposable circuit copy and supply the
    # wallet caller through its otherwise unused nonce. Never deploy this copy.
    data = json.loads(artifact.read_bytes())
    circuit, = data["circuit_definitions"]
    ops = circuit["definitions"]
    caller, = [op for op in ops if op["op_type"] == 79]
    caller["op_type"] = 49
    start = 1 + max(op["index"] for op in ops if op["data_type"] == 0)
    circuit["circuit_inputs"].extend(range(start, start + 2 + len(SLOTS)))
    circuit["state_commands"].append({
        "type": "SetContractStateSlotRange", "sub_slot_index": start, "condition": start + 1,
        "value": list(range(start + 2, start + 2 + len(SLOTS))),
    })
    circuit["state_command_resolution_indices"].append(0)
    path.write_text(json.dumps(data))


def _vectors(rules):
    # Cover each column, mixed choices, and a maximum score path found with
    # dynamic programming. Do not enumerate billions of input sequences.
    n = rules["actions"] + 1
    turns = range(rules["turns"])
    paths = {rules["start"]: (0, 0)}
    for i in turns:
        updated = {}
        for state, (points, word) in paths.items():
            for action, (dest, gain) in enumerate(rules["table"][state]):
                if dest not in updated or points + gain > updated[dest][0]:
                    updated[dest] = (points + gain, word | (action << (2 * i)))
        paths = updated
    best = max(paths.values())[1]
    repeated = [sum(a << (2 * i) for i in turns) for a in range(n)]
    mixed = [sum(((i + a) % n) << (2 * i) for i in turns) for a in range(n)]
    return list(dict.fromkeys([best, *repeated, *mixed]))


def _check(ok, description):
    if not ok:
        raise ValueError("Game simulation failed: " + description)


def simulate_check(rules, out_dir, binding=None):
    """Compare scored vectors to the compiled contract. Raise on any mismatch.

    SKY_RELAY_VM optionally selects the native adapter in contract/verify_vm.rs
    for direct execution of the original unmodified circuit.
    """
    with tempfile.TemporaryDirectory() as tmp:
        stage = Path(tmp)
        # Rebuild independently so the simulator can never execute arbitrary
        # code supplied through a project or a stale compilation artifact.
        path = Path(out_dir)
        compile_rules(rules, stage, binding)
        for file in ["main.psy.rs", *("build/" + name for name in FILES)]:
            _check((stage / file).read_bytes() == (path / file).read_bytes(), file + " differs from rules")
        vm = os.environ.get("SKY_RELAY_VM")
        fixture = stage / "fixture.json"
        if not vm:
            _fixture(stage / "build/compilation_artifact.json", fixture)
        uid, cid, cp, wallet = 42, 123, 43000, 1 << 32
        empty = [0] * len(SLOTS)

        def run(expected, word, slots=empty, user=uid, caller=wallet):
            if vm:
                request = [METHOD, user, cid, caller, cp, slots, [expected, word]]
                return json.loads(_run([vm, stage / "build/circuit_defs.json"], json.dumps(request)))
            args = [expected, word, 0, 1, *slots]
            result = loads_result(_run([
                _compiler(), "simulate", "--circuit-defs-path", fixture, "--method", METHOD,
                "--user-id", str(user), "--contract-id", str(cid), "--checkpoint-id", str(cp),
                "--nonce", str(caller), "--format", "json",
                *(x for n in args for x in ("--inputs", str(n))),
            ]))
            seed = result["state_writes"].pop(0)
            _check(seed["slot_index"] == 0 and seed["new_value"] == slots, "initial state")
            return result

        def reject(reason, *args, **context):
            result = run(*args, **context)
            _check(not result["success"] and result["failure"]["message"] == reason, reason)

        state = empty
        words = _vectors(rules)
        for word in words:
            previous = state
            result = run(previous[0], word, previous)
            _check(result["success"] and result["outputs"] == [], "valid round rejected")
            state = previous.copy()
            for write in result["state_writes"]:
                _check(write["contract_id"] == cid and write["user_id"] == uid and
                       0 <= write["slot_index"] < len(SLOTS) and len(write["new_value"]) == 1, "state scope")
                if write["condition"]:
                    state[write["slot_index"]] = write["new_value"][0]
            expected = score(rules, word)
            points, win = expected["points"], int(expected["win"])
            _check(state == [previous[0]+1, word, expected["state"], points, max(previous[4], points),
                             previous[5]+win, cp, win], f"state mismatch for moves {word}")
            events = [[1, uid, *state[:5], win]]
            if binding is not None:
                events.append(_binding_words(binding))
            _check(result["events"] == [{"user_id": uid, "contract_id": cid, "checkpoint_id": cp,
                                         "data": data} for data in events], "event mismatch")
        reject("stale round", state[0]-1, words[-1], state)
        reject("stale round", state[0]+1, 0, state)
        reject("direct wallet call required", 0, 0, caller=cid)
        for bad in (0, 1 << 24):
            reject("registered pilot required", 0, 0, user=bad)
        reject("round limit reached", 0xffffffff, 0, [0xffffffff, *empty[1:]])
        reject("invalid win count", 0, 0, [0,0,0,0,0,1,0,0])
        for bad in (1 << (2 * rules["turns"]), 1 << 33):
            reject("extra turn data", 0, bad)
        if rules["actions"] == 2:
            for i in {0, rules["turns"] - 1}:
                reject("invalid action", 0, 3 << (2*i))

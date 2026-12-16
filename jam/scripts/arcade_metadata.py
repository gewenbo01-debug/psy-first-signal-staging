"""Register the public Arcade package before the CLI submits its matching ABI.

Only the CLI's deployment content hash, public ABI and release metadata leave this
module. No signer, deployment command, proof or wallet material is transmitted.
"""
from functools import lru_cache
import hashlib
import json
from pathlib import Path
import re
import struct
from urllib.request import HTTPRedirectHandler, Request, build_opener


ENDPOINT = "https://services-stg.psy-protocol.xyz/api/v1/contract/abi/pending"
FIELD = 0xffffffff00000001
METHOD = 397247112


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        raise ValueError("Unexpected Staging metadata redirect.")


@lru_cache(maxsize=1)
def _tables():
    # Reuse the arcade's vendored poseidon-goldilocks-lite constants (MIT,
    # src/poseidon.LICENSE.txt). Read only numeric literals, never evaluate JS.
    source = (Path(__file__).resolve().parents[1] / "src/poseidon.js").read_text(encoding="utf-8")
    tables = []
    for name, length in zip("CSMP", (118, 506, 144, 144)):
        block = source.partition("var " + name + " = ")[2].partition(";")[0]
        values = tuple(int(x, 16) for x in re.findall(r'"(0x[0-9a-fA-F]+)"', block))
        if len(values) != length:
            raise ValueError("Unexpected Poseidon constants.")
        tables.append(values)
    return tables


def _mix(state, matrix):
    return [sum(a * b for a, b in zip(state, matrix[i::12])) % FIELD for i in range(12)]


def _hash(words):
    """Poseidon hash_no_pad for one block of at most eight Goldilocks words."""
    constants, sparse, matrix, transition = _tables()
    state = list(words) + [0] * (12 - len(words))
    state = [(a + b) % FIELD for a, b in zip(state, constants)]
    for i in range(4):
        row = constants[(i + 1) * 12:]
        state = _mix([pow(a, 7, FIELD) + b for a, b in zip(state, row)],
                     transition if i == 3 else matrix)
    for i in range(22):
        state[0] = (pow(state[0], 7, FIELD) + constants[60 + i]) % FIELD
        row = sparse[23 * i:23 * (i + 1)]
        first = sum(a * b for a, b in zip(state, row)) % FIELD
        state = [first] + [(a + state[0] * b) % FIELD for a, b in zip(state[1:], row[12:])]
    for i in range(3):
        row = constants[82 + 12 * i:]
        state = _mix([pow(a, 7, FIELD) + b for a, b in zip(state, row)], matrix)
    return _mix([pow(a, 7, FIELD) for a in state], matrix)[:4]


def content_hash(deploy: dict) -> str:
    """Mirror the current Psy CLI's numeric-deployer, single-method deploy hash."""
    uid = deploy.get("deployer")
    height = deploy.get("code_definition", {}).get("state_tree_height")
    leaves = deploy.get("function_whitelist")
    if type(uid) is not int or not 0 < uid < 2**24 or type(height) is not int or height != 3:
        raise ValueError("Invalid Arcade deployment user or state tree height.")
    if not isinstance(leaves, list) or len(leaves) != 2 or not all(
            isinstance(v, str) and re.fullmatch("[0-9a-fA-F]{64}", v) for v in leaves):
        raise ValueError("Expected two Arcade function whitelist leaves.")
    left, right = [list(struct.unpack("<4Q", bytes.fromhex(v)[::-1])) for v in leaves]
    if any(word >= FIELD for word in left + right):
        raise ValueError("Noncanonical whitelist leaf.")
    # The CLI uses the depth-16 whitelist tree, not the code_root field.
    root, zero = _hash(left + right), [0] * 4
    for _ in range(15):
        zero = _hash(zero + zero)
        root = _hash(root + zero)
    return struct.pack("<4Q", *_hash([uid, *root, height])).hex()


def _file(path):
    if path.is_symlink() or not path.is_file():
        raise ValueError("Expected a regular generated file.")
    return path.read_bytes()


def _payload(artifact, ready, entry):
    raw = _file(artifact)
    compiled = json.loads(raw)
    deploy = json.loads(_file(ready))["deploy_contract"]
    abi = compiled["abi"]
    contract = abi["contract"]
    method, = contract["methods"]
    function, = deploy["code_definition"]["functions"]
    if (compiled["state_tree_height"] != 3 or contract["state_tree_height"] != 3
            or contract["name"] != "ArcadeGame" or method["name"] != "settle_game"
            or method["method_id"] != METHOD or function["method_id"] != METHOD
            or (function["num_inputs"], function["num_outputs"], function["vm_type"]) != (2, 0, 1)):
        raise ValueError("Unexpected Arcade contract or ABI.")
    code = function["code"]
    if not isinstance(code, list) or not code or not all(type(n) is int and 0 <= n <= 255 for n in code):
        raise ValueError("Invalid deployment code.")
    if (set(entry) != {"game", "html", "binding", "codeHash", "artifactHash"}
            or not isinstance(entry["game"], dict) or not isinstance(entry["html"], str)
            or hashlib.sha256(raw).hexdigest() != entry["artifactHash"]
            or hashlib.sha256(bytes(code)).hexdigest() != entry["codeHash"]):
        raise ValueError("Release metadata does not match the generated files.")
    # Same canonical bytes as rules_contract.binding_hash, without importing the compiler.
    package = json.dumps({"game": entry["game"], "html": entry["html"]}, sort_keys=True,
                         ensure_ascii=False, allow_nan=False, separators=(",", ":")).encode("utf-8")
    if hashlib.sha256(b"Psy Arcade release v2\x00" + package).hexdigest() != entry["binding"]:
        raise ValueError("Game package digest mismatch.")
    return {"content_hash": content_hash(deploy), "abi": abi, "metadata": {"psy_arcade_v2": entry}}


def register(artifact: Path, ready: Path, entry: dict) -> str:
    """Write metadata once. The native CLI's identical ABI upload is idempotent."""
    try:
        payload = _payload(artifact, ready, entry)
        body = json.dumps(payload, ensure_ascii=False, allow_nan=False, separators=(",", ":")).encode("utf-8")
    except (KeyError, TypeError, AttributeError) as exc:
        raise ValueError("Malformed Arcade metadata inputs.") from exc
    if len(body) > 2 * 1024 * 1024:
        raise ValueError("Oversized Arcade metadata request.")
    req = Request(ENDPOINT, data=body, headers={"Content-Type": "application/json"}, method="POST")
    with build_opener(NoRedirect()).open(req, timeout=15) as response:
        raw = response.read(65537)
    if len(raw) > 65536:
        raise ValueError("Oversized metadata response.")
    reply = json.loads(raw)
    if (not isinstance(reply, dict) or reply.get("success") is not True
            or not isinstance(reply.get("data"), dict)
            or reply["data"].get("status") != "stored"
            or reply["data"].get("content_hash") != payload["content_hash"]):
        raise ValueError("Staging did not confirm the expected deployment metadata.")
    return payload["content_hash"]

#!/usr/bin/env bash
# Build the local native VM adapter using an existing Psy mcp-16 release.
# Usage: PILOT_DEPS=/path/to/target/release/deps bash build_vm.sh /tmp/pilot-vm
set -eu
: "${PILOT_DEPS:?Set PILOT_DEPS to the mcp-16 target/release/deps directory}"
: "${1:?Supply an output file outside the source tree}"
src=$(cd "$(dirname "$0")" && pwd)/verify_native.rs
args=()
# mcp-16 ships a rebuilt standard library. All crates must use that same runtime.
for name in core std alloc compiler_builtins panic_unwind; do
  paths=("$PILOT_DEPS"/lib"$name"-*.rlib)
  if [ "${#paths[@]}" -ne 1 ] || [ ! -f "${paths[0]}" ]; then
    echo "Need a single mcp-16 release build for $name" >&2
    exit 1
  fi
  args+=(--extern "$name=${paths[0]}")
done
for name in psy_vm psy_client_common plonky2 serde_json; do
  path=$(python3 - "$name" "$PILOT_DEPS" <<'PY'
import json
from pathlib import Path
import sys
name, deps = sys.argv[1], Path(sys.argv[2])
paths = []
for file in deps.glob("lib" + name + "-*.rlib"):
    info = deps.parent / ".fingerprint" / file.stem[3:] / ("lib-" + name + ".json")
    if info.exists() and any(dep[1] == "std" for dep in json.loads(info.read_text())["deps"]):
        paths.append(file)
if len(paths) != 1:
    raise SystemExit("Need a single mcp-16 release build for " + name)
print(paths[0])
PY
  )
  args+=(--extern "$name=$path")
done
rustc +nightly-2025-09-20 --edition=2021 "${args[@]}" -L dependency="$PILOT_DEPS" "$src" -o "$1"

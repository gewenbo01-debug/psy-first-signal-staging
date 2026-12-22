"""Offline regression probe for the legacy Psy .psy.rs compiler."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

from psy_output import loads_result


SOURCE = """#[contract]
pub struct BranchCheck { pub stored: Felt, }
#[contract_implementation]
impl BranchCheck {
    #[contract_method]
    pub fn probe(&mut self, ctx: &mut ChainContext, x: Felt) {
        let score: Felt = 0;
        if x == 0 { score = score + 10; }
        if x == 1 { score = score + 20; }
        let choice: Felt = 0;
        if x == 0 { choice = 10; } else { choice = 20; }
        if x == 0 { self.stored = 10; }
        if x == 1 { self.stored = 20; }
        let mask = (x == 0).to_felt() * 10 + (x == 1).to_felt() * 20;
        psystd::emit_event(score, choice, self.stored, mask);
    }
}
"""
CASES = ("local_two_ifs", "local_if_else", "conditional_storage", "branchless")


def probe(cli, home, report):
    def run(*args, check=True):
        return subprocess.run([cli, *args], cwd=home, stdin=subprocess.DEVNULL,
                              env={"HOME": home, "PATH": os.defpath, "LC_ALL": "C", "RUST_LOG": "off"},
                              capture_output=True, timeout=30, check=check)

    report["banner"] = run("--version").stdout.decode().strip()
    if not report["banner"]:
        raise ValueError("Missing CLI version")
    source = Path(home, "probe.psy.rs")
    source.write_text(SOURCE, encoding="utf-8")
    run("compile", "--source", source.name, "--output-dir", "build")
    report["cases"] = []
    for x, expected in enumerate((10, 20)):
        proc = run("simulate", "--circuit-defs-path", "build/compilation_artifact.json",
                   "--method", "probe", "--user-id", "42", "--contract-id", "12",
                   "--checkpoint-id", "30", "--inputs", str(x), "--format", "json")
        result = loads_result(proc.stdout)
        event, = result["events"]
        values = event["data"]
        if (result["success"] is not True or result.get("failure") is not None
                or type(values) is not list or len(values) != len(CASES)
                or any(type(v) is not int for v in values)):
            raise ValueError("Invalid simulation result")
        for name, observed in zip(CASES, values):
            report["cases"].append(dict(case=name, x=x, expected=expected,
                                        observed=observed, ok=observed == expected))
    source.write_text(SOURCE.replace("let score:", "let mut score:"), encoding="utf-8")
    syntax = run("compile", "--source", source.name, "--output-dir", "mut-build", check=False)
    report["let_mut_accepted"] = syntax.returncode == 0
    if syntax.returncode and b"Expected identifier, got Mut" not in syntax.stdout + syntax.stderr:
        raise ValueError("Unexpected let mut diagnostic")
    report["ok"] = all(case["ok"] for case in report["cases"])


def main():
    parser = argparse.ArgumentParser(description=__doc__, epilog=(
        "Exit 0 for correct branches, 1 for incorrect semantics, 2 for CLI or output errors. "
        "Support for let mut is reported separately. No wallet or network is needed."))
    parser.add_argument("--compiler", default=os.getenv("PSY_COMPILER") or "psy_user_cli",
                        help="Trusted local psy_user_cli executable (defaults to PSY_COMPILER or PATH)")
    args = parser.parse_args()
    report = {"ok": False, "path": None}
    try:
        found = shutil.which(args.compiler)
        if not found:
            raise FileNotFoundError("Compiler unavailable")
        cli = Path(found).resolve(strict=True)
        report["path"] = str(cli)
        digest = hashlib.sha256()
        with cli.open("rb") as binary:
            for block in iter(lambda: binary.read(1024 * 1024), b""):
                digest.update(block)
        report["sha256"] = digest.hexdigest()
        with tempfile.TemporaryDirectory() as home:
            probe(cli, home, report)
    except (OSError, subprocess.SubprocessError, ValueError, KeyError, TypeError) as error:
        report.update(ok=False, error=type(error).__name__)
    print(json.dumps(report, indent=2))
    return 2 if "error" in report else int(not report["ok"])


if __name__ == "__main__":
    raise SystemExit(main())

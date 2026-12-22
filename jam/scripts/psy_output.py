"""Read the JSON result of a successful psy_user_cli simulate process."""
import json
import re


# Psy 0.1.2 can write tracing records to stdout even with --format json.
# Accept only complete leading INFO lines from the simulator or CLI entrypoint.
_INFO = re.compile(
    r"[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(?:\.[0-9]+)?Z[ \t]+INFO[ \t]+"
    r"client_prover/psy_cli/psy_user_cli/src/(?:main|subcommand/simulate)\.rs:[0-9]+: [^\r\n]+\r?\n"
)


def loads_result(stdout: str | bytes) -> dict:
    """Decode exactly one simulator object, including failed contract calls."""
    text = stdout.decode("utf-8") if isinstance(stdout, bytes) else stdout
    offset = 0
    while line := _INFO.match(text, offset):
        offset = line.end()
    result = json.loads(text[offset:])
    if not isinstance(result, dict):
        raise json.JSONDecodeError("Expected a simulator result object", text, offset)
    return result

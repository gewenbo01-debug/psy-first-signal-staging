#!/usr/bin/env python3
"""Generate Moon Pass SD Key policy JSON offline, or emit the two explicit calls.

Use --check /path/to/psy_user_cli to test the policy against the numeric mcp-16
policy checker. Only the checker receives the third call. The prover appends
that fee burn itself. The Moon Pass contract checks grant validity, both wins
and the single mint. Renewals keep the same policy and delegate address.
"""
import argparse
import json
from pathlib import Path
import re
import subprocess
import sys


CLAIM = 3824212239
BURN = 3998182541
SETTLE = 3969826962
DIRECT = 1 << 32
BASE_FEE = 1_000_000_000
MAX_FEE = BASE_FEE + 64 * 1_000  # Limit the allowance to 64 modified slots.
MAX_RUN = (1 << 24) - 1
MAX_U32 = (1 << 32) - 1


def _uint(value, name, low, high):
    if type(value) is str and re.fullmatch(r'0|[1-9][0-9]{0,9}', value):
        value = int(value)
    if type(value) is not int or not low <= value <= high:
        raise ValueError(f'{name} must be an integer in [{low}, {high}]')
    return value


def _word(index, comparison, value):
    return {'Input': {'word': index, 'comparison': comparison, 'value': value}}


def _slot(cid, method, length, *conditions):
    # Missing words make Input false. Forbid any word beyond this method's ABI.
    return {'All': [{'Contract': cid}, {'Method': method}, *conditions,
                    {'Not': _word(length, 'Gte', 0)}]}


def policy(owner, cid, method=SETTLE):
    owner = _uint(owner, 'owner', 1, (1 << 21) - 1)
    cid = _uint(cid, 'cid', 1, MAX_U32)
    method = _uint(method, 'method', 1, MAX_U32)
    return {
        'min_tx_count': 3,
        'max_tx_count': 3,
        'per_transaction': {'Caller': DIRECT},
        'transaction_rules': {
            '0': _slot(0, CLAIM, 1, _word(0, 'Eq', owner)),
            '1': _slot(cid, method, 4, _word(0, 'Eq', owner),
                       _word(1, 'Gt', 0), _word(1, 'Lte', MAX_U32),
                       _word(2, 'Lte', MAX_RUN), _word(3, 'Lte', MAX_RUN)),
            '2': _slot(0, BURN, 1, _word(0, 'Gte', BASE_FEE), _word(0, 'Lte', MAX_FEE)),
        },
    }


def calls(owner, cid, nonce, first, second):
    """Return the explicit --contract-calls-file array. No automatic fee call."""
    owner = _uint(owner, 'owner', 1, (1 << 21) - 1)
    cid = _uint(cid, 'cid', 1, MAX_U32)
    nonce = _uint(nonce, 'nonce', 1, MAX_U32)
    first = _uint(first, 'first', 0, MAX_RUN)
    second = _uint(second, 'second', 0, MAX_RUN)
    return [
        {'contract_id': 0, 'method_name': 'claim', 'inputs': [owner]},
        {'contract_id': cid, 'method_name': 'settle_moon_pass',
         'inputs': [owner, nonce, first, second]},
    ]


def check(cli, owner, cid, method=SETTLE):
    """Run local numeric cases only. No network, key loading or transactions."""
    definition = json.dumps(policy(owner, cid, method))
    executable = str(Path(cli).resolve(strict=True))
    claim = f'0:{CLAIM}:{owner}'
    win = sum((1 if side == 'L' else 2) << (2 * i)
              for i, side in enumerate('LRLLRLRRLLRR'))
    settle = f'{cid}:{method}:{owner},1,{win},{win}'
    burn = f'0:{BURN}:{BASE_FEE + 6_000}'
    allowed = [
        (claim, settle, burn),
        (claim, f'{cid}:{method}:{owner},{MAX_U32},0,{MAX_RUN}', f'0:{BURN}:{MAX_FEE}'),
    ]
    denied = [
        (settle, claim, burn), (claim, settle), (claim, settle, burn, burn),
        (f'0:{CLAIM}:0', settle, burn), (claim + ',0', settle, burn),
        ('0:2789897329:1,1', settle, burn),
        (claim, '0:2789897329:1,1', burn),
        (claim, f'0:{method}:{owner},1,1,1', burn),
        (claim, f'{cid}:0:{owner},1,1,1', burn),
        (claim, f'{cid}:{method}:0,1,1,1', burn),
        (claim, f'{cid}:{method}:{owner},0,1,1', burn),
        (claim, f'{cid}:{method}:{owner},{MAX_U32 + 1},1,1', burn),
        (claim, f'{cid}:{method}:{owner},1,{MAX_RUN + 1},1', burn),
        (claim, f'{cid}:{method}:{owner},1,1,{MAX_RUN + 1}', burn),
        (claim, f'{cid}:{method}:{owner},1,1', burn), (claim, settle + ',0', burn),
        (claim, settle, claim), (claim, settle, f'0:{BURN}:{MAX_FEE + 1}'),
        (claim, settle, f'0:{BURN}:{BASE_FEE - 1}'), (claim, settle, burn + ',0'),
    ]
    for expected, cases in ((True, allowed), (False, denied)):
        for trace in cases:
            argv = [executable, 'wallet', 'sd-key-policy-check', '--definition', '/dev/stdin']
            for item in trace:
                argv.extend(['--call', item])
            proc = subprocess.run(argv, text=True, capture_output=True, input=definition,
                                  timeout=30, env={'HOME': '/var/empty', 'PATH': '/usr/bin:/bin'})
            output = proc.stdout + proc.stderr
            passed = proc.returncode == 0 and output.count(' - allowed') == len(trace)
            refused = proc.returncode == 1 and ('SD key policy denies transaction' in output
                                                or 'transactions outside policy range' in output)
            if not (passed if expected else refused):
                raise ValueError(f'Unexpected checker result for {trace!r} ({proc.returncode}) {output[:400]}')
    return len(allowed), len(denied)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--owner', required=True)
    parser.add_argument('--cid', required=True)
    parser.add_argument('--method', default=SETTLE, help='Numeric settle_moon_pass method ID')
    parser.add_argument('--check', metavar='CLI', help='Test the policy using the local mcp-16 CLI')
    parser.add_argument('--calls', nargs=3, metavar=('NONCE', 'FIRST', 'SECOND'),
                        help='Emit the two explicit calls instead of the policy')
    args = parser.parse_args()
    try:
        result = policy(args.owner, args.cid, args.method)
        if args.calls:
            result = calls(args.owner, args.cid, *args.calls)
        if args.check:
            accepted, rejected = check(args.check, args.owner, args.cid, args.method)
            print(f'Moon policy passed {accepted} allowed and {rejected} denied traces.', file=sys.stderr)
    except (ValueError, OSError, subprocess.SubprocessError) as exc:
        parser.error(str(exc))
    print(json.dumps(result, indent=2))


if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""Generate an offline two-win NFT contract from the Psy Arcade SDK.

    python3 -B scripts/game_assets.py asset.json --out /tmp/new-asset
    python3 -B scripts/game_assets.py asset.json --check /tmp/new-asset

Use UTF-8 JSON with name, description, image (HTTPS) and game (slug).
Optional edition defaults to 1 and catchesPerWin defaults to 9 of 12.
Example input

    {"name":"Reef Light","description":"Two winning dives.",
     "image":"https://example.org/reef.png","game":"lantern-reef"}

Use the same --pattern on both commands to customize twelve L/R targets.
The game slug is a label. The contract checks two packed runs, which may
be identical. Each owner permanently pairs with one dedicated delegate.
One nontransferable mint is allowed per owner and per delegate per contract.

For custom rules, replace score_run() in a trusted SDK fork. Return one
Psy fn score_run(moves: Felt) -> Felt that rejects malformed or losing
plays and returns bounded points. Update rule labels and the client decoder.
Regenerate into a NEW directory, rerun --check, compile and retest both
accepted and rejected replays. Never hand-edit the hashes or pass code in
JSON. Keep the original template and the official deployment unchanged.
"""
import argparse
import hashlib
import json
from pathlib import Path
import re
import struct
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]
TEMPLATE = ROOT / 'moon-pass/main.psy'
TEMPLATE_HASH = 'c4774cf1e311e34b4c21ed9b9fc5a5648734888854f2a6dbca85b21d3cb76f1b'
DEFAULT = 'LRLLRLRRLLRR'
FIXED = dict(network='Psy Staging', transferable=False, maxPerOwner=1, wins=2, waves=12)


def require(ok, message):
    if not ok:
        raise ValueError(message)


def unique(pairs):
    require(len(dict(pairs)) == len(pairs), 'Duplicate JSON field.')
    return dict(pairs)


def encode(data):
    return (json.dumps(data, ensure_ascii=False, indent=2, allow_nan=False) + '\n').encode()


def digest(data):
    return hashlib.sha256(data).hexdigest()


def validate(data):
    required = {'name', 'description', 'image', 'game'}
    require(type(data) is dict and required <= data.keys() <= required | FIXED.keys() |
            {'edition', 'catchesPerWin'}, 'Missing or unsupported asset field.')
    for key, value in FIXED.items():
        actual = data.get(key, value)
        require(type(actual) is type(value) and actual == value, f'{key} must be {value}.')
    for key in required:
        s = data[key]
        require(type(s) is str and s.strip() and s == s.strip() and s.isprintable(),
                f'Invalid {key}. Use printable text.')
    require(re.fullmatch(r'[a-z](?:[a-z0-9]|-(?=[a-z0-9])){2,29}', data['game']), 'Invalid game slug.')
    image = data['image']
    url = urlsplit(image)
    require(url.scheme == 'https' and url.hostname and url.username is None and
            url.port != 0 and not re.search(r'[\s<>"\\]', image) and
            re.fullmatch(r'[a-z0-9-]+(?:\.[a-z0-9-]+)*', url.hostname),
            'Use an HTTPS image URL without credentials.')
    for key, default, limit in [('edition', 1, 0xffffffff), ('catchesPerWin', 9, 12)]:
        n = data.get(key, default)
        require(type(n) is int and 1 <= n <= limit, f'{key} must be an integer from 1 to {limit}.')
    return {k: data[k] for k in ('name', 'description', 'image', 'game')} | FIXED | {
        'edition': data.get('edition', 1), 'catchesPerWin': data.get('catchesPerWin', 9)}


def score_run(original, pattern, threshold):
    """Trusted scoring seam. Only validated numeric literals enter the contract."""
    targets = [1 if side == 'L' else 2 for side in pattern]
    return original.replace('[1, 2, 1, 1, 2, 1, 2, 2, 1, 1, 2, 2]', str(targets)).replace(
        'hits >= 9', f'hits >= {threshold}')


def build(data, pattern=DEFAULT):
    """Return the three reproducible files as a mapping of name to bytes."""
    meta = validate(data)
    require(type(pattern) is str and re.fullmatch('[LR]{12}', pattern), 'Expected twelve L/R targets.')
    raw = TEMPLATE.read_bytes()
    require(digest(raw) == TEMPLATE_HASH, 'Unexpected Moon Pass template. Restore the SDK copy.')
    source = raw.decode()
    original = source[source.index('fn score_run('):source.index('\n\n#[derive(Event)]')]
    scorer = score_run(original, pattern, meta['catchesPerWin'])
    meta.update(pattern=pattern, scoreRunSha256=digest(scorer.encode()))
    collection = encode(meta)
    metadata = digest(collection)
    words = struct.unpack('>8I', bytes.fromhex(metadata))
    edition = meta['edition']
    source = source.replace('Same twelve waves as Moon Mirror v1.', 'Twelve replay waves.')
    source = source.replace('[cid, 1, 0, 0]', f'[cid, {edition}, 0, 0]')
    source = re.sub(r'let metadata = hash_two_to_one\(.*?\);',
                    f'let metadata = hash_two_to_one({list(words[:4])}, {list(words[4:])});', source)
    contract = source.replace(original, scorer).encode()
    plan = dict(version=1, status='offline', network=FIXED['network'], game=meta['game'], edition=edition,
                templateSha256=TEMPLATE_HASH, sourceSha256=digest(contract), metadataSha256=metadata,
                scoreRunSha256=meta['scoreRunSha256'], pattern=pattern, catchesPerWin=meta['catchesPerWin'],
                verification=[
                    "import {assetToken, assetMetadata} from './src/game-assets.js'",
                    'assetToken(cid, owner, plan.edition)',
                    'assetMetadata(plan.metadataSha256)'],
                instructions='Pin the compiled code and new CID. Compare the four bigint limbs to delegate '
                'leaves 3 and 4 at one checkpoint. Verify owner, grant, both replays and scores separately. '
                'verifyMoonPass is specific to the official collection.')
    return {'collection.json': collection, 'main.psy': contract, 'asset-plan.json': encode(plan)}


def generate(spec, folder, *, pattern=DEFAULT, check=False):
    """Create a fresh directory, or compare with the expected bytes without writing."""
    require(not spec.is_symlink() and spec.is_file() and spec.stat().st_size <= 16384,
            'Expected a regular JSON file of at most 16 KiB.')
    files = build(json.loads(spec.read_text(encoding='utf8'), object_pairs_hook=unique), pattern)
    require(not folder.is_symlink() and not folder.resolve().is_relative_to(ROOT),
            'Choose a separate directory outside the SDK.')
    if not check:
        folder.mkdir(mode=0o700)
    for name, content in files.items():
        path = folder / name
        if check:
            require(not path.is_symlink() and path.is_file() and path.stat().st_size == len(content)
                    and path.read_bytes() == content, f'{name} does not match the expected plan.')
        else:
            with path.open('xb') as out:
                out.write(content)
    return folder / 'asset-plan.json'


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    cli.add_argument('spec', type=Path)
    action = cli.add_mutually_exclusive_group(required=True)
    action.add_argument('--out', type=Path, help='Create a new directory outside the SDK.')
    action.add_argument('--check', type=Path, help='Verify an existing output without writing.')
    cli.add_argument('--pattern', default=DEFAULT, help='Twelve replay targets, default ' + DEFAULT)
    args = cli.parse_args()
    try:
        print(generate(args.spec, args.check or args.out, pattern=args.pattern, check=args.check is not None))
    except (OSError, ValueError, RecursionError) as error:
        cli.error(str(error))

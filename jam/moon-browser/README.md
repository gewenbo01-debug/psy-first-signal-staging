# Moon Mirror · Twin Moons for browser wallets

The same Psy Staging account starts a session, signs the result and owns the collectible. Network fees still apply. The contract requires no delegate, funding transfer or separate claim. It is a separate collection from #1657, with the same artwork and scoring.

1. Call `authorize_moon(expected_nonce)` with the current nonce, initially zero. The new nonce is one higher. The grant lasts through the start checkpoint plus 360, inclusive.
2. Play two rounds. Each must catch at least nine of twelve waves in `LRLLRLRRLLRR`. A hit scores 100 plus 10 per preceding consecutive hit, up to a 30-point bonus.
3. Call `settle_moon_pass(nonce, left_run, right_run)`. Each replay packs twelve choices into 24 bits with the first wave in the lowest pair. Timeout is 0, left is 1, right is 2 and 3 is invalid. The contract scores both replays and records one nontransferable token atomically.

Before settlement, `revoke_moon(nonce)` clears the deadline. Renewal invalidates the previous nonce. Once minted, all five leaves are immutable. Identical winning words are valid. This enforces one token per account in this collection. The replay checks cannot establish distinct people, separate play sessions or elapsed time.

## Read the owner's record

Read the five four-word leaves at a single confirmed checkpoint, using the deployed contract ID and tree height 4.

| Leaf | Values in order |
| --- | --- |
| 0 | Nonce, owner, deadline or zero, start checkpoint |
| 1 | Minted owner or zero, mint nonce, mint checkpoint, total points |
| 2 | First replay, second replay, first score, second score |
| 3 | Token ID |
| 4 | Metadata commitment |

The ID is `hash_two_to_one([cid,1,0,0], [owner,0,0,0])` with the executing contract's ID. The metadata commitment hashes the first and last four big-endian 32-bit words of the SHA-256 digest of the exact `collection.json` bytes. Expiry leaves ownership intact.

## Offline tests

Set `PILOT_PSY_CLI`, `DARGO_STD_PATH` and `PILOT_DEPS` to the mcp-16 CLI executable, matching compiler's `std.psy` and release dependencies directory. Run from this directory with Node and Python 3 available.

```sh
bash ../pilot-companion/build_vm.sh /tmp/moon-vm
PILOT_COMPANION_VM=/tmp/moon-vm python3 -B test_contract.py -v
```

The tests compare a fresh build to the checked-in artifacts, run the methods in the local VM and cross-check scores and hashes with the browser code.

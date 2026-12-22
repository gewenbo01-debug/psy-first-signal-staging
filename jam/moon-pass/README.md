# Moon Mirror · Twin Moons

This Psy Staging collection mints one nontransferable Moon Pass for the owner when a dedicated account settles two qualifying Moon Mirror replay words. The delegate pays for its own settlement transaction. The contract cannot transfer funds, spend the owner's balance or update Passport progress.

## Grant and settlement

1. Verify the owner and the delegate are distinct registered Staging accounts. Verify the intended delegate policy, access to its signer and an unused mint record before authorizing. The first successful authorization **permanently fixes the delegate UID** for this owner in this collection. Losing that delegate can prevent collection. The contract checks the UID range and validates the caller at settlement. Registration and policy checks before authorization belong to the application.
2. The owner calls `authorize_moon(expected_nonce, delegate)`. Start with nonce zero or read the current grant before renewing. The new nonce is the prior nonce plus one. The deadline is the authorization checkpoint plus 360, inclusive. The owner can call `revoke_moon(nonce)` to clear the deadline. A renewal requires the same delegate and invalidates the previous nonce.
3. The authorized account calls `settle_moon_pass(owner, nonce, left_run, right_run)`. Each 24-bit word encodes twelve choices in low-pair-first order. A timeout is 0, left is 1 and right is 2. Each replay must match at least nine targets in `LRLLRLRRLLRR`. A hit scores 100 plus 10 for each preceding consecutive hit, capped at a 30-point bonus.
4. A successful settlement records the scores, token ID and metadata together. There is no second claim transaction. Both the owner and the dedicated delegate are limited to a single mint for this collection. The owner can still change the grant deadline after a mint. This cannot remove or reissue the token.

Both words may be identical. The contract checks replay validity and scores. It cannot establish elapsed play time, two independent play sessions or unique people. A programmable signer policy can restrict which calls the delegate may submit. The contract itself enforces the delegate account identity, regardless of its key type.

## Reading ownership

Use the same confirmed checkpoint and contract ID for all reads. The state tree height is 4. Keys below are zero-based four-word leaf indices.

| Account | Leaf | Fields in slot order |
| --- | --- | --- |
| Owner | 0 | Grant nonce, delegate UID, deadline or zero, authorization checkpoint |
| Delegate | 1 | NFT owner UID or zero, settlement nonce, mint checkpoint, total points |
| Delegate | 2 | First replay, second replay, first score, second score |
| Delegate | 3 | Token ID |
| Delegate | 4 | Metadata commitment |

Read the delegate UID from owner leaf 0. Check delegate leaf 1 names the requested owner. A zero owner field means no mint. Check the scores and both hashes. The token ID is `hash_two_to_one([cid,1,0,0], [owner,0,0,0])`. For metadata, split the SHA-256 digest of the exact bytes of `collection.json` into eight big-endian 32-bit words. Hash the first four and last four words with the same Psy function. A grant may expire or be revoked after the mint, so an active grant is unnecessary for ownership.

## Offline checks

Use the mcp-16 release and its matching modern Psy compiler standard library. Set `PILOT_PSY_CLI`, `DARGO_STD_PATH` and `PILOT_DEPS` to the executable, standard-library entry file and release dependencies. From this directory run

```sh
bash ../pilot-companion/build_vm.sh /tmp/moon-vm
PILOT_COMPANION_VM=/tmp/moon-vm python3 -B test_contract.py -v
```

The tests compare a fresh build against every checked-in artifact, execute the compiled methods in memory and compare token, metadata and scoring results with the JavaScript SDK. They require no wallet or network.

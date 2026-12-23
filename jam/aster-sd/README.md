# Aster’s Return · Twin Orbits

This contract awards a non-transferable Psy Staging collectible to a player after a dedicated SD Key account settles two winning replays. It uses the same [game rules](../examples/asters-return/game.json) and [scene](../examples/asters-return/scene.html) as the original Aster’s Return. Contract #1664 keeps its existing owner-only receipts. The delegated release has separate state and a different contract ID.

[Developer guide](../BUILD.md) · [Contract](main.psy) · [Collection](collection.json) · [Release hashes](plan.json)

## Reproduce the release offline

From the SDK root, run this with Node 22.17 or newer. The generator never requests a signature or runs the game scene.

```sh
OUT="$(mktemp -d)"
node aster-sd/generate.mjs examples/asters-return "$OUT"
cmp "$OUT/plan.json" aster-sd/plan.json
cmp "$OUT/build/compilation_artifact.json" aster-sd/build/compilation_artifact.json
```

The generated directory contains the source, collection, hashes, ABI, circuit definitions, contract binary and deployment artifact. The expected Aster artifact SHA-256 is `826f85b708326a67a70bfa445f0dd458a176fae9d614487f802e732dbfb08f91`.

For a different game, use its directory containing `game.json` and `scene.html` in place of `examples/asters-return`. Always choose a new or empty output directory. The compiler accepts the table format in the developer guide. A game or scene edit changes the collection commitment. Use `examples/moon-mirror` to test a second game with 12 turns, a nine-point target and 24-bit replays. Generate a new deployment for each distinct release. Generation alone makes no change to Staging or Community.

## Package a standalone game

The shared host compiles the game’s own scene and rules, verifies the on-chain code and adapts its buttons, replay limits and receipt checks. Rehearse with the existing Aster deployment at contract 1665. These commands read Staging without requesting a wallet signature.

```sh
npm run build
HOST="$(mktemp -d)"
node scripts/arcade-host.mjs examples/asters-return aster-sd/deployment.json "$HOST"
python3 -m http.server 8766 --bind 127.0.0.1 --directory "$HOST"
```

Open [the packaged game](http://127.0.0.1:8766/aster.html?game=release). For your own release, substitute your game directory and a deployment file containing your confirmed `cid`, `deployCp` and independently computed policy `fingerprint`. See [Build a new game with SD Keys](../BUILD.md#build-a-new-game-with-sd-keys). The packaging script checks all three method hashes at deployment and at the confirmed head. The output includes a public `arcade-release.json` with the complete game and scene.

## Session and relay boundaries

Use [the session SDK](../BUILD.md#use-the-session-api) with a Psy Wallet Staging build advertising `sd-key/1` and `arcade-v2`. Call `client.authorize()` from the player’s approval control. Use the returned `session.transport` and `session.playUntil` to explain timing. Send the two packed winning replays once with `await session.settle(first, second)`.

**Hosted settlement.** Only the pinned releases Aster’s Return #1665 and Moon Mirror #1670 support this path with `arcadeHosted: 'arcade-hosted/1'`. A new contract requires a different path. [Prepare online](../BUILD.md#hosted-settlement) and keep Psy Wallet unlocked. The service prepares one restricted delegate per owner and contract. The wallet sends the paid grant on approval, before NFT rounds begin. This can cost up to 2.000128 test PSY including settlement funding, even if the player leaves. The 15-minute timer includes grant confirmation. Practice during preparation earns no credit. Win twice in the remaining time.

Wait for the validated hosted result with `durable === true` and `safeToQuitChrome === true` before showing **Safe to quit Chrome**. The service can then sign and submit without the browser. A saved job can still fail. Reopen Psy Wallet to resume receipt checks and see the result. Desktop notifications depend on browser and system permissions.

**Wallet and paired relay.** New deployments use these paths. The wallet reserves the last six minutes of the 15-minute session for the grant and settlement. Win twice within nine minutes. The first acknowledgement permits closing the game tab. Keep Chrome running and Psy Wallet unlocked until confirmation or **Safe to quit Chrome** in the wallet.

[Optional relay pairing](../BUILD.md#relay-setup) happens in the extension’s options. The wallet must confirm the owner grant and sign the exact winning pair before a relay can take over. A trusted worker can finish proving and submit after Chrome exits. A worker on the player’s computer still needs that computer awake. Restarting Chrome resumes public receipt checks, never a signing session. The earlier `aster-v1` tab handoff remains specific to the original public Aster page and contract 1665.

Run `python3 -B tests/aster-browser.py` after the build for simulated browser checks of Aster and Moon Mirror. To check a live release, open `aster.html?game=release&owner=UID` or call `client.read(owner)` with that release. An accepted job can still expire or fail. Check wallet activity and the public receipt before any fresh authorization. Never resubmit an uncertain transaction.

## How a claim works

1. The wallet or hosted service prepares a dedicated SD Key identity. The owner and delegate must be distinct registered Staging accounts. Verify the intended owner, delegate, compiled methods and signer policy before authorizing. A hosted delegate can use the settlement allocation and submit any pair of valid wins for the owner during the grant. It cannot sign as the owner. Verify the submitted replays against the saved attempt.
2. The owner calls `authorize_moon(expected_nonce, delegate)`. The initial expected nonce is zero. The first grant **permanently pairs this owner with that delegate for this contract**. Retain access to the same delegate across restarts. The grant is valid from its execution checkpoint through that checkpoint plus 360, inclusive.
3. Each round contains eight choices, packed as two bits per turn, earliest turn first. Drift is 1 and Ignite is 2. Zero, 3 and extra turns are invalid. The contract independently checks a minimum of 30 points per round. For example, the packed replays 38245 and 38501 score 30 and 32 respectively.
4. The delegate calls `settle_moon_pass(owner, nonce, left_run, right_run)`. The contract checks the direct caller, the owner’s grant, nonce, deadline, previous mint and both scores. Settlement and minting are atomic. Each owner and delegate can earn at most one token in this contract. A grant cannot move an owner's assets.
5. An owner can call `revoke_moon(nonce)` to cancel a pending grant or renew with the same delegate and the current nonce. Renewal increments the nonce. Neither action changes an existing token. Losing access to the delegate before minting can prevent collection.

The method names preserve the original two-account ABI. Each replay must win, and repeating a winning sequence is allowed. The contract cannot prove human play, unique people or elapsed time. The token grants no Passport rewards.

## Verify ownership

For the original Aster contract 1665, use `node scripts/verify-aster.mjs OWNER` with the owner's numeric Staging ID. Supply `--fingerprint HEX` to compare the registered SD Key policy with an independently verified fingerprint. A valid registration alone does not establish a particular policy.

Read the grant and mint at the same confirmed checkpoint. The contract tree height is four. Each zero-based leaf holds four field elements.

| Account | Leaf | Values |
| --- | --- | --- |
| Owner | 0 | Nonce, delegate ID, deadline or zero, start checkpoint |
| Delegate | 1 | NFT owner ID, settled nonce, execution checkpoint, total score |
| Delegate | 2 | First replay, second replay, first score, second score |
| Delegate | 3 | Token ID |
| Delegate | 4 | Collection commitment |

The token is `hash_two_to_one([cid, 1, 0, 0], [owner, 0, 0, 0])`. For metadata, SHA-256 the exact bytes of `collection.json`, split that digest into eight big-endian 32-bit words and apply the same two-to-one function to its halves. The collection includes the canonical game and scene binding.

## Optional native parity checks

Maintainers can compare the Node output against mcp-16 and run the contract in the offline VM. Set `PILOT_PSY_CLI`, `DARGO_STD_PATH` and `PILOT_DEPS` to the mcp-16 executable, its matching standard library entry file and the release dependencies directory. No signer or account is used.

```sh
VM_DIR="$(mktemp -d)"
bash pilot-companion/build_vm.sh "$VM_DIR/vm"
PILOT_COMPANION_VM="$VM_DIR/vm" python3 -B aster-sd/test_contract.py -v
```

The tests check the compiled artifacts, alternative rules, all 256 playable Aster sequences in each round position, invalid encodings, wrong delegates, expiration, revocation, stale nonces and duplicate claims.

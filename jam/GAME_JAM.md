# Build a game on Psy

**Give the player a move they can feel immediately, then give them a result they can verify.** In Sky Relay, you fly a skimmer through eight rings over an ocean. The flight never pauses for a block. A Psy contract checks a signed route, calculates the score and records a personal best.

[Play Sky Relay](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/) · [Download the starter](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/sky-relay.zip) · [Read the contract](./contract/main.psy.rs)

[![Sky Relay on Azure Bay. The skimmer approaches the first ring in the center lane.](./assets/sky-flight.jpg)](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/)

## Take your first flight

Choose **Fly now**. Steer with the left and right arrow keys, A and D, or a tap on either side. Each press shifts the skimmer one lane. Follow the lane name at the top. You score one point each time the skimmer reaches the opening of a ring. Press **P** to pause. The flight log in the bottom right shows the signed moves.

Start with Azure Bay. A perfect run goes **center → left → center → right → right → center → left → center**. The other three courses change the sequence and shorten the interval between rings.

Choose **Export replay** after the finish. Practice runs locally with a fresh key. The exported JSON contains public data and signatures. Practice uses contract and player IDs of zero, so a practice run cannot turn into a Staging result.

## Run the starter

Use a recent Node.js 22 LTS release with npm, and a browser with WebGL 2. Extract the ZIP and open a terminal in the directory containing `package.json`. The starter includes the compiled contract. You can play and edit the client without installing a chain toolchain.

```sh
npm ci
npm test
npm run dev
```

Open [localhost on port 4173](http://localhost:4173/). Run these commands in a second terminal from the same directory. Replace the last path with your downloaded replay.

```sh
node scripts/verify-replay.mjs ~/Downloads/sky-relay-practice.json
npm run build
```

The verifier checks all eight signatures, rejects changes to earlier moves and recalculates the score. The build produces a static `dist/` site. Restart the dev server after editing the source. Serve over HTTPS or localhost so Web Crypto and the wallet can run.

## Make it your game

Start with a change you can see. In [src/game.js](./src/game.js), change Azure Bay from `beat: 2.65` to `beat: 3.2`. Restart the server. There are now 3.2 seconds between rings. The route and signature format stay the same. This is a good first experiment because it exposes exactly what the contract can verify.

| Build a different game | Keep the eight inputs | Change the scene |
| --- | --- | --- |
| Rhythm game | Three drum pads | Pulse the target pad before each beat. |
| Orbital courier | Three docking ports | Give the pilot eight deliveries. |
| Robot relay | Three instructions | Let an agent pick a move, then show humans the replay. |

For all three, keep the lane numbers and use the same scoring rule. Replace the Three.js scene in [src/sky.js](./src/sky.js) and dispatch each decision through [src/main.js](./src/main.js). The view can change without another deployment. For competition, use a trusted source of timing or opponent input. A player can edit their local clock.

| File | Responsibility |
| --- | --- |
| [src/game.js](./src/game.js) | Defines the courses, crossing rule and deterministic score. |
| [src/session.js](./src/session.js) | Creates the temporary key, signs each move history and checks replays. |
| [src/chain.js](./src/chain.js) | Checks the wallet and network, sends calls and reads confirmed state. |
| [contract/main.psy.rs](./contract/main.psy.rs) | Authorizes a session, verifies the final route and updates the score. |
| [src/config.js](./src/config.js) | Selects the Staging contract for your build. |

### Give an agent the controls

Run this tiny offline [pilot](./scripts/pilot.mjs). It picks the target lane at every gate. The second run uses eight center moves instead. Neither command needs a wallet.

```sh
node scripts/pilot.mjs 18065 > pilot.json
node scripts/verify-replay.mjs pilot.json
node scripts/pilot.mjs 18065 CCCCCCCC > center.json
node scripts/verify-replay.mjs center.json
```

Expect 8/8 and 4/8. Both histories have valid signatures. Change `decide()` to experiment with an agent that only sees the current target. The comparison is also a quick way to show why a valid signature alone cannot prove human skill.

## Play on Psy Staging

The shared deployment is pending. You can play without a wallet or follow **Deploy your own contract** below and set the new ID in your local build.

Use a registered [Psy Wallet for Staging](https://wallet-stg.psy-protocol.xyz/) with test PSY for network fees. Use a wallet build compatible with the current Staging prover. The network configuration is published in [Psy Genesis](https://github.com/PsyProtocol/psy-genesis/blob/mainnet-beta/config.json). Staging uses magic `0x1337CF514544CF69`. The game's wallet adapter checks the coordinator and realm endpoints before sending.

1. Select a course, then **Psy Staging** and **Connect wallet**. Check the numeric pilot and contract IDs. Connecting alone sends no transaction.
2. Choose **Open session**. Review the contract, method and fee in the wallet. The first transaction registers a public key for this round. A new session replaces the previous unfinished round for this account and contract.
3. Wait for the game to read back the new round, key and deadline. Fly through eight rings. The wallet stays out of the flight. Each move signs the entire route so far.
4. Choose **Settle run**. The second transaction carries the final packed route and its session signature. After inclusion the client reads the player's state at a single checkpoint and checks the score. Open **Flight log** for the round and checkpoint.

The deadline is the opening checkpoint plus **90 checkpoints**, inclusive. Actual elapsed time varies. Pausing the game does not pause the network. Settle promptly. Scores are the only reward. This game never requests a token approval, transfer or NFT claim.

## Wire the two calls

The browser uses the injected `window.psy` provider. For another frontend, start from the [Psy dapp example](https://github.com/PsyProtocol/psy-template/blob/main/dapp/src/lib/psy.ts) and the guarded calls in this starter. Keep the following operations behind separate user actions. This excerpt shows the data flow. Use the full adapter for wallet changes, rejection, recovery and pending state.

```js
import { CONTRACT_ID } from './src/config.js'
import { createSession, verifyReplay } from './src/session.js'
import { connectPilot, openRun, settleRun } from './src/chain.js'

// Connect on a user gesture, then show the pilot and course for review.
const pilot = await connectPilot()
const session = createSession()

// Open after the player approves this course.
const { context } = await openRun(CONTRACT_ID, pilot, 18065, session.publicKey)
session.bind(context)
const replay = { context, publicKey: session.publicKey, receipts: [] }

// Call once at each crossing. Pass the actual lane, including misses.
function onGate(lane) {
  replay.receipts.push(session.record(lane))
}

// Settle only after the player reviews the result.
async function onSettle() {
  if (!verifyReplay(replay)) throw Error('Incomplete or invalid replay')
  return settleRun(pilot, replay)
}
```

Each wallet call uses `sendTransaction(address, { contract_id, method_name, inputs })` with a BigInt contract ID and BigInt inputs. The [ABI](./contract/build/abi.json) flattens each array into 16 field elements. Each method takes 18 field elements in total.

| Method | Inputs in order | Accepted effect |
| --- | --- | --- |
| `open_session` · `2518630453` | Previous round, course code, 16 public key words | Increments the round, stores the course, deadline and key, sets status to 1. |
| `settle` · `2227331213` | Current round, packed moves, 16 signature words | Verifies the signature, calculates hits, updates best and completed count, sets status to 2. |

The contract requires a direct call from the player account. Each player's first expected round is zero. Read the current value for every subsequent opening. The same round cannot settle twice. The score fields still hold the previous result while a new session is open, so check the round and status before displaying a settlement.

## Reproduce the signed route

Number lanes as left = 0, center = 1 and right = 2. Pack two bits per decision with the first gate in the lowest pair. Lane 3 is invalid. Both targets and actual moves use this format.

```js
const lanes = [1, 0, 1, 2, 2, 1, 0, 1]
const moves = lanes.reduce((n, lane, i) => n + lane * 4 ** i, 0)
console.assert(moves === 18065)
```

The four course codes are 18065, 25625, 25185 and 33929. To change an actual route, update both client allowlists in `game.js` and `session.js`, the contract's course check and your test fixtures. Compile and deploy the new contract before switching the client.

Every receipt signs the following Poseidon digest. The final field is protocol version 1.

```text
poseidon_two_to_one(
  [contract_id, user_id, round, course],
  [deadline, gate_count, packed_moves, 1]
)
```

Serialize the four 64-bit output words in order h3, h2, h1, h0, each big-endian. Sign those 32 bytes directly with secp256k1 ECDSA. The client emits low-S signatures. Public keys are x followed by y and signatures are r followed by s. Each component is eight 32-bit words, least significant word first. The VM reserves `0xffffffff`. The client regenerates a key or signature containing this word.

The browser checks eight signed prefixes. The contract verifies the last signature with `gate_count = 8` and recomputes all eight hits. That keeps the on-chain payload fixed. The first seven receipts make the local history inspectable. They are absent from the settlement call.

## Deploy your own contract

The fastest path uses the included [compilation artifact](./contract/build/compilation_artifact.json). Check the source and compare its bundled artifact digest with the deployment page before signing.

```text
SHA-256  d53b2366c5b1c03c6159210f6789bf2a15a63b42644e4ce5c75e85a723b66d02
```

1. Open [Deploy Sky Relay](./tools/deploy.html) from the local dev server or the hosted guide. Connect your registered Staging wallet.
2. Review the methods and digest. Choose **Deploy** and confirm the fee in the wallet. This is a separate developer transaction. Players do not deploy a contract to play.
3. Wait for an included deployment receipt. Copy the assigned contract ID into `src/config.js` in your local source. Restart the server and confirm the new ID on the connection screen.
4. Fly and settle one round. Verify its exported JSON with `--staging`. Change one move in a copy and ensure verification fails.

The source in this starter uses the Rust-style `.psy.rs` dialect. The compiled artifact is portable across the tested frontend and deployment path. To rebuild the original source use a compatible compiler. This command was tested with the Psy 0.1.2 toolchain's compiler.

```sh
psy_user_cli compile --source contract/main.psy.rs --output-dir contract/build
python3 -B tests/contract.py
```

A CLI that expects the newer `.psy` grammar may reject `&mut self`. Use the bundled build in that case. Compiler compatibility and deployment prover compatibility are separate checks. A verifier fingerprint mismatch means the coordinator rejected the deployment. Switch to a compatible Staging prover before trying again.

## Explore programmable keys

The demo uses an **application-level session key**. The client keeps the secret in memory, binds it to one confirmed context and clears its key buffer on completion or exit. The contract accepts a score only for the current round of the calling account through its deadline. The session key has no wallet spending permission.

For a separate exercise, a CLI with the SD key policy checker can test [a single-call policy](./tools/settle-policy.json) offline. It restricts one batch to one call to the offline test contract 3141 and its settle method, round 1, and a 16-bit moves word. Try both commands. The second must fail because it names round 2.

```sh
psy_user_cli wallet sd-key-policy-check --definition tools/settle-policy.json --call 3141:2227331213:1,18065
psy_user_cli wallet sd-key-policy-check --definition tools/settle-policy.json --call 3141:2227331213:2,18065
```

These are partial policy probes. They neither register a key nor submit an ABI-complete transaction. The policy checks a batch, while the contract enforces expiry, valid lanes, the signature and single settlement. Replace the contract ID in the policy if you deploy a fork.

## Handle failure and trust

| Situation | What your game should do |
| --- | --- |
| Wallet is absent or points to another network | Offer practice. Require the Staging wallet and the registered account for writes. |
| User rejects a prompt | Keep the score. Allow an explicit retry. |
| A request times out | Check the wallet history and read the current round. An unknown result can still land. Never blindly submit twice. |
| Player reloads mid-flight | The ephemeral key is lost. Start a new session to replace the abandoned one. |
| Player reloads after finishing | Use **Review saved run** and **Check run**. This reads state first. An open, unexpired round can then be settled from the same wallet. |
| Storage is unavailable | Keep the tab open and export the replay. The file supports independent verification. The game has no replay import. |
| A different round has opened or the deadline passed | Keep the old replay for inspection and start a new round. |

A local signature authenticates a sequence of decisions. The person controlling the browser can generate a perfect route, fork it or abandon a loss. Both the game key and wallet are controlled by that player. This demo gives immediate local feedback and later on-chain settlement. It provides no independent referee, proof of human play, Sybil protection, guaranteed settlement or network finality during flight.

For a two-player game, bind both parties, the network, rules and match ID into the signed transcript. Define which state requires both signatures, how a player can challenge a conflicting result and how a stalled match expires. Keep prizes out until those rules and independent checks are in place.

## Test the wallet flow

The optional browser test uses Chrome, Python 3.10 or newer, Playwright and cryptography. Keep the local dev server running. The test injects a simulated wallet, intercepts all Staging traffic and checks exported signatures with OpenSSL. It exercises recovery without spending test PSY.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install playwright cryptography
.venv/bin/python tests/browser.py
.venv/bin/python tests/browser.py --mobile --before-reload
```

## Ship a jam entry

Publish the contents of `dist/` to a static HTTPS host. Keep the included third-party licenses. A strong entry lets another developer play immediately, inspect a replay and trace a confirmed result to a contract. Include your playable URL, source, Staging contract ID and one public example replay. Use your own branding and review asset permissions before republishing.

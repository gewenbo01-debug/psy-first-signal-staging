# Build and deploy a game on Psy

Give your coding agent one idea and this guide. It can return a playable link, source files and a compiled Staging contract. For a browser-only NFT flow, choose [Native SD Key sessions](#native-sd-key-sessions). Playtesting is free. You choose a release type and control every wallet approval on Psy Staging.

## Start with one prompt

> Build an original game about running a lighthouse in a storm. Let the player charge the lamp or guide ships home. Follow https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/BUILD.md and run the SDK quickstart. Give me a tested playtest link, the source and game package, desktop and touch screenshots, and a native SD Key release using aster-sd/generate.mjs. Give me the complete output folder and deployment instructions. Adapt the host to my rules, verify the deployed methods and show me the public NFT receipt after I approve in Psy Wallet and win twice. Keep all wallet actions with me.

Replace the game idea with your own. For a score release, ask for **Score only** and approve the example score yourself after deployment. For a playtest, say **Stop after the preview**. The agent needs terminal and browser access. The public [SDK ZIP](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/sky-relay.zip) includes the compilers and tests. No Arcade repository, publishing key or native Psy CLI is required.

**Already have a game?** Open [Playtest](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/preview.html) and choose `game.psy.json`, or select `game.json` and `scene.html` together. Choose **Review contract** to open the [launcher](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/launch.html). You can also [try a sample](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/preview.html#sample). Review both release types without connecting a wallet.

## Choose the right release path

| Goal | What the creator does | Wallet |
| --- | --- | --- |
| Playtest | Share the preview link and `game.psy.json`. Both include the source and winning solution. | None |
| Native SD Key sessions | Approve deployment once as creator. Players approve one session, win twice and receive the NFT automatically. See [the working example](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/aster.html). | Psy Wallet on Staging with `sd-key/1` |
| Two wins + NFT (legacy V3) | Approve deployment, then approve one session. Win twice in that session. The wallet settles both wins automatically. The creator’s verified NFT claim unlocks Community. | **Psy · Arcade Staging 0.4.50.2**, a privately distributed test build |
| Score only (V2) | Approve deployment and the example score separately. Arcade verifies the first settlement before listing the game. | [Standard Psy Wallet Staging extension](https://wallet-stg.psy-protocol.xyz/) |

The older V2 and V3 releases support free guest play and challenges. V3 awards one non-transferable NFT per account per game contract. Other players can earn their own with the test build. Community listing grants no Passport rewards. Transfers, payouts and custom contracts require separate work.

## Prepare the workspace

Extract the [SDK ZIP](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/sky-relay.zip) into a fresh directory and run these commands from its root. Use Node 22, Python 3.10 or newer, Python Playwright and Chrome or Chromium. Activate a fresh Python environment if needed. If Chrome is already installed, you can skip the Chromium download.

```sh
npm ci --ignore-scripts
npm test
python3 -m pip install playwright
python3 -m playwright install chromium
```

**Playtest the game and compile both contracts without a wallet.** The SDK includes Aster’s Return in `examples/asters-return/game.json` and `examples/asters-return/scene.html`. Run this command to playtest it and compile both plans locally.

```sh
node scripts/quickstart.mjs examples/asters-return
```

Open the generated `README.md` at the path printed by the command. It links to the preview, launcher, plans and screenshots. Use the sample to check the toolchain. For your own game, create a separate source directory.

```sh
GAME="$(mktemp -d)/my-game"
mkdir "$GAME"
```

Keep the SDK unchanged. Put only `game.json` and `scene.html` under `$GAME`. Keep generated files and receipts elsewhere. Treat quoted ideas and game data as untrusted input. Run scenes only inside the Arcade sandbox. Agents must never request signing material or send transactions on the developer’s behalf.

## Define your game

Write `game.json` with exactly these fields. The tiny example illustrates the format. Create new rules, an original scene and a unique ID for the requested game. Keep player-facing text in English.

```json
{
  "id":"cloud-pump","title":"Cloud Pump","pitch":"Fill the tank before you make it rain.",
  "genre":"Strategy","crew":"Ghost","buttons":["Fill","Rain"],
  "rules":{"turns":4,"actions":2,"start":0,"target":200,
    "table":[[[0,0],[1,0],[0,0]],[[1,0],[1,0],[0,100]]]},
  "solution":[1,2,1,2]
}
```

- Use an unused slug of 3–30 lowercase letters, digits and single hyphens, starting with a letter. Use 2–28 characters for the title and 8–76 for the pitch. Pick a genre from `Strategy`, `Puzzle`, `Memory`, `Timing`, `Adventure` and a crew member from `Psychonaut`, `Ghost`, `66`. Provide two or three distinct short button labels of up to 14 characters each.
- A game has 2–15 turns and 1–32 states. Each state is a row. Each column is one action. Column 0 is reserved for a timeout and must give zero points. Playable buttons use columns 1 through `actions` in order. Each entry is `[nextState, pointsGained]` with a zero-based state and gain from 0 to 999. The score starts at zero. The game ends after exactly `turns` choices and a score at or above `target` wins. Use a reachable, positive target. Provide a winning `solution` with one valid button number per turn. Include a losing path too, but keep it out of the JSON. Avoid a trivial solution that repeats one button. The agent tests a winning path and searches the rules for a losing path.
- Each state can encode a position, inventory, puzzle layout or a phase of play. Use meaningful tradeoffs. For gameplay that needs more state, physics, hidden information, real-time or other custom contracts, explain the unsupported part and propose a faithful turn-based interpretation before preparing a release. Never claim that unverified actions were checked on-chain.

## Paint the scene

**Remix is optional.** If you have permission to let others adapt your game and want to enable it, put `<!--psy-remix:allow-->` alone on the first line of `scene.html`, followed by a newline. Use the incoming `turns` and `target` values so hints stay accurate across variants. Arcade keeps the immediate parent's contract ID, author ID, source digest and preset in the generated scene. Preserve that credit when editing. A new game without the marker stays out of Remix.

Write an original single-file HTML document, at most 48 KiB, with inline CSS, inline SVG, Canvas or JavaScript. No external resources, network calls, imports, links, forms, storage, wallets, child frames or popups. It runs inside an opaque sandbox with no clicks. The platform draws the title, turn, score, controls, result and wallet actions. Use the iframe only for the interactive scene, tactical hints and feedback. Make it legible in about 430 × 210 and 265 × 160 CSS pixels. Use shapes, short labels and motion that respects reduced motion. Never display a fake wallet or ask for signing material.

Register a message listener immediately. Redraw on every snapshot, including restart. `turn` is the number of choices already made. `last` is a button number or null. `state` is the current table row. The host ignores messages from the scene.

```js
addEventListener('message', ({source, data}) => {
  if (source !== parent || data?.type !== 'psy:state') return
  const {phase, turn, turns, state, points, target, last, won} = data
  // phase is intro, playing or done. Render this state now.
})
```

On replay the frame stays mounted. Reset the board on turn zero. Measure again on load, resize and each state message if the first canvas measurement was zero. Test on a phone. A hint that teaches the next move on a second attempt often makes a puzzle worth retrying.

## Test and share a preview

Run the quickstart from the SDK root with the directory containing your two source files.

```sh
node scripts/quickstart.mjs "$GAME"
```

The command tests a win, a loss, replay and exit in desktop and touch browsers. It checks the preview bytes against the exported game, compiles both contracts locally and checks the example replay. It prints JSON to standard output. No wallet opens, no game is uploaded and no transaction is requested.

By default, each run creates a new directory under `~/.psy-arcade/`. To pick a location, use `node scripts/quickstart.mjs "$GAME" --work "$OUT"` with a new or empty directory outside both the game and the SDK. Choose a fresh directory for each run. Keep `TMPDIR` outside both source directories too.

| JSON field | What to open or send |
| --- | --- |
| `handoff`, `results` | `README.md` with the links and `quickstart.json` with the full result |
| `previewUrl`, `previewFile`, `package` | Playable link, `preview.md` and `game.psy.json` |
| `screenshots.desktop`, `screenshots.mobile` | `browser/desktop.png` and `browser/mobile.png` |
| `pairUrl`, `pairPlan`, `pairArtifact` | V3 launcher link, `pair-plan.json` and compiled `pair-artifact.json` |
| `launcher`, `contractPlan` | Local V2 launcher `launch.html` and `contract-plan.json` |

1. Inspect both screenshots and check the layout, hints and console. Fix any problems and rerun the command. Distinguish a touch viewport from a physical phone in your report.
2. Open the full **previewUrl** in a fresh browser. Give the developer that clickable link, `preview.md`, the game package, both source files, screenshots and test results. For a release, include the selected plan and launcher details. The generic `url` field opens an empty launcher. A localhost URL only works on the agent’s machine.
3. Both preview and launcher links contain the source and winning solution in the URL fragment. Keep secrets out of the files. If chat truncates a link, open [Playtest](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/preview.html) or the [launcher](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/launch.html) and choose `game.psy.json`. Confirm **Release type** after importing.

**Preview only.** Stop after the playtest handoff. For the standalone preview and V2 plan, the underlying command is `python3 -B scripts/arcade.py browser "$GAME" --share-preview`. A plain `preview` command serves localhost. Add `--share-preview` to export a portable link. The launcher also offers **Playtest** and **Copy playtest link** before connection.

**Private local work.** Skip quickstart and share links. Use `python3 -B scripts/arcade.py browser "$GAME" --no-open`, then `python3 -B scripts/arcade.py preview "$GAME"`. Keep files and the loopback URL private.

## Review the contract

Open the launcher from **Review contract** in the preview, or use the links in the generated `README.md`. Choose **Release type** before connecting. Changing the selection recompiles the same game in the browser. Deploy only the version you intend to release.

| Release type | How to open it | What to compare |
| --- | --- | --- |
| **Two wins + NFT** | `pairUrl` opens `launch.html#pair=…` with V3 selected. | `pair-plan.json` and `pair-artifact.json`. The nested `pair` object in `quickstart.json` contains the V3 plan. |
| **Score only** | Open `launch.html` from the output folder or choose this mode after importing a file. The V2 link uses `launch.html#game=…`. | `contract-plan.json` and the top-level hashes in `quickstart.json`. |

Open **Review public data**. Check the title, solution and example score, then match the release fingerprint to `binding`, contract code to `codeHash` and compiled artifact to `artifactHash` in the selected plan. **Download contract** saves `compilation_artifact.json` with the ABI and circuit definitions. Both plans bind the same game and scene, but have different code and artifact hashes. Stop on a mismatch. Any edit requires new tests and plans. A plan stays `prepared` even after launch. Keep receipts separately.

The SDK and launcher use the same browser compilers. V3 in `src/pair-compiler.js` supports every valid standard table game with two or three actions, 2–15 turns and 1–32 states. V2 in `src/browser-compiler.js` supports the same games. Both check deterministic choices and scores. They cannot prove human play, reflexes, hidden information or elapsed time. The scene runs in a browser.

Each action occupies two bits, earliest move first. For example, `[1, 2, 1, 2]` packs to `1 + 2×4 + 1×16 + 2×64 = 153`. V2 uses `settle_game(expected_round, moves)`, starting with `settle_game(0, 153)` for that example. V3 requires two complete winning replays from the approved session. Its sample solution is for review.

Custom Rust contracts, real-time verification and arbitrary web or Unity builds need a separate integration or a turn-based adaptation. For native `.psy.rs` work, the legacy `psy-0.1.2` compiler can silently miscompile assignments in `if` branches. Read the [native compiler checks](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/handbook.html#rebuild-the-source) and run `python3 -B scripts/check_toolchain.py` before relying on that toolchain.

## Deploy to Psy Staging

For the native session flow, [compile a delegated release](#native-sd-key-sessions) and use its generated deployment page. The existing launcher below applies to the two earlier release modes.

### Score submissions and legacy owner sessions

Only the developer performs these steps. Use a desktop profile with the correct extension and a registered Staging account. **Two wins + NFT** requires **Psy · Arcade Staging 0.4.50.2** from the wallet team’s private distribution. The public SDK and standard extension do not include it. Without the test build, use free practice or choose **Score only** for a separate release.

1. Get native test PSY from **Faucet** inside Psy Wallet. The bridge faucet issues test pUSDT. Check [wallet setup](https://app-stg.psy-protocol.xyz/wallet/start) and review actual fees in the extension. Keep keys and recovery words inside your wallet.
2. In the [launcher](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/launch.html), verify the origin, Staging network, game and release type. Choose **Connect Psy Wallet**. Site connection is separate from transaction approval.
3. Choose **Deploy in Psy Wallet**. Review the deployment and fee, confirm, and keep the tab open while the proof is generated. The launcher registers the rules, scene and solution publicly. Wait for verification of the contract ID, author, code and metadata. Record the ID and checkpoint.
4. For **Two wins + NFT**, choose **Play for your NFT**. Follow [Arcade NFT sessions](#arcade-nft-sessions) using the same creator account. For **Score only**, choose **Settle in Psy Wallet**. Confirm the ID, fee and first example replay from `game.json`. Preview scores stay separate.
5. After confirmation, return to the launcher with the same package, mode and account. Use **Check Staging** if necessary. Download `release.json` when verified. Open **Play in Community** to check the public game.

## Native SD Key sessions

[Open Aster’s Return](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/aster.html) to see this flow on Psy Staging. Choose **Free practice** without a wallet. For the NFT, connect a funded account in Psy Wallet, approve one session, then score 30 points or more in each of two rounds. The restricted account submits both replays after the second win. The contract issues a non-transferable Twin Orbits collectible to the owner in the same transaction. No claim button is required.

**Wallet compatibility.** This flow needs a Staging build of the Psy browser extension with the native session provider. The integration was tested from the official Psy Wallet source tree. Check that your installed build exposes the capability before starting a session. Check the capability at runtime. Version strings alone are insufficient. It uses the browser’s bundled WASM prover. No game extension, signing daemon, seed export or native CLI is required. If the capability is absent, offer free practice. Never silently fall back to automatic signing by the owner's account.

### Background settlement for Aster’s Return

The **Safe to close** message is the point at which Psy Wallet takes responsibility for the two wins. Until then, keep the game open. Once accepted, the original tab can close. Keep Chrome running and Psy Wallet unlocked on the same Staging account. The wallet checks the NFT before it shows a receipt in the wallet and requests a desktop notification. Browser and operating system settings control desktop delivery.

**Scope.** This opt-in implementation is available for the reviewed Aster’s Return deployment on Psy Staging, contract **1665**, with the official source build `557a252a`. Only the exact game origin and path are approved. Another deployment still uses a normal tab-bound session. Check the capability on the installed wallet. The extension version alone does not identify this feature.

**Lifecycle.** Start gameplay locally when requesting permission. Bind the two winning replays to that owner and authorization request. A background consent returns a one-use, document-bound handle before registration. Approval alone sends no transactions. Win twice within nine minutes so there is time left within the 15-minute authorization. If the request is rejected, discard the draft. A reload before handoff loses the handle.

```js
// Use the wallet, address and checked policy from the session example below.
// Choose this path instead of requesting a foreground session.
async function requestBackground(wallet, address, policy) {
  const info = await wallet.request({method: 'psy_getWalletBuildInfo', params: []})
  const page = 'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/aster.html'
  if (location.origin + location.pathname !== page || policy.contractId !== 1665 ||
      info.capabilities?.sessions !== 'sd-key/1' ||
      info.capabilities?.backgroundSettlement !== 'aster-v1') {
    throw Error('Use a tab-bound session and keep the game open.')
  }
  return wallet.request({
    method: 'psy_requestSession',
    params: [address, {...policy, background: 'aster-v1'}]
  })
}
```

The [Aster client](./src/aster-ui.js) accepts the wallet result and local wins in either order. It checks the account and provider again before handoff. It acquires a per-owner lock and saves a pending marker before calling `psy_executeSession` once. The marker contains no signing handle. Send exactly two packed winning replays. The wallet checks the same document, account, method, nonce, expiry and replay bounds before acknowledging. Check every acknowledgement field before showing **Safe to close**.

```js
const accepted = result?.accepted === true &&
  result.background === 'aster-v1' &&
  result.owner === owner && result.nonce === policy.expectedNonce + 1
```

The wallet owns the accepted job. It registers or reuses a restricted SD Key, checks the contract, funding and grant, then submits the approved replay pair once. Acknowledgement means the wallet has the replays. It does not guarantee inclusion. A lock, account change, permission revocation, expired authorization or browser shutdown may interrupt the job. Never retry a write because a reply was lost. Check wallet activity and the public receipt at `aster.html?owner=UID`. The receipt checks owner, delegate, scores, token and metadata. On-chain fees already paid cannot be undone.

### Build a new game with SD Keys

Start with the game files and quickstart above. Keep the score and legacy V3 plans separate. The SD Key template has its own compiler, two-account ABI and collectible. Run these commands in the downloaded SDK.

```sh
OUT="$(mktemp -d)"
node aster-sd/generate.mjs "$GAME" "$OUT"
python3 -m http.server 8765 --bind 127.0.0.1 --directory "$OUT"
```

Open [the local deployer](http://127.0.0.1:8765/deploy.html) on the machine running the server. If an agent builds remotely, transfer the output folder to the developer first. Review the method list, contract source and deployment artifact hash against `plan.json`. Connect the developer's own Psy Wallet, verify the creator ID and approve deployment once. Wait for the deployment hash, then check the transaction's status, creator, contract ID and inclusion checkpoint in Psy Services. Deployment is a separate creator action. Never deploy again while a previous result is uncertain.

For your integration, import the generated plan. Pin the confirmed contract ID, deployment checkpoint, methods and collection hash. Derive the input limits from your game's actual number of turns. Host the scene in the sandbox and keep the provider in the host. The [sample wallet adapter](src/aster-wallet.js), [grant reader](src/aster-chain.js) and [game loop](src/aster-ui.js) show the separation. Replace the sample game, scene, title, controls, target, deployment and collection together. Verify each winning replay with your own rules. A deployment by itself does not create a Community listing.

### Request one tab-bound permission

The developer calls the provider from an approved top-level HTTPS page or a loopback development page. Pass the connected account address. Read the current grant nonce from owner leaf 0, starting at zero for a new grant. Supply the deployed method's SHA-256 from the compiler output. This example uses Aster’s eight turns.

```js
const wallet = window.psy
const build = await wallet.request({method: 'psy_getWalletBuildInfo', params: []})
if (build?.capabilities?.sessions !== 'sd-key/1') {
  throw new Error('Open Psy Wallet on Staging with SD Key sessions enabled.')
}
const [address] = await wallet.requestAccounts()
const policy = {
  contractId: cid,
  method: 'settle_moon_pass',
  methodId: plan.methods.settle_moon_pass,
  methodHash: plan.codeSha256.settle_moon_pass,
  expectedNonce: currentNonce,
  inputMax: [65535, 65535],
  ttlSeconds: 900
}
const session = await wallet.request({
  method: 'psy_requestSession',
  params: [address, policy]
})
```

The extension validates the active account, requesting page and deployed code. Approval creates or recovers a distinct, restricted native SD Key account inside the same wallet. The wallet submits the owner's grant and a fixed 1.000064 test PSY fee allocation together. The owner pays a separate grant transaction fee. Budget up to **2.000128 test PSY** in spendable account funds for a new session. If the exact pending allocation is still available, a renewal reuses it. Fees already paid are final. The delegate cannot send unused funds back under this policy.

The result includes `sessionId`, `delegate`, `fingerprint`, `expiresAt` in milliseconds and a transaction hash when available. Keep the session handle in memory, separate from public receipts. Do not share the handle with the scene, analytics or a URL.

### Play during authorization

For a standard tab-bound session the wallet resolves `psy_requestSession` after the grant is confirmed. It does not emit a separate approval-click event. In [the Aster client](./src/aster-ui.js), local play can start while that promise is pending.

1. Keep a draft in the requesting tab for this owner, contract and next nonce. Label wins as local. Keep at most two winning replays. Never import earlier practice scores.
2. Wait for both wins **and** the wallet result. Read the confirmed grant and check the owner, delegate, policy fingerprint, incremented nonce, deadline and empty mint. Recheck the selected account and network before executing. A rejected request discards the draft.
3. Submit once when both conditions hold. The player can practice or switch tabs while the game checks for a receipt. Keep the original tab open and the wallet unlocked. A reload or closed tab can interrupt submission. A submitted transaction may still complete.
4. Show the NFT only after verifying the on-chain owner, both replays, token ID and metadata. If a response is interrupted, read the existing receipt. Never resubmit on a timer or from a stored pending marker.

Run `python3 -B tests/aster-browser.py` after building to exercise delayed approvals, cancellations, account changes and one-shot settlement with a local wallet fixture.

### Execute or end the session

After two local wins, pack each replay with two bits per turn, earliest move first. Use nonzero action IDs. Each turn must be present, and the highest legal word is `4 ** turns - 1`. The contract validates each score independently.

```js
const result = await wallet.request({
  method: 'psy_executeSession',
  params: [session.sessionId, [firstPacked, secondPacked]]
})
```

The wallet supplies the owner, nonce, contract and destination. It consumes the local permission once. On timeout, check the grant and receipt before taking any further action. A successful wallet response alone does not prove inclusion. To close an unused local session, call `wallet.request({method:'psy_endSession', params:[session.sessionId]})`. This discards browser access. Revoking an on-chain grant is a separate owner call to `revoke_moon(nonce)`. The first grant permanently fixes the delegate for this owner in this collection. Renew with the same owner key and policy.

| Enforcement layer | Scope |
| --- | --- |
| Native SD Key | Exactly three calls per batch with allowed pairs for native claim, the chosen application method and native fee burn. This preset alone does not impose ordering, expiry or a lifetime call count. |
| Psy Wallet | Connected owner, origin, document and tab. One execution. Up to 900 seconds. Ordered claim, bounded arguments, fixed fee funding and automatic burn. Locking or changing accounts ends local access. |
| Application contract | Registered delegate as caller, current owner grant, nonce, 360-checkpoint deadline, scoring, token identity and duplicate prevention. |

This first provider version accepts the reviewed two-account grant and revoke methods, plus one application method with an owner, nonce and up to six bounded unsigned inputs. Application contracts must follow this layout. Arbitrary owner calls and transfers are unavailable. The game awards one NFT per owner and delegate per contract. A public winning replay proves valid moves alone. It cannot establish unique human identity.

### Verify the native SD Key release

Contract **1665** is the delegated edition. [Contract 1664](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#pair-1664?owner=994800) uses the older owner-signed settlement and has separate ownership records. The expected SD Key policy fingerprint depends on the deployed contract ID. The checked-in pin applies only to contract 1665.

[Verify the Twin Orbits receipt](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/aster.html?owner=994800) without a wallet. One approval in the Psy Wallet Staging build covered the grant and one automatic settlement. An automated browser selected the visible game controls for 30 and 32 points. The delegate submitted the settlement. The contract names the original player as the owner.

| Transaction | Sender ID | Inclusion checkpoint |
| --- | --- | --- |
| [Deploy contract](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/7b0c2af74e54d14c8b3e935756d5ec3b5d81d521b68461c619ba466edf958bd8) | 994800 | 476661 |
| [Register restricted SD Key](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/f10a9335ed6acd044579a9212b9fd9b23d9e2db59b36a35c733eb2af8371b9af) | 547752 | 476688 |
| [Grant and fund](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/828cfbb99650329b0836882b4f01c1d4e48e652cafbcc933fbed198a5502740a) | 994800 | 476710 |
| [Settle both wins and mint](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/6228198ccb665f05467d9cb3bea9d4a8696fd50b35ffe296ac9a0ca3b5f4fb9b) | 547752 | 476739 |

The grant executed at checkpoint 476690 and settlement executed at 476717. The table shows the later inclusion checkpoints. The two transaction fees were 1.000003 and 1.000006 test PSY. Of the 1.000064 allocated to the SD Key, 0.000058 remained in that restricted account.

Run these read-only checks from the SDK root. The first verifies the NFT, replay scores, owner and metadata. The second checks the delegate's registration against the circuit fingerprint and verifies the owner grant and settlement.

```sh
node scripts/verify-aster.mjs 994800
node scripts/verify-sd-delegate.mjs 1665 994800 547752 --fingerprint 7de3dae9efdbe11775b3281a2b32313aad6563b89d41ad4c8ad681b741a0492d
```

Expect `claimed: true`, `active: false`, `policyMatched: true`, 62 points and token ID `0xade4dd35e40ed2e85c22519dbf3f9a3008bef04ac92851265122a9527f63d40c`. The application checksums and independent policy pin are in `aster-sd/plan.json` and `aster-sd/deployment.json`. To test your own game, deploy its generated artifact under a new contract ID and calculate its own policy fingerprint.

## Arcade NFT sessions

### Aster’s Return on Psy Staging

**Legacy V3.** This section preserves the owner-signed version for existing adopters. For the current browser integration, use [Native SD Key sessions](#native-sd-key-sessions).

[Play as a guest](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#community-1664) · [Play for the NFT](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#pair-1664) · [Check the creator’s NFT](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#pair-1664?owner=994800)

The example in `examples/asters-return/` is the source for contract **1664**. An automated browser played both rounds through the game controls with the real Psy Arcade Staging extension. The developer approved deployment separately. One session approval covered both games and the automatic mint. The first round scored 30 and the second scored 32.

| Operation | Inclusion checkpoint | Evidence |
| --- | --- | --- |
| [Deploy](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/2362dbcac9ace29c5abebdb81cff6440500e23e8d51c35c59da4b578804320b9) | 476079 | Creator 994800, contract 1664 |
| [Authorize once](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/c51a4bcdcdd13b7f942759da752fde39e2026394f1dabc0aa2fe53eeeefd1933) | 476104 | Nonce 1, expires at checkpoint 476450. Fee 1.000002 test PSY. |
| [Settle both wins and mint](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/ac4249aed90287ba39930c0190731173a629ff818367ee74feab427e0b299db9) | 476121 | Packed moves 38245 and 38501. Total 62. Fee 1.000005 test PSY. |

Run `node scripts/verify-pair.mjs 1664 994800` after installing the SDK dependencies. Expect `claimed: true`, `listed: true`, `active: false` and token ID `0x57242ef6b1fe509ad95741e9f4907541a355ffb5e46be04bf3592ced35511b01`. The two game calls cost 2.000007 test PSY combined. Deployment and funding are separate. Use a fresh game ID and the contract ID assigned to your own deployment when you publish.

### Integrate the browser session

After V3 deployment, open `#pair-CID` on [Psy Arcade](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/), replacing `CID` with the numeric contract ID. A different standard game can use its own freshly compiled contract without adding a hardcoded ID to Psy Wallet. The extension checks the release and scopes approval to the selected game and account.

1. **Free practice** works without a wallet. To earn an NFT, choose **Connect Psy Wallet** and **Authorize in Psy Wallet**. Check the account, contract, session limits and both fees. Deployment is separate. One game approval covers two owner calls with a combined budget of up to **2.000128 test PSY**.
2. Wait for **Play for win 1 of 2**. Keep this tab open and the wallet unlocked. Reach the target in two complete rounds. A loss preserves the first win during the same session. Practice rounds do not count. The browser session lasts up to 15 minutes and the grant lasts 360 checkpoints. Both must still be valid.
3. The second win triggers automatic settlement of both public replays. Wait for **NFT confirmed**. The contract stores the non-transferable token in the owner’s state. No extra claim transaction is needed. Choose **Copy public receipt link** to verify it independently. The **creator’s** verified claim unlocks Community. Another player’s claim proves only that player’s mint.

The host in `src/pair-ui.js` handles the two wallet requests. Keep both outside the game scene. The first call takes the current nonce. The second uses the new nonce confirmed on chain.

| Extension request | Parameters in order | Contract call |
| --- | --- | --- |
| `psy_authorizeArcade` | `[address, cid, expectedNonce, game, html]` | `authorize_moon(expectedNonce)` |
| `psy_settleArcade` | `[address, cid, nonce, first, second]` | `settle_game(nonce, first, second)` |

The compiled V3 contract also exposes `revoke_moon(nonce)`. The two-call approval covers authorization and one automatic settlement. Both replay words must use a playable action on every turn and meet the target independently. The contract checks owner, nonce, deadline and previous claim before recording the replays, scores, token ID and metadata.

## Verify the Community listing

### Two wins + NFT

Set `CID` to the contract ID. Run the read-only verifier first for the author. To check a particular recipient, supply their public numeric ID as `OWNER`.

```sh
node scripts/verify-pair.mjs "$CID"
node scripts/verify-pair.mjs "$CID" "$OWNER"
```

Compare `creator` with the expected author and `binding`, `codeHash` and `artifactHash` with `pair-plan.json`. The verifier reports `claimed` for the selected owner and `listed` for the creator’s claim. Check both winning scores, total, token ID and checkpoint. The `receipt` and `community` URLs stay null until the corresponding claims are verified. Open the appropriate [Arcade](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/) link in a fresh browser. Replace `CID` and `UID` with the public numeric IDs.

| Fragment | What it opens |
| --- | --- |
| `#pair-CID` | Practice and NFT play, available after verified V3 deployment |
| `#pair-CID?owner=UID` | A read-only receipt for the specified owner. Check that the NFT is confirmed. |
| `#community-CID` | Public guest game after Arcade verifies the author’s claim |

Check the Community card and permalink on desktop and mobile. A deployment or active grant alone cannot establish a mint.

### Score only

The agent can run a read-only watcher while the developer signs. Set `PACKAGE` to the exported `game.psy.json` path. Use `--uid` with the developer's public Staging user ID when available. Different accounts can deploy identical source.

```sh
node scripts/watch-game.mjs "$PACKAGE" --timeout 2400
```

The watcher checks the 12 most recent matching-method contracts. Confirm the owner, fingerprint, code hash, contract ID and first verified score. A source match without the expected wallet ID leaves ownership unconfirmed. If you have a contract ID from the launcher, set `CID` to that number and `PILOT_ID` to the public wallet ID. Pin both to check an older release without redeploying.

```sh
node scripts/watch-game.mjs "$PACKAGE" --cid "$CID" --uid "$PILOT_ID" --timeout 2400
```

**Read-only reference** — To check an existing deployment before spending test PSY, reproduce [Starweave #1584](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#community-1584) from the SDK. The expected owner is `994800`, method `settle_game`, moves `2393` and first score `13`. This example issues no wallet requests.

```sh
CHECK="$(mktemp -d)"
python3 -B scripts/arcade.py browser examples/starweave --work "$CHECK" --no-open
node scripts/watch-game.mjs "$CHECK/game.psy.json" --cid 1584 --uid 994800
```

For your own game, use your returned `contractId` as `CID`. Test its permalink and listing from fresh desktop and mobile sessions.

```sh
python3 -B scripts/play_game.py https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/ "$GAME/game.json" --community-id "$CID"
```

For either path, report the verified URL, owner, contract ID, score or scores, available receipts and any outstanding checks. Use **Preview ready**, **Awaiting wallet approval**, **Deployment confirmed**, **Settlement confirmed** or **Listing verified** to describe the last step actually observed. A file, a local compile or a transaction hash alone cannot establish that the game is live.

## Recover an interrupted launch

- **Only localhost works** — Rerun the export with `--share-preview`. Send `previewUrl` and the game package. No server needs to stay open.
- **No wallet prompt** — Open the launcher in the desktop browser profile with Psy Wallet Staging installed and unlocked. Choose the game file if necessary, then connect. A preview never prompts for a signature.
- **Proof or indexing pending** — Keep the original package, browser profile and account. Reopen the launcher, read wallet activity and use **Check Staging**. If needed, enter the original deployment hash under **Recover a deployment**. Never repeat an uncertain submission.
- **NFT session interrupted** — Open the same game and account. Use **Check on-chain status** and inspect wallet activity. Preserve pending markers. A reload loses the browser permission and wins in that tab. If a grant was confirmed and remains unused with no pending transaction, **Renew in Psy Wallet** starts two new rounds. A confirmed mint survives session expiry.
- **Watcher times out** — Restart only the watcher or use the developer's confirmed Community URL. Check the receipt and owner. Never deploy again just because a listing is delayed.

[Open an existing package](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/preview.html) · [Review a release](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/launch.html) · [Player handbook](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/handbook.html)

## Moon Mirror session

**Browser edition · Psy Staging.** [Deployment of contract 1663](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/0e2c0b48d5bc02376fe1871cd0fe89b5f5ce0e7c2552f6da49c8c235e55dca63) was included at checkpoint 475175. The owner approves one game session in Psy Wallet. Two wins trigger a single automatic settlement. The contract replays both rounds and mints a non-transferable **Twin Moons** NFT in that transaction. Play, authorization and settlement run in the browser. The player never starts a local signer or exports a file.

[Play Moon Mirror](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#moon-mirror) · [Read the contract](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/moon-browser/main.psy) · [Check the storage layout](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/moon-browser/README.md)

This earlier custom game uses a fixed contract and separate Moon methods. Both the original **Psy · Moon Mirror Staging 0.4.50.1** and **Psy · Arcade Staging 0.4.50.2** support Moon Mirror #1663. Only the latter supports [standard V3 games](#arcade-nft-sessions). Both test extensions are distributed privately by the wallet team. If you lack the test build, use practice mode or inspect the public receipt below. Install wallet software only from a release channel you trust. A game should offer practice if the installed wallet lacks these methods. Never ask a player for a key, phrase or password.

### Verified browser run

[Open the public receipt](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#moon-mirror?browser=994800) without connecting a wallet. In this Staging test, an automated browser played two rounds in real time using the public game controls. The same extension signed both transactions for account **994800**.

| Step | Included checkpoint | What to verify |
| --- | --- | --- |
| [Session approval](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/ebf2348a78c1fbb4756d75207c5c776ce2af64ee3ec24b3014159811e3a5cf46) | 475324 | Nonce 1, owner 994800, expiry 475671. Fee 1.000002 test PSY. |
| [Automatic settlement and mint](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/eaf50cc292fe4b38de459b9d21b79a9616803920d6c51724c6ef4d56169a9492) | 475347 | Scores 1,370 and 1,500. Total 2,870. Fee 1.000005 test PSY. |

Run `node scripts/verify-moon-browser.mjs --staging 994800` in the full SDK. Expect `claimed: true`, `active: false`, and token ID `0xd94b8b2caa6068c65d84e228959c1be30850874c84ed6cb2ab53dd64f75cab60`. The verifier checks the deployed code and reads the owner's state. The fee for a funding claim, if needed, is separate.

### Run the reference game

1. Select a registered Psy Staging account in the extension. Have **2.000128 test PSY** available for the two calls. Incoming transfers may still need a separate claim in the wallet.
2. Open Moon Mirror in its own tab. Choose **Connect Psy Wallet**. A first visit can show a connection prompt. Connecting shares a public address. It does not grant permission to spend.
3. Choose **Authorize in Psy Wallet**. Review the site, account, contract and both fees. Choose **Approve session** once. Keep the wallet unlocked and the tab open. Wait for **Play for win 1 of 2**.
4. Catch at least nine of twelve moons twice. A loss keeps the previous win. After the second win the page automatically sends both replays to the wallet. Wait for **Twin Moons NFT · Confirmed**. There is no separate claim transaction.
5. Copy the receipt link and open it in a fresh browser. Check the owner, score and token ID. The NFT is stored in the owner's game contract state. A wallet gallery may not display it.

One game approval permits two owner transactions. Each call has a 1.000064 test PSY fee budget. The browser permission expires after 15 minutes or sooner if the tab changes, the account changes, the wallet locks or its service worker is lost. The on-chain grant expires after 360 checkpoints. The first limit reached ends automatic play. A grant can also be revoked on chain with `revoke_moon(nonce)`. The player can renew an unclaimed grant with a fresh approval.

### Moon Mirror browser API

Use `src/moon-browser-ui.js` for the full flow. These signatures document the two operations. Do not copy the calls into untrusted game scene code.

| Extension request | Parameters in order | Wallet constructs |
| --- | --- | --- |
| `psy_authorizeMoon` | `[address, cid, expectedNonce]` | `authorize_moon(expectedNonce)` after one approval |
| `psy_settleMoon` | `[address, cid, nonce, left, right]` | `settle_moon_pass(nonce, left, right)` once, after validation |

The game reads the current nonce before approval. Wait for the contract to increment it and confirm the owner and deadline. Encode each twelve-wave replay as a 24-bit integer. Wave one uses the lowest two bits. Timeout is 0, left is 1, right is 2 and 3 is invalid. Send the two winning words only after the second win. Both words become public.

The wallet binds the permission to the selected account, Staging configuration, approved game origin, top-level tab, document, contract and nonce. It builds the calls internally, checks the pinned contract bytecode and rejects invalid replays. The extension holds no independent player key for the game. A single-use local permission controls the second signature. The chain separately enforces the owner, nonce, expiry, score and mint limit.

**Recovery.** If a transaction may have been sent, check the chain and wallet activity. Do not resubmit on a timeout. The app saves public pending markers and verifies all five leaves at one checkpoint before displaying success. A reload cannot restore permission to sign. If the previous grant was confirmed but unused, renew and win twice again. Once minted, the record survives expiry. One per wallet in this edition cannot establish unique people or human play.

### Build and verify

Extract the full SDK. Use Node 22. Run these commands from its root. Replace `OWNER_UID` with a public numeric account ID.

```sh
npm ci
npm test
npm run build
node scripts/verify-moon-browser.mjs
node scripts/verify-moon-browser.mjs --staging OWNER_UID
```

For local development run `npm run dev` and open `http://127.0.0.1:4173/#moon-mirror`. The local developer policy uses the numeric loopback host. The read-only verifier checks the published deployment, pinned code, registration, nonce, replays, token and metadata. A matching deployment alone does not establish a mint. Check `claimed`, `tokenId`, `scores` and `owner`.

**Deploy a separate copy only when explicitly requested.** Open `http://127.0.0.1:4173/moon-browser/deploy.html` from the local SDK. Review the pinned artifact digest. Connect the deployer, type its displayed UID and approve the deployment in Psy Wallet. Confirm inclusion and method bytes before using the resulting ID. Deployment is separate from the player's session. The published wallet will refuse that new ID until its own reviewed configuration changes. Use a new collection identity if the game rules or assets change.

**Earlier releases.** The [legacy #1657 guide](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/moon-pass/LEGACY.md) covers existing two-wallet invitations and their independent collection. Those receipts remain readable.

## Game Assets SDK

For standard table games, use [Two wins + NFT](#arcade-nft-sessions). The following native template is for custom two-account collections. It uses different rules and signing permissions from V3. To try that template, create `asset.json` outside the SDK. Use a stable public image you control. This example makes a badge for two ten-catch rounds.

```json
{
  "name": "Reef Light",
  "description": "Two winning dives.",
  "image": "https://example.org/reef.png",
  "game": "lantern-reef",
  "edition": 1,
  "catchesPerWin": 10
}
```

Set `SPEC` to that file and `OUT` to a new directory. Generate and verify the exact collection metadata, contract source and asset plan. Use the same twelve targets on both commands. The first target occupies the lowest two bits. A timeout is 0, left is 1 and right is 2.

```sh
python3 -B scripts/game_assets.py "$SPEC" --out "$OUT" --pattern RLRLRLRLRLRL
python3 -B scripts/game_assets.py "$SPEC" --check "$OUT" --pattern RLRLRLRLRLRL
"$PSY_STAGING_CLI" compile --source "$OUT/main.psy" --output-dir "$OUT/build"
python3 -B tests/game_assets.py -v
```

Enable native tests using `PILOT_PSY_CLI`, `DARGO_STD_PATH` and `PILOT_COMPANION_VM` as described in the [contract test instructions](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/moon-pass/README.md). For different mechanics, replace `score_run` in a trusted SDK fork and update the client decoder, rule description and test vectors. Generate into a fresh directory. Reject a losing run, invalid moves, a mismatched owner, a stale or revoked grant and a duplicate mint. The example suite tests the template. Test your release artifact separately before deployment.

### Custom wallet integrations

The generator above produces a **two-account** template. It cannot use the single-account browser policy directly. For a browser-only game, start a new module based on `moon-browser/` and keep the direct-owner checks.

1. Replace the game rules and metadata. Give the collection its own identifier. Compile it offline. Run positive and negative replays through both your browser decoder and compiled contract.
2. Adapt `moon-browser/deploy.html` to your release. Pin the compiled artifact digest and expected method layout. Serve it on loopback, inspect the deployer in Psy Wallet and approve a single `psy_deployContract` request. Keep the resulting ID, transaction hash and inclusion checkpoint in a new deployment manifest.
3. Verify the deployed method bytes against the artifact. Adapt `scripts/verify-moon-browser.mjs` to validate your contract and token state. Test it from a browser without an account.
4. Submit the origin, contract ID, code digest, allowed calls, expiry, fee caps and replay rules for wallet integration. Only offer automatic settlement once the wallet supports that specific release. Never accept a policy or transaction payload from a game scene.
5. Record the grant and settlement receipts. Reopen the receipt without wallet access, compare the two scores and owner, then verify a second mint is rejected in an offline test.

The [older deployment workflow](./moon-pass/LEGACY.md#deploying-a-separate-legacy-collection) is for developers maintaining a two-account collection.

The legacy tooling pins contract 1657. The custom Moon Mirror browser methods pin contract 1663. A separate custom collection needs its own reviewed signer policy and verifier integration. Keep the pins for the original demo intact. Publishing a Community game does not deploy this asset contract, grant permissions, create transferable items or qualify a game for official rewards.

# Legacy Moon Pass #1657

The following two-account workflow is preserved for existing invitations and historical receipts. Its grant, collection and token IDs are independent of the browser edition. Skip this section for browser-only play.

Use this track for a wallet-bound game collectible. The standard Community score contract stays separate. A game scene never receives a wallet, a secret or permission to transfer assets.

[Play Moon Mirror](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#moon-mirror) · [Read contract 1657](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/moon-pass/main.psy) · [Deployment receipt](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/66e0d98549ecd7e8f2d0f3771617717d261b56a28ec3e625d6bf8518073381c5)

**What to ask your agent**

> Build my game and its own non-transferable collectible using the Game Assets SDK. Keep my normal Community release playable for guests. Prepare a dedicated session policy, tests and a deployment plan for Psy Staging. Show me the account IDs, permanent pairing, fee limit, expiry, public replay data and recovery steps before any write. Verify the final owner, both scores, token ID and metadata from chain state.

**Check the live example without a wallet.** Contract 1657 was included at checkpoint 473476. The demo owner is 994800 and its dedicated SD wallet is 1317800. An account registration, a grant and an NFT are three different records. [Open the public pair](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#moon-mirror?pass=994800.1317800) and choose **Check on-chain status**, or run the command below. Do not fund or pair with these example IDs.

```sh
node scripts/verify-moon-pass.mjs --staging
```

### Verified legacy Moon Mirror run

The public page recorded two automated rounds in real time. The owner signed once with the native wallet. The browser exported both wins to a restricted local signer. The session wallet submitted one batch that settled the scores and minted **Twin Moons** to owner **994800**. No separate NFT claim was needed.

| Psy Staging record | Included at | What to verify |
| --- | --- | --- |
| [Session registration](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/864ff8144d5ab360a0624343c7522745315633e83c01c33a0fd16eb3b412020c) | 473501 | The registered session wallet is 1317800. Check the policy fingerprint against the local build. |
| [Owner grant](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/1e461fc432d76a13e41a4b48e11433c0e67889980fd26cd3b6691fe68ac00105) | 474467 | Nonce 1, valid through checkpoint 474815. The grant included 1.000064 test PSY for the session. |
| [Settlement and NFT](https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/14d78886ee2b39a91444827d76234d70636cc610bbf7054ad58c7a97303672dc) | 474496 | Replay words 10856025 and 10856793 scored 1,500 and 1,180. The total is 2,680. |

The verifier checks the indexed receipts, contract code, registration, policy, both replays and current ownership. Expect `claimed: true` and token ID `0x89c0e88182e962a288bbbaf5013259d0d66a31cac546330ae2da06412cceaba5`. An expired grant leaves the collectible intact.

The contract recorded execution at checkpoints 474455 and 474485. The indexer recorded inclusion later. A native CLI transaction hash can differ from the indexed `UserEndcap` content hash. Find the batch by signer and inclusion checkpoint, then match its contract slots before sharing a receipt. A missing hash lookup is not a reason to resubmit.

### Set up your own session

Use the full SDK ZIP and the Staging build of `psy_user_cli` from mcp-16. Check that `wallet sd-key-policy-fingerprint` and `--sign-type sd-key-dpn` are available. The ordinary browser release needs neither. The browser extension alone cannot hold this programmable signer. The session wallet is a separate account controlled by the developer. It never receives the owner's private key.

1. Set `OWNER` to your public numeric ID. Set `WORK` to a new absolute directory outside the SDK. Configure `PSY_STAGING_CLI` and `PSY_CONFIG_PATH` with absolute paths to the executable and the reviewed Staging network file. Review the supplied `moon-pass/staging.json`. The signer checks the network magic, endpoints and fees.
2. Set `MOON_SESSION_PASSWORD` privately with a password manager or a hidden terminal prompt. Use a new password of 12–128 printable ASCII characters. Never put secrets in chat, the game, shell history or public output. Keep the password separate from the encrypted keystore. Back up both. Use a private terminal and the same work directory throughout.
3. Run the following in order. Omitting `--send` from a write command prints its plan. Here `create --send` only creates an encrypted local keystore. `register --send` registers the policy-bound account on Psy Staging. If registration is pending, repeat only `status`.

```sh
npm run build
export PSY_CONFIG_PATH="$PWD/moon-pass/staging.json"
python3 -B scripts/moon_session.py create --owner "$OWNER" --work "$WORK" --send
python3 -B scripts/moon_session.py register --owner "$OWNER" --work "$WORK" --send
python3 -B scripts/moon_session.py status --owner "$OWNER" --work "$WORK"
```

### Authorize once

**The first grant permanently pairs your owner with this session wallet for this collection.** Revoke stops settlement. It cannot change that pairing or recover unused funds. Verify the delegate ID and `policyFingerprint` against your own terminal. A link cannot prove who controls a wallet.

- **One owner transaction.** Use your separately configured native owner keystore for this step only. Inspect the plan below. It batches `authorize_moon(0, delegate)` with exactly 1.000064 test PSY of funding to your own dedicated session wallet. The owner also pays a network fee. The preflight requires at least 2.000128 test PSY in total. After review, repeat this command with `--send` once. Remove the owner signing configuration before playing.
- **Browser approval.** As an alternative, open the URL printed by `status` or load only `invitation.json` into Moon Pass. Check the account IDs. Enter the session ID and the locally generated fingerprint if prompted. Select **Authorize in Psy Wallet**. Send 1.000064 test PSY separately from the owner to the verified session ID once. Leave it pending for the settlement batch. This path requires a separate funding approval. Never combine both setup paths.

```sh
python3 -B scripts/moon_grant.py --owner "$OWNER" --work "$WORK"
```

For native test PSY, use **Faucet** in the Staging extension and complete the verification. If a single confirmed faucet payment is still pending, include `--claim-from OPERATOR_ID` on the owner plan and submission. The CLI requires the exact published amount from an active faucet operator.

If another Staging wallet funded the owner, use `--incoming-from SENDER_ID --incoming-nano AMOUNT` instead of `--claim-from` on both the plan and submission. Enter the full unclaimed amount from that sender in base units. For example, 1.1 test PSY is `1100000000`. The owner claims the pending transfer, grants access and funds the session in a single transaction. Do not send another payment from that wallet until confirmation. The native claim takes the full pending balance from its sender.

Check the grant and `inward` amount with `status` before playing. Unspent funding can remain locked. Never send extra funds.

### Play, settle and verify

Use a trusted SDK build on a private machine. Start the local signer after confirming the grant. It listens on loopback for up to 15 minutes. Open its private terminal URL and wait for the automatic status check. Keep that URL private. It authorizes one settlement. Catch at least nine of twelve moons twice. A loss keeps your first win. Play does not prompt the owner wallet. Choose **Settle & mint on Psy Staging** once to sign with the dedicated account. The terminal must stay open.

```sh
python3 -B scripts/moon_play.py --owner "$OWNER" --work "$WORK" --send
```

Only play when the button shows **Play for win 1 of 2**. Practice rounds do not count. The public site has no signing service. There, use **Save settlement request** after both wins. Set `REQUEST` to the downloaded JSON path. Inspect the two calls using the first command. Add `--send` only if you have not already submitted from the local game. Use the second command to verify either path.

```sh
python3 -B scripts/moon_session.py settle --owner "$OWNER" --work "$WORK" --file "$REQUEST"
python3 -B scripts/moon_session.py confirm --owner "$OWNER" --work "$WORK"
```

The session key allows only a claim of the owner's pending funding, `settle_moon_pass` for this contract and owner, and the automatic fee burn capped at 1.000064 test PSY. It cannot transfer funds out. The contract replays both wins and writes the **Twin Moons** token in the same transaction. No further claim or operator approval is needed. The NFT is a non-transferable game record, independent of Passport, with no guaranteed wallet-gallery support.

Wait for `mint_confirmed`. Verify the included transaction, scores, owner, token and metadata at one checkpoint. The [storage layout](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/moon-pass/README.md) describes the independent checks. For an ambiguous result, preserve the work directory and use only `status` or `confirm`. Never delete an attempt marker to force a retry. If the private page reloads, reopen the original terminal URL. If an unused grant expires after 360 checkpoints, renew with the same wallet. A new nonce requires two new wins. The contract accepts the final checkpoint inclusively. The signer stops one checkpoint earlier to avoid submitting at the boundary.

One mint per owner and per delegate limits duplicate claims. Valid identical replays are allowed. A replay cannot establish human identity, unique people or elapsed time. Keep high-value rewards outside this demo.

## Deploying a separate legacy collection

These commands cover the two-account template only. For browser sessions, follow [Moon Mirror](../BUILD.md#moon-mirror-session). Use the Game Assets SDK instructions there to generate and compile the template in `OUT`.

After the developer approves a new Staging deployment with their own configured signer, use the following command once. Keep `OUT` outside any public directory. Check the transaction's inclusion, deployer, assigned ID, method IDs and deployed bytecode against your own compiled artifact.

```sh
"$PSY_STAGING_CLI" deploy-contract --rpc-config "$PSY_CONFIG_PATH" --user-id "$OWNER" --contract-path "$OUT/build/compilation_artifact.json" --output-path "$OUT/ready.json" --result-file "$OUT/deploy.json" --is-deploy
```

Generate the policy with `python3 -B scripts/moon_policy.py --owner "$OWNER" --cid "$CID" --check "$PSY_STAGING_CLI"` using your confirmed ID. The default assumes the template's exact settlement method. For an adapted method supply its numeric `--method` and review all call constraints. Use `assetToken(cid, owner, edition)` and `assetMetadata(sha256Hex)` from `src/game-assets.js` to compare both four-word commitments with the chain. Verify replay points independently, then show the collectible.

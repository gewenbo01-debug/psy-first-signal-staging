# Optional exercise · Moon Mirror

Use this section for the original built-in Moon Mirror example. For its separate Staging runner, see [Agent deployment](#agent-deployment). For new games, return to [BUILD.md](./BUILD.md).

The full source kit already contains `src/game-moon-mirror.js` and its tests. Open those files to study a hand-written arcade integration. To recreate the exercise from scratch, use an isolated checkout without an existing `moon-mirror` registration. With Node.js 22 and npm, run `npm ci` in that fresh checkout, then `npm run new-game -- moon-mirror`. Replace the generated five-tap demo and keep the host, other games and their records intact.

### Moon Mirror rules

A moon is falling into one of two bays. A mirror can bounce it across the gap. **Catch nine of twelve moons.** Draw the moon, two receivers, a shrinking time indicator and a readable **Direct** or **Mirror** cue with an icon. Show the current wave, catches, streak and score. Preview the rule before **Start**. Give immediate catch or miss feedback and show the correct bay.

- **Left** and **Right** buttons also accept the arrow keys or A/D. Use one input path per gesture. Ignore held keys and extra inputs. Only the first choice per wave counts. The wave lasts its full interval.
- Use these cues in order. Uppercase means catch the indicated side. Lowercase means catch the opposite side. Present words and shapes in the UI so color is optional.

| Waves | Cues | Seconds each | Correct choices |
| --- | --- | --- | --- |
| 1–4 | `L R r L` | 2.5 | `L R L L` |
| 5–8 | `l r R l` | 2.0 | `R L R R` |
| 9–12 | `L r l R` | 1.5 | `L L R R` |

- A catch scores `100 + 10 * Math.min(previousStreak, 3)`. A wrong choice or timeout scores zero and resets the streak. End after 24 seconds of active play. Win at nine or more catches. A perfect round earns **1,500**.
- On the result screen, show win or loss, catches, points, personal best, **Play again** and a way back. Explain one missed cue if possible.

### Integrate with the host

Export `game` from your generated module. For Moon Mirror use `id: 'moon-mirror'`, `title: 'Moon Mirror'`, `crew: 'Ghost'`, `genre: 'Timing'`, `max: 1500`, a short `pitch` and `mount({ root, finish, exit, exitLabel })`. The other crew choices are `'66'` and `'Psychonaut'`. See [Pulse Lab](./src/pulse.js) and [the host](./src/arcade.js).

1. Keep rules pure and importable by Node. Pass elapsed time and choices into the logic. Create DOM and mutable round state inside `mount` only. Scope styles and input to the game. Use original inline SVG or CSS, large touch targets, keyboard focus and reduced motion.
2. Freeze the clock when hidden. Resume without counting background time. **Play again** resets the state, clock and controls without duplicating handlers.
3. Call `finish(points)` once per completed round, win or loss. Points must be a safe integer from zero through `game.max`. The host returns `{ best, record, saved }` and counts completion toward local progress. If `saved` is false, explain that the result lasts only in this tab.
4. Label the back button with `exitLabel` and call `exit()`. A quit before completion never calls `finish`. Return an idempotent cleanup function that cancels animation frames, timers and audio, removes listeners and prevents stale callbacks after exit. The host clears `root`.

### Test and hand off

Add `tests/moon-mirror.test.js` using `node:test` and `node:assert/strict`. Test a perfect win, the eight/nine boundary, all timeouts, duplicate inputs, quit, restart and a single completion callback. Always choosing left yields **six catches and 620 points**. Use a controlled clock for timing tests.

```sh
npm test
npm run build
npm run dev
```

The server builds at startup. Restart after edits. Open [Moon Mirror](http://127.0.0.1:4173/#moon-mirror) directly and via [Games](http://127.0.0.1:4173/#games). The browser session policy requires the exact local origin `http://127.0.0.1:4173`. For guest practice on a busy port, use `PORT=4174 npm run dev` and adjust links. Test a keyboard and a phone-sized touch viewport. Play twice, quit mid-round, reopen, then check **Games → Finished** and the best score after reload. Check for clipped controls and console errors.

Return the local URL, run instructions, controls, changed files, `dist/sky-relay.zip`, test results, a screenshot and any unverified steps. Confirm the ZIP contains the module, registration and tests. Edit source only. Builds replace `dist/`. Keep credentials outside the starter. Do not publish, push, connect a wallet, deploy a contract or send a transaction without explicit authorization.

## Two wins and a collectible

Use the full SDK and follow the [browser session guide](./BUILD.md#moon-mirror-session) for contract 1663. The special **Psy · Moon Mirror Staging** extension 0.4.50.1 uses a single owner account. One approval covers the grant and automatic settlement after two wins. Settlement mints a non-transferable **Twin Moons** NFT. A new game or deployment needs its own reviewed wallet policy.

For existing two-account invitations, follow the [legacy Moon Pass guide](./moon-pass/LEGACY.md) for contract 1657. The first grant permanently pairs the owner and session accounts. The native deployment exercise below covers the separate score-only contract used by the 1581 reference.

## Agent deployment

**Scope.** The `scripts/moon-staging.py` runner uses the fixed Moon Mirror rules. New games use [BUILD.md](./BUILD.md). An ordinary game prompt does not authorize a transaction. A Staging task must explicitly authorize deployment or settlement, with the selected test user and intended round. If the user already authorized the task, proceed within that scope. Never use Mainnet, a different account, a token transfer or an NFT claim.

> Use the specified inputs in the Moon Mirror section of GAME_JAM.md. With my authorized Psy Staging test account and configured native signer, deploy one fresh Moon Mirror contract and settle one specified first-round test. Report the contract ID, both hashes, the score, execution and inclusion checkpoints, and verify the state from Staging. Stop on an ambiguous transaction and perform read-only checks. Keep secrets out of the output.

1. Use the [full project](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/sky-relay.zip). Open [Moon Mirror on Staging](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/handbook.html#moon-mirror-on-staging) or the same section in `GAME_JAM.md`. Run `npm ci`, `npm test`, `python3 -B tests/moon-cli.py` and `node scripts/verify-moon.mjs --staging`. The last command checks the existing public reference on 1581 without a wallet.
2. Preview the exact move string with `python3 -B scripts/moon-staging.py plan --moves LRLLRLRRLLRR --expected-round 0`. The example is a perfect synthetic test vector. Use the actual choices when asked to settle a played game. Never substitute the example for a player’s game.
3. Use the operator-configured `PSY_STAGING_CLI`, `PSY_CONFIG_PATH` and native signer. Only after authorization run the documented `deploy` and `settle` commands with `--send`. Keep the same private work directory outside the game. Use `confirm` to re-read results. Never repeat a write after a timeout or missing receipt.
4. Match the method digest, owner, contract ID, previous round, packed choices, recomputed catches, points, wins and best. Report what the live chain confirmed. The reference receipt is historical evidence for 1581 only. Do not present it as evidence for your own deployment.

The native runner pins the reviewed Moon Mirror artifact and checks its bytecode. Other game rules require separate contracts, tests and reviewed build digests. Never bypass those checks by renaming files. For the signed Sky Relay examples use `node scripts/verify-replay.mjs receipts/replay.json` and `node scripts/verify-duo.mjs receipts/duo.json`. Contracts 1579 and 1580 verify eight-ring Sky Relay routes only.

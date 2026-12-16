# Build a Psy Arcade game

For an explicit Moon Mirror Staging deployment or settlement request, skip the game generator and follow [Agent deployment](#agent-deployment) below. For a new game, use this brief. Preserve the requester’s idea and existing edits. If no idea was supplied, build **Moon Mirror** below. Deliver a working local game, tests and a handoff.

## Copy this into a coding agent

> Build an original game for Psy Arcade. My idea is [describe the player’s choice, goal and theme, or write “default”]. Follow https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/AGENTS.md and use the local starter or download https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/agent-starter.zip. Implement the game, play it on desktop and mobile, test scoring and cleanup, then give me a playable local URL and the source ZIP. Keep it local and wallet-free.

For a custom idea, replace the default title, ID, rules, score cap and examples together. Keep the game easy to explain, with two primary controls, a round under 45 seconds and one action to replay.

## Get the source

Check `node -v` and `npm -v` first. Use Node.js 22 and npm. Switch to a local Node 22 installation if needed. If `package.json`, `scripts/new-game.mjs` and `src/extensions.js` are already present, work in that directory. Otherwise run this in Bash or Zsh from a writable workspace. The **agent starter** leaves out the finished Moon Mirror solution. The **full source** ZIP already contains it. Use a fresh agent starter to build the default from scratch. Both include development files missing from a static Pages checkout.

```sh
mkdir psy-arcade-work && cd psy-arcade-work &&
curl -fL --retry 3 --retry-all-errors https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/agent-starter.zip -o starter.zip &&
unzip -q starter.zip
```

Use a fresh directory if that name exists. Review the starter, run `npm ci` in a fresh checkout and check `npm test` before editing. For a new entry, run the generator.

```sh
npm run new-game -- moon-mirror
```

The generator creates `src/game-moon-mirror.js` and registers it once in `src/extensions.js`. Resume an existing requested entry in place. Choose a different unused lowercase slug if there is a conflict. Replace the generated five-tap demo completely. Keep the host, other games and their records intact.

## Default game · Moon Mirror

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

## Integrate with the host

Export `game` from your generated module. For Moon Mirror use `id: 'moon-mirror'`, `title: 'Moon Mirror'`, `crew: 'Ghost'`, `genre: 'Timing'`, `max: 1500`, a short `pitch` and `mount({ root, finish, exit, exitLabel })`. The other crew choices are `'66'` and `'Psychonaut'`. See [Pulse Lab](./src/pulse.js) and [the host](./src/arcade.js).

1. Keep rules pure and importable by Node. Pass elapsed time and choices into the logic. Create DOM and mutable round state inside `mount` only. Scope styles and input to the game. Use original inline SVG or CSS, large touch targets, keyboard focus and reduced motion.
2. Freeze the clock when hidden. Resume without counting background time. **Play again** resets the state, clock and controls without duplicating handlers.
3. Call `finish(points)` once per completed round, win or loss. Points must be a safe integer from zero through `game.max`. The host returns `{ best, record, saved }` and counts completion toward local progress. If `saved` is false, explain that the result lasts only in this tab.
4. Label the back button with `exitLabel` and call `exit()`. A quit before completion never calls `finish`. Return an idempotent cleanup function that cancels animation frames, timers and audio, removes listeners and prevents stale callbacks after exit. The host clears `root`.

## Test and hand off

Add `tests/moon-mirror.test.js` using `node:test` and `node:assert/strict`. Test a perfect win, the eight/nine boundary, all timeouts, duplicate inputs, quit, restart and a single completion callback. Always choosing left yields **six catches and 620 points**. Use a controlled clock for timing tests.

```sh
npm test
npm run build
npm run dev
```

The server builds at startup. Restart after edits. Open [Moon Mirror](http://localhost:4173/#moon-mirror) directly and via [Games](http://localhost:4173/#games). If the port is busy, use `PORT=4174 npm run dev` and adjust links. Test a keyboard and a phone-sized touch viewport. Play twice, quit mid-round, reopen, then check **Games → Finished** and the best score after reload. Check for clipped controls and console errors.

Return the local URL, run instructions, controls, changed files, `dist/sky-relay.zip`, test results, a screenshot and any unverified steps. Confirm the ZIP contains the module, registration and tests. Edit source only. Builds replace `dist/`. Keep credentials outside the starter. Do not publish, push, connect a wallet, deploy a contract or send a transaction without explicit authorization.

## Agent deployment

**Scope.** These writes are available only for the fixed Moon Mirror rules. The ordinary game prompt authorizes local play only. A Staging task must explicitly authorize deployment or settlement, with the selected test user and intended round. If the user already authorized the task, proceed within that scope. Never use Mainnet, a different account, a token transfer or an NFT claim.

> Use the specified inputs in the Moon Mirror section of GAME_JAM.md. With my authorized Psy Staging test account and configured native signer, deploy one fresh Moon Mirror contract and settle one specified first-round test. Report the contract ID, both hashes, the score, execution and inclusion checkpoints, and verify the state from Staging. Stop on an ambiguous transaction and perform read-only checks. Keep secrets out of the output.

1. Use the [full project](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/sky-relay.zip), not the blank agent exercise. Open [Moon Mirror on Staging](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/guide.html#moon-mirror-on-staging) or the same section in `GAME_JAM.md`. Run `npm ci`, `npm test`, `python3 -B tests/moon-cli.py` and `node scripts/verify-moon.mjs --staging`. The last command checks the existing public reference on 1581 without a wallet.
2. Preview the exact move string with `python3 -B scripts/moon-staging.py plan --moves LRLLRLRRLLRR --expected-round 0`. The example is a perfect synthetic test vector. Use the actual choices when asked to settle a played game. Never substitute the example for a player’s game.
3. Use the operator-configured `PSY_STAGING_CLI`, `PSY_CONFIG_PATH` and native signer. Only after authorization run the documented `deploy` and `settle` commands with `--send`. Keep the same private work directory outside the game. Use `confirm` to re-read results. Never repeat a write after a timeout or missing receipt.
4. Match the method digest, owner, contract ID, previous round, packed choices, recomputed catches, points, wins and best. Report what the live chain confirmed. The reference receipt is historical evidence for 1581 only. Do not present it as evidence for your own deployment.

The native runner pins the reviewed Moon Mirror artifact and checks its bytecode. Other game rules require separate contracts, tests and reviewed build digests. Never bypass those checks by renaming files. For the signed Sky Relay examples use `node scripts/verify-replay.mjs receipts/replay.json` and `node scripts/verify-duo.mjs receipts/duo.json`. Contracts 1579 and 1580 verify eight-ring Sky Relay routes only.

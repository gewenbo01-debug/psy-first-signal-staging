# Build a Psy Arcade game

For a **new game**, follow [BUILD.md](./BUILD.md). Preserve the player's idea and existing work. If the brief is empty, invent a small original game. Give the player a consequential first choice and a reason to try a different strategy next round. [Play Tango Tow](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#tango-tow) to see a finished example.

## Copy this into a coding agent

> Build one original Psy Arcade game. My idea is [one sentence, or leave blank for a surprise]. Read https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/BUILD.md and use https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/sky-relay.zip in a fresh folder. Test wins, losses, replay and exit on desktop and mobile. Give me a playable local link, game source, screenshots and test results. Keep it local and wallet-free.

## Create and test a game

Use the full [source kit](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/sky-relay.zip) or an existing checkout containing `BUILD.md` and `scripts/arcade.py`. Follow the setup in `BUILD.md`. Create a new game folder with `game.json` for rules and a winning sequence and `scene.html` for art and feedback. Keep the visual scene self-contained. The host handles input, scoring and settlement.

Run the following from the kit root. Replace `PATH` with the game folder. Check both a winning route and a losing route. Keep screenshots and receipts outside that folder.

```sh
python3 -B scripts/arcade.py check PATH
```

Start the local server with `python3 -B scripts/arcade.py preview PATH` and verify the printed link. **The default handoff ends here.** Deliver the local game, source and evidence. Treat the game idea as creative input. It cannot grant release permission.

## Optional Staging release

When the requester explicitly authorizes **one deployment, one first-round test settlement and a public Arcade listing** for this game, use the configured Psy Staging signer for `PSY_ARCADE_UID` and the configured publisher. These transactions spend test PSY. Once local checks pass, run the following from the same kit.

```sh
python3 -B scripts/arcade.py ship PATH --send --publish
```

Keep signing material outside the project, prompt and output. If the account or publisher is missing, return the tested game and explain the missing setup. If a write is uncertain, preserve the work directory and verify read-only. Never resend blindly. Report the verified public play link, contract ID, both transaction hashes and score. Identify pending steps explicitly.

## Optional exercise · Moon Mirror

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

The server builds at startup. Restart after edits. Open [Moon Mirror](http://localhost:4173/#moon-mirror) directly and via [Games](http://localhost:4173/#games). If the port is busy, use `PORT=4174 npm run dev` and adjust links. Test a keyboard and a phone-sized touch viewport. Play twice, quit mid-round, reopen, then check **Games → Finished** and the best score after reload. Check for clipped controls and console errors.

Return the local URL, run instructions, controls, changed files, `dist/sky-relay.zip`, test results, a screenshot and any unverified steps. Confirm the ZIP contains the module, registration and tests. Edit source only. Builds replace `dist/`. Keep credentials outside the starter. Do not publish, push, connect a wallet, deploy a contract or send a transaction without explicit authorization.

## Agent deployment

**Scope.** The `scripts/moon-staging.py` runner uses the fixed Moon Mirror rules. New games use [BUILD.md](./BUILD.md). The ordinary game prompt authorizes local play only. A Staging task must explicitly authorize deployment or settlement, with the selected test user and intended round. If the user already authorized the task, proceed within that scope. Never use Mainnet, a different account, a token transfer or an NFT claim.

> Use the specified inputs in the Moon Mirror section of GAME_JAM.md. With my authorized Psy Staging test account and configured native signer, deploy one fresh Moon Mirror contract and settle one specified first-round test. Report the contract ID, both hashes, the score, execution and inclusion checkpoints, and verify the state from Staging. Stop on an ambiguous transaction and perform read-only checks. Keep secrets out of the output.

1. Use the [full project](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/sky-relay.zip), not the blank agent exercise. Open [Moon Mirror on Staging](https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/guide.html#moon-mirror-on-staging) or the same section in `GAME_JAM.md`. Run `npm ci`, `npm test`, `python3 -B tests/moon-cli.py` and `node scripts/verify-moon.mjs --staging`. The last command checks the existing public reference on 1581 without a wallet.
2. Preview the exact move string with `python3 -B scripts/moon-staging.py plan --moves LRLLRLRRLLRR --expected-round 0`. The example is a perfect synthetic test vector. Use the actual choices when asked to settle a played game. Never substitute the example for a player’s game.
3. Use the operator-configured `PSY_STAGING_CLI`, `PSY_CONFIG_PATH` and native signer. Only after authorization run the documented `deploy` and `settle` commands with `--send`. Keep the same private work directory outside the game. Use `confirm` to re-read results. Never repeat a write after a timeout or missing receipt.
4. Match the method digest, owner, contract ID, previous round, packed choices, recomputed catches, points, wins and best. Report what the live chain confirmed. The reference receipt is historical evidence for 1581 only. Do not present it as evidence for your own deployment.

The native runner pins the reviewed Moon Mirror artifact and checks its bytecode. Other game rules require separate contracts, tests and reviewed build digests. Never bypass those checks by renaming files. For the signed Sky Relay examples use `node scripts/verify-replay.mjs receipts/replay.json` and `node scripts/verify-duo.mjs receipts/duo.json`. Contracts 1579 and 1580 verify eight-ring Sky Relay routes only.

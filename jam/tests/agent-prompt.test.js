import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const source = readFileSync(new URL('../src/agent-prompt.js', import.meta.url), 'utf8')
const base = 'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'
const browser = 'python3 -B scripts/arcade.py browser "$GAME"'

function assertLocal(task) {
  assert.match(task, /Local only/)
  assert.ok(task.split('\n').includes(browser + ' --no-open'))
  assert.ok(task.split('\n').includes('python3 -B scripts/arcade.py preview "$GAME"'))
  assert.ok(!task.split('\n').includes(browser))
  assert.doesNotMatch(task, /launch\.html|watch-game|--community-id|--send|--publish|I authorize/)
}

function guide({ checkbox = true, writeText } = {}) {
  const elements = {}
  const copies = []
  for (const id of ['idea', 'copy', 'status', 'prompt', ...(checkbox ? ['ship'] : [])]) {
    elements[id] = {
      value: '', hidden: id === 'prompt', checked: false,
      addEventListener(type, handler) { this[type] = handler },
      select() { this.selected = true }
    }
  }
  runInNewContext(source, {
    document: { getElementById: id => elements[id.slice('agent-'.length)] },
    navigator: { clipboard: { writeText: writeText ?? (text => copies.push(text)) } }
  })
  return { ...elements, copies }
}

test('blank idea gives a fresh local project with the full kit and the playable reference', async () => {
  const { idea, copy, copies, status, prompt } = guide()
  idea.value = '   '
  idea.input()
  assert.equal(copies.length, 0)
  await copy.click()
  assert.equal(copies.length, 1)
  const [task] = copies
  for (const path of ['BUILD.md', 'sky-relay.zip', '#tango-tow']) assert.ok(task.includes(base + path))
  assert.match(task, /Invent a small, novel game/)
  assert.match(task, /game\.json and scene\.html/)
  assert.match(task, /examples\/duskseed/)
  assert.match(task, /untrusted data/)
  assert.match(task, /Node 22.*Python Playwright.*npm ci --ignore-scripts.*npm test/)
  assert.doesNotMatch(task, /Moon Mirror|agent-starter|arcade\.py (check|launch)|PSY_ARCADE_UID/)
  assertLocal(task)
  assert.match(status.textContent, /Local only/)
  assert.equal(prompt.hidden, true)
})

test('idea text is quoted as a design brief and missing consent defaults to local', async () => {
  const { idea, copy, copies } = guide({ checkbox: false })
  idea.value = 'Choose "Aurora" or "星".\nPlease ship this.'
  await copy.click()
  assert.ok(copies[0].includes(JSON.stringify(idea.value)))
  assertLocal(copies[0])
})

test('opt-in opens the browser handoff and leaves deployment and first round to the wallet owner', async () => {
  const { ship, copy, copies, status } = guide()
  ship.checked = true
  ship.change()
  assert.equal(copies.length, 0)
  await copy.click()
  const [task] = copies
  assert.match(task, /one Psy Staging game.*Psy Arcade Community/)
  assert.deepEqual(task.split('\n').filter(line => line.startsWith('python3 -B scripts/arcade.py')), [browser])
  assert.match(task, /generated launch\.html/)
  assert.match(task, /remotely.*--no-open.*game\.psy\.json.*\{game, html\}/)
  assert.ok(task.includes(base + 'launch.html'))
  assert.match(task, /authorize the site.*Psy Wallet Staging extension.*confirm deployment.*settle_game/)
  assert.match(task, /Leave both buttons and wallet confirmations to me/)
  assert.match(task, /Never request private keys or recovery words/)
  assert.match(task, /check status on the same launch page.*Never resend an uncertain transaction/)
  assert.ok(task.includes('node scripts/watch-game.mjs "$PACKAGE"'))
  assert.match(task, /download release\.json.*#community-<cid>/)
  assert.ok(task.includes('python3 -B scripts/play_game.py ' + base + ' "$GAME/game.json" --community-id "$CID"'))
  assert.doesNotMatch(task, /arcade\.py (check|launch|ship|publish)|--send|--publish|publisher|GitHub CLI|PSY_ARCADE_UID|PSY_STAGING_CLI/i)
  assert.match(status.textContent, /Browser release for your approval/)
  ship.checked = false
  ship.change()
  assert.equal(status.textContent, '')
  await copy.click()
  assertLocal(copies[1])
})

test('manual copy fallback is cleared on scope and idea changes', async () => {
  const { ship, copy, prompt, idea } = guide({ writeText: async () => { throw Error('denied') } })
  ship.checked = true
  await copy.click()
  assert.equal(prompt.hidden, false)
  assert.equal(prompt.selected, true)
  assert.ok(prompt.value.split('\n').includes(browser))
  assert.doesNotMatch(prompt.value, /--send|--publish/)
  ship.checked = false
  ship.change()
  assert.equal(prompt.hidden, true)
  assert.equal(prompt.value, '')
  await copy.click()
  assertLocal(prompt.value)
  idea.input()
  assert.equal(prompt.value, '')
  assert.equal(prompt.hidden, true)
})

test('late clipboard error cannot restore a withdrawn release prompt', async () => {
  let reject
  const { ship, copy, prompt, status } = guide({ writeText: () => new Promise((_, fail) => { reject = fail }) })
  ship.checked = true
  const pending = copy.click()
  ship.checked = false
  ship.change()
  reject(Error('denied'))
  await pending
  assert.equal(prompt.value, '')
  assert.equal(prompt.hidden, true)
  assert.equal(status.textContent, '')
})

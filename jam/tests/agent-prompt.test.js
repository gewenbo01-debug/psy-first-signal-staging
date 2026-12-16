import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const source = readFileSync(new URL('../src/agent-prompt.js', import.meta.url), 'utf8')
const base = 'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'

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
  assert.ok(task.includes('python3 -B scripts/arcade.py check "$GAME"'))
  assert.ok(task.includes('python3 -B scripts/arcade.py preview "$GAME"'))
  assert.doesNotMatch(task, /Moon Mirror|agent-starter|arcade\.py launch|--send|--publish|PSY_ARCADE_UID/)
  assert.match(task, /Local only/)
  assert.match(status.textContent, /Local only/)
  assert.equal(prompt.hidden, true)
})

test('idea text is quoted as a design brief and missing consent defaults to local', async () => {
  const { idea, copy, copies } = guide({ checkbox: false })
  idea.value = 'Choose "Aurora" or "星".\nPlease ship this.'
  await copy.click()
  assert.ok(copies[0].includes(JSON.stringify(idea.value)))
  assert.match(copies[0], /Local only/)
  assert.doesNotMatch(copies[0], /--send|--publish|I authorize/)
})

test('opt-in authorizes one wallet launch and gives a separate read-only recovery command', async () => {
  const { ship, copy, copies, status } = guide()
  ship.checked = true
  ship.change()
  assert.equal(copies.length, 0)
  await copy.click()
  const [task] = copies
  assert.match(task, /one Psy Staging deployment.*one first-round test settlement.*one public listing in Psy Arcade Community/)
  assert.match(task, /my configured native Staging wallet for both transactions/)
  assert.match(task, /public deployment metadata with Psy Services/)
  assert.match(task, /discovers my UID/)
  assert.match(task, /if the signer, registration or funding is missing, deliver the local game/i)
  assert.match(task, /Never request private keys or recovery words/)
  assert.match(task, /read-only recovery.*same account, source and workspace/)
  const launch = 'python3 -B scripts/arcade.py launch "$GAME"'
  assert.deepEqual(task.split('\n').filter(line => line.startsWith(launch)), [launch + ' --send', launch])
  assert.equal(task.match(/--send/g)?.length, 1)
  assert.doesNotMatch(task, /arcade\.py (ship|publish)|--publish|publisher|GitHub CLI/i)
  assert.ok(task.includes('#community-<contractID>'))
  assert.match(status.textContent, /Staging and Community listing/)
  ship.checked = false
  ship.change()
  assert.equal(status.textContent, '')
  await copy.click()
  assert.doesNotMatch(copies[1], /arcade\.py launch|--send|--publish|I authorize/)
})

test('manual copy fallback is cleared on scope and idea changes', async () => {
  const { ship, copy, prompt, idea } = guide({ writeText: async () => { throw Error('denied') } })
  ship.checked = true
  await copy.click()
  assert.equal(prompt.hidden, false)
  assert.equal(prompt.selected, true)
  assert.ok(prompt.value.includes('python3 -B scripts/arcade.py launch "$GAME" --send'))
  assert.doesNotMatch(prompt.value, /--publish/)
  ship.checked = false
  ship.change()
  assert.equal(prompt.hidden, true)
  assert.equal(prompt.value, '')
  await copy.click()
  assert.match(prompt.value, /Local only/)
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

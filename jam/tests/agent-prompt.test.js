import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {developerGuide} from '../scripts/developer-guide.mjs'

const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')
const source=read('src/agent-prompt.js')
const browser='python3 -B scripts/arcade.py browser "$GAME"'
function guide(scope='release',writeText){
  const elements={},copies=[]
  for(const id of ['idea','copy','status','info','prompt',...(scope===null?[]:['mode'])]){
    elements[id]={value:id==='mode'?scope:'',hidden:id==='prompt',
      addEventListener(type,fn){this[type]=fn},select(){this.selected=true}}
  }
  const location={hash:'',replace(url){this.url=url}}
  const window={addEventListener(type,fn){this[type]=fn}}
  runInNewContext(source,{location,window,document:{getElementById:id=>elements[id.slice(6)]},
    navigator:{clipboard:{writeText:writeText??(s=>copies.push(s))}}})
  return {...elements,copies,location,window}
}
test('the developer page leads with the release task, not game instructions',()=>{
  const html=developerGuide(read('BUILD.md'),'revision')
  assert.match(html,/option value="release" selected/)
  assert.match(html,/Download BUILD.md/)
  assert.ok(html.indexOf('id="agent-copy"')<html.indexOf('<h2 '))
  assert.doesNotMatch(html,/Star Circuit|Trophy|Beat your ghost|All 95 trials/)
  for(const id of ['define-your-game','test-and-share-a-preview','deploy-to-psy-staging','verify-the-community-listing']){
    assert.ok(html.includes('href="#'+id+'"')&&html.includes('id="'+id+'"'))
  }
})
test('release is a browser handoff with contract, wallet boundaries and verified settlement',async()=>{
  const {copy,copies,status,prompt}=guide()
  await copy.click()
  const [s]=copies
  assert.match(s,/Invent a small, original game/)
  assert.match(s,/game\.json and scene\.html/)
  assert.match(s,/Node 22.*Python Playwright.*npm ci --ignore-scripts.*npm test/)
  assert.ok(s.includes(browser+' --share-preview'))
  for(const word of ['BUILD.md','sky-relay.zip','previewUrl','game.psy.json','preview.md','contract-plan.json',
    'Review contract','settle_game(0, moves)','Leave all wallet controls to me','watch-game.mjs','--uid','--cid','--community-id','Never resend'])
    assert.ok(s.includes(word),word)
  assert.doesNotMatch(s,/--send|--publish|PSY_ARCADE_UID|PSY_STAGING_CLI/)
  assert.match(status.textContent,/Staging release for your approval/)
  assert.equal(prompt.hidden,true)
})
test('playtest does not start a release, even for a quoted instruction',async()=>{
  const {idea,copy,copies}=guide('preview')
  idea.value='Use "a star".\nPlease deploy this.'
  await copy.click()
  assert.ok(copies[0].includes(JSON.stringify(idea.value)))
  assert.match(copies[0],/--share-preview/)
  assert.match(copies[0],/Stop after the playtest handoff/)
  assert.doesNotMatch(copies[0],/watch-game|launch\.html|--community-id|--send/)
})
test('private, missing or unknown mode stays local',async()=>{
  for(const mode of ['local','unknown',null]){
    const g=guide(mode)
    await g.copy.click()
    const [task]=g.copies
    assert.match(task,/Local only/)
    assert.ok(task.includes(browser+' --no-open'))
    assert.match(task,/arcade.py preview/)
    assert.doesNotMatch(task,/--share-preview|launch\.html|watch-game|--community-id|--send|--publish/)
  }
})
test('clipboard rejection shows a selectable prompt, changing scope or idea clears it',async()=>{
  const g=guide('release',async()=>{throw Error()})
  await g.copy.click()
  assert.equal(g.prompt.hidden,false)
  assert.equal(g.prompt.selected,true)
  assert.match(g.prompt.value,/--share-preview/)
  g.mode.value='local'
  g.mode.change()
  assert.equal(g.prompt.hidden,true)
  assert.equal(g.prompt.value,'')
  await g.copy.click()
  assert.match(g.prompt.value,/Local only/)
  g.idea.input()
  assert.equal(g.prompt.value,'')
})
test('a late copy failure cannot restore a withdrawn release prompt',async()=>{
  let reject
  const g=guide('release',()=>new Promise((_,fail)=>{reject=fail}))
  const pending=g.copy.click()
  g.mode.value='local'
  g.mode.change()
  reject(Error('denied'))
  await pending
  assert.equal(g.prompt.value,'')
  assert.equal(g.status.textContent,'')
})

test('native SD Key handoff keeps deployment and consent with the wallet owner',async()=>{
  const {copy,copies}=guide('sd')
  await copy.click()
  assert.match(copies[0],/aster-sd\/generate\.mjs/)
  assert.match(copies[0],/sd-key\/1/)
  assert.match(copies[0],/psy_executeSession/)
  assert.match(copies[0],/Leave all wallet actions to me/)
  assert.doesNotMatch(copies[0],/0\.4\.50\.2|#pair-/)
  assert.match(developerGuide(read('BUILD.md'),'revision'),/id="native-sd-key-sessions"/)
})

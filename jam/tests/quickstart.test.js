import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {existsSync, mkdtempSync, mkdirSync, readFileSync, renameSync, rmSync, symlinkSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {gunzipSync} from 'node:zlib'
import {preparePair, quickstart, copyQuickstartSdk} from '../scripts/quickstart.mjs'
import {collectSdkSources} from '../scripts/sdk-sources.mjs'
import {compileGame} from '../src/browser-compiler.js'
import {evaluate} from '../src/creator-rules.js'

const root = fileURLToPath(new URL('../',import.meta.url))
const example = join(root,'examples/starweave')
const load = path => JSON.parse(readFileSync(path,'utf8'))
const sha = bytes => createHash('sha256').update(bytes).digest('hex')
const temp = t => {
  const dir=mkdtempSync(join(tmpdir(),'arcade-quickstart-test-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  return dir
}

async function fixture() {
  const game=load(join(example,'game.json'))
  const html=readFileSync(join(example,'scene.html'),'utf8')
  const {binding,codeHash}=await compileGame(game,html)
  return {data:Buffer.from(JSON.stringify({game,html})+'\n'),
    tested:{id:game.id,binding,codeHash,...evaluate(game.rules,game.solution)}}
}

test('V3 handoff uses the exact V2 playtest bytes and a separate compiled artifact',async t=>{
  t.mock.method(globalThis,'fetch',()=>assert.fail('Unexpected network request'))
  const {data,tested}=await fixture()
  const {plan,bytes,pairUrl}=await preparePair(data,tested)
  const url=new URL(pairUrl)
  assert.equal(url.origin+url.pathname,'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/launch.html')
  assert.equal(url.search,'')
  assert.match(url.hash,/^#pair=[\w-]+$/)
  assert.deepEqual(Buffer.from(url.hash.slice(6),'base64url'),data)
  assert.equal(plan.status,'prepared')
  assert.equal(plan.version,3)
  assert.equal(plan.network,'Psy Staging')
  assert.equal(plan.binding,tested.binding)
  assert.equal(plan.metadataHash,tested.binding)
  assert.equal(plan.artifactHash,sha(bytes))
  assert.notEqual(plan.codeHash,tested.codeHash)
  assert.equal(plan.winsRequired,2)
  assert.deepEqual(plan.winningReplay,{moves:2393,points:13,win:true,state:2})
  assert.deepEqual(plan.methods.map(m=>[m.name,m.id,m.inputs]),[
    ['authorize_moon',2744182197,1],['revoke_moon',2984929841,1],['settle_game',1123957345,3]])
  assert.equal(JSON.parse(bytes).circuit_definitions.length,3)
  assert(!('cid' in plan || 'txHash' in plan || 'uid' in plan))
})

test('Reject mismatched test results, modified source and injected deployment parameters',async()=>{
  const {data,tested}=await fixture()
  for(const change of [{moves:2394},{win:false},{id:'other'},{points:0},{binding:'0'.repeat(64)}]){
    await assert.rejects(preparePair(data,{...tested,...change}), /tested browser replay/)
  }
  const {game,html}=JSON.parse(data)
  await assert.rejects(preparePair(Buffer.from(JSON.stringify({game,html:html+' '})),tested),/tested browser replay/)
  await assert.rejects(preparePair(Buffer.from(JSON.stringify({game,html,uid:42})),tested),/game\.psy\.json/)
})

test('CLI has no signing or publication options and leaves supplied files untouched',async t=>{
  const dir=temp(t)
  const cli=join(root,'scripts/quickstart.mjs')
  for(const option of ['--send','--publish','--uid','--open']){
    const run=spawnSync(process.execPath,[cli,example,option],{encoding:'utf8',cwd:dir})
    assert.notEqual(run.status,0)
    assert.equal(run.stdout,'')
    assert.match(run.stderr,/Unknown option/)
  }
  const existing=join(dir,'existing')
  mkdirSync(existing)
  writeFileSync(join(existing,'sample.txt'),'preserve')
  await assert.rejects(quickstart(example,existing), /new or empty/)
  assert.equal(readFileSync(join(existing,'sample.txt'),'utf8'),'preserve')
  const linked=join(dir,'alias')
  symlinkSync(example,linked,'junction')
  await assert.rejects(quickstart(example,join(linked,'out')), /outside the SDK/)
  await assert.rejects(quickstart(example,join(root,'dist','out')), /outside the SDK/)
  assert(!existsSync(join(linked,'out')))
})

test('Unsafe scenes stop before browser execution or creating a handoff',async t=>{
  const dir=temp(t)
  const source=join(dir,'untrusted game')
  mkdirSync(source)
  writeFileSync(join(source,'game.json'),readFileSync(join(example,'game.json')))
  writeFileSync(join(source,'scene.html'),'<script src="other.js"></script>')
  writeFileSync(join(source,'package.json'),'{"scripts":{"install":"exit 7"}}')
  const output=join(dir,'output')
  await assert.rejects(quickstart(source,output),/self-contained scene/)
  assert(!existsSync(output))
})

test('private Quickstart SDK contains the exact approved build dependency closure without local-only examples',t=>{
  const dir=temp(t)
  const sdk=join(dir,'private-sdk')
  const required=collectSdkSources(root)
  copyQuickstartSdk(sdk)
  const actual=collectSdkSources(sdk)
  assert.deepEqual([...actual.keys()],[...required.keys()])
  for(const [name,bytes] of required)assert(actual.get(name).equals(bytes),'Changed SDK source: '+name)
  for(const name of ['moon-sd/deployment.json','scripts/build.mjs','scripts/sdk-sources.mjs','examples/lantern-reef/game.json']){
    assert(required.has(name),'Missing required source: '+name)
    assert(readFileSync(join(sdk,name)).equals(required.get(name)))
  }
  for(const local of ['examples/signal-foundry','games','dist'])assert.equal(existsSync(join(sdk,local)),false)
  assert([...required.keys()].every(name=>!name.startsWith('node_modules/')))
  assert(existsSync(join(sdk,'node_modules','esbuild')))
  // A missing mandatory path is diagnosed before a private browser build.
  renameSync(join(sdk,'moon-sd','deployment.json'),join(dir,'removed-deployment.json'))
  assert.throws(()=>collectSdkSources(sdk),/Missing SDK source: moon-sd\/deployment.json/)
})

// Keep the base node suite usable on a machine without Playwright.
if(process.env.PSY_QUICKSTART_BROWSER_TEST==='1') test('Packaged browser handoff from an external game directory',async t=>{
  const dir=temp(t)
  const source=join(dir,'game with spaces')
  mkdirSync(source)
  for (const file of ['game.json','scene.html']) writeFileSync(join(source,file),readFileSync(join(example,file)))
  const output=join(dir,'my launch')
  const result=await quickstart(source,output)
  assert.deepEqual(load(result.results),result)
  assert.deepEqual(load(result.pairPlan),result.pair)
  assert.equal(load(result.contractPlan).method,'settle_game')
  assert.equal(sha(readFileSync(result.pairArtifact)),result.pair.artifactHash)
  const packageBytes=readFileSync(result.package)
  assert.deepEqual(gunzipSync(Buffer.from(new URL(result.previewUrl).hash.slice(4),'base64url')),packageBytes)
  assert.deepEqual(Buffer.from(new URL(result.pairUrl).hash.slice(6),'base64url'),packageBytes)
  const md=readFileSync(result.handoff,'utf8')
  assert(md.includes(result.previewUrl)&&md.includes(result.pairUrl))
  assert.match(readFileSync(result.launcher,'utf8'),/launch\.html#game=/)
  for(const file of Object.values(result.screenshots))assert(readFileSync(file).length>1000)
})

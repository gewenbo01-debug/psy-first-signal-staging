import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {existsSync,mkdtempSync,mkdirSync,readFileSync,readdirSync,rmSync,symlinkSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {buildHost,hostPage,verifyRelease} from '../scripts/arcade-host.mjs'
import {encodeCircuit} from '../src/arcade-cbor.js'
import {compileDelegated} from '../aster-sd/compiler.js'
import {collectSdkSources} from '../scripts/sdk-sources.mjs'
import {archiveFiles,buildSeal,hostFiles,sealName} from '../scripts/arcade-build-seal.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const file=path=>readFileSync(join(root,path),'utf8')
const sample='examples/asters-return'
const game=JSON.parse(file(sample+'/game.json'))
const html=file(sample+'/scene.html')
const pin=JSON.parse(file('aster-sd/deployment.json'))
const plan=JSON.parse(file('aster-sd/plan.json'))
const input={...pin,game,html}
const deployed=JSON.parse(file('aster-sd/build/compilation_artifact.json'))
const codeFor=artifact=>({state_tree_height:artifact.state_tree_height,
  functions:artifact.circuit_definitions.map(fn=>({method_id:fn.method_id,num_inputs:fn.circuit_inputs.length,
    num_outputs:fn.circuit_outputs.length,vm_type:1,code:[...encodeCircuit(fn)]}))})
const latest=pin.deployCp+100

function mockStaging(t,code=()=>codeFor(deployed)){
  const history=[]
  t.mock.method(globalThis,'fetch',async(url,options)=>{
    assert.equal(url,'https://coordinator-stg.psy-protocol.xyz')
    assert.equal(options.redirect,'error')
    const {method,params}=JSON.parse(options.body)
    const reply=result=>Response.json({jsonrpc:'2.0',id:1,result})
    if(method==='psy_get_latest_checkpoint_id')return reply(latest)
    assert.equal(method,'psy_get_contract_code_definition')
    history.push(params)
    return reply(code(...params))
  })
  return history
}

test('the release checks every circuit at deployment and at the confirmed head',async t=>{
  let edit=()=>{}
  const history=mockStaging(t,cp=>{
    const def=codeFor(deployed)
    edit(def,cp)
    return def
  })
  const result=await verifyRelease(input)
  assert.deepEqual(history,[[pin.deployCp,pin.cid],[latest,pin.cid]])
  assert.deepEqual(result.codeSha256,plan.codeSha256)
  assert.equal(result.artifactHash,plan.artifactSha256)
  for(const checkpoint of [pin.deployCp,latest]){
    for(const i of [0,1,2]){
      edit=(def,cp)=>{if(cp===checkpoint)def.functions[i].code[0]^=1}
      await assert.rejects(verifyRelease(input),/does not match/)
    }
  }
  edit=()=>{}
  await assert.rejects(verifyRelease({...input,html:html+' '}),/does not match/)
  await assert.rejects(verifyRelease({...input,deployCp:latest+1}),/does not match the reviewed deployment/)
  await assert.rejects(verifyRelease({...input,cid:777,deployCp:latest+1}),/Unconfirmed/)
  for(const change of [{cid:0},{cid:'1665'},{deployCp:-1},{network:'mainnet'},{fingerprint:'0'.repeat(64)},{fingerprint:null}]){
    await assert.rejects(verifyRelease({...input,...change}),/Staging|fingerprint/)
  }
})

test('a different table and scene compile to a distinct release and the original deployment cannot substitute',async t=>{
  const game2={...game,title:'Cloud Sail',id:'cloud-sail',rules:{...game.rules,target:28}}
  const other={...input,game:game2,html:'<p>Another route</p>',cid:777}
  const {artifact}=await compileDelegated(game2,other.html)
  mockStaging(t,(_cp,cid)=>codeFor(cid===other.cid?artifact:deployed))
  const actual=await verifyRelease(other)
  assert.notEqual(actual.codeSha256.settle_moon_pass,plan.codeSha256.settle_moon_pass)
  await assert.rejects(verifyRelease({...other,cid:pin.cid}),/does not match/)
})

test('CSP pins each normalized inline script without injecting game markup or granting unsafe parent scripts',()=>{
  const page=file('aster.html')
  const one='\n  globalThis.scene=true\n',two='\nconsole.log("test")'
  const scene='<script>'+one.replaceAll('\n','\r\n')+'</script><script type="module">'+two+'</script>'
  const out=hostPage(page,scene)
  const sources=[one,two].map(body=>"'sha256-"+createHash('sha256').update(body).digest('base64')+"'")
  assert.equal(out.match(/script-src [^;]+;/)[0],"script-src 'self' "+sources.join(' ')+';')
  assert.ok(!out.includes('globalThis.scene'))
  assert.match(out,/<meta name="psy-game" content="release">/)
  assert.match(out,/sandbox="allow-scripts"/)
  assert.match(out,/connect-src 'self'/)
  assert.throws(()=>hostPage(page,'<script src="https://example.com/"></script>'),/inline/)
  assert.throws(()=>hostPage(page,'<script>missing close'),/complete/)
  assert.throws(()=>hostPage(page.replace('allow-scripts','allow-same-origin'),html),/Security Policy/)
})

test('standalone package includes only host files, licenses and the public registry, and refuses stale outputs',async t=>{
  const work=mkdtempSync(join(tmpdir(),'arcade-host-'))
  t.after(()=>rmSync(work,{recursive:true,force:true}))
  const build=join(work,'dist'),out=join(work,'host'),deployment=join(work,'deployment.json')
  function save(name,data='fixture'){
    const path=join(build,name)
    mkdirSync(dirname(path),{recursive:true})
    writeFileSync(path,data)
  }
  writeFileSync(deployment,JSON.stringify({...pin,operatorNote:'must stay local',game:{},html:'<script>x</script>'}))
  save('aster.html',file('aster.html'))
  for(const name of ['aster.js','aster.css','assets/ghost.png','assets/psy-wordmark.svg',
    'src/poseidon.LICENSE.txt','ignored.js','assets/ignored.png','scene.html'])save(name)
  for(const font of ['archivo','mono','space']){
    save('assets/'+font+'.woff2')
    save('assets/'+font+'.LICENSE.txt')
  }
  const packageGame=()=>buildHost(join(root,sample),deployment,out,build)
  await assert.rejects(packageGame(),/npm run build/)
  assert.equal(existsSync(out),false)
  save('aster.js','fetch("./arcade-release.json")')
  await assert.rejects(packageGame(),/Run npm run build/)
  for(const n of archiveFiles)save(n,'fixture distribution '+n)
  const artifacts=new Map([...hostFiles,...archiveFiles].map(n=>[n,readFileSync(join(build,n))]))
  save(sealName,buildSeal(collectSdkSources(root),artifacts))
  let mismatch=true
  mockStaging(t,()=>mismatch?{}:codeFor(deployed))
  await assert.rejects(packageGame(),/does not match/)
  assert.equal(existsSync(out),false)
  mismatch=false
  const result=await packageGame()
  assert.equal(result.entry,'aster.html?game=release')
  const registry=readFileSync(join(out,result.registry),'utf8')
  assert.ok(!registry.includes('<')&&!registry.includes('operatorNote'))
  assert.deepEqual(JSON.parse(registry),{cid:pin.cid,deployCp:pin.deployCp,fingerprint:pin.fingerprint,game,html})
  assert.deepEqual(readdirSync(out).sort(),['arcade-release.json','assets','aster.css','aster.html','aster.js','src'])
  assert.equal(existsSync(join(out,'assets/ignored.png')),false)
  await assert.rejects(packageGame(),/new or empty/)
  const link=join(work,'link')
  symlinkSync(deployment,link)
  await assert.rejects(buildHost(join(root,sample),link,join(work,'new'),build),/regular file/)
})

test('known reviewed release rejects valid-looking wrong pins before RPC; compiler and host share exact gate',async t=>{
  const noNetwork=t.mock.method(globalThis,'fetch',async()=>{assert.fail('Unexpected Staging request.')})
  for(const change of [{deployCp:pin.deployCp-1},{fingerprint:'5'.repeat(64)}]){
    await assert.rejects(verifyRelease({...input,...change}),/does not match the reviewed deployment/)
    assert.equal(noNetwork.mock.callCount(),0)
  }
  noNetwork.mock.restore()
  const history=mockStaging(t)
  const result=await verifyRelease(input)
  assert.equal(result.reviewedRelease,'exact')
  assert.deepEqual(history,[[pin.deployCp,pin.cid],[latest,pin.cid]])
  const unlisted=await verifyRelease({...input,cid:777})
  assert.equal(unlisted.reviewedRelease,'unlisted')
})

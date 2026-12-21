import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {compileGame} from '../src/browser-compiler.js'
import {evaluate,validateEntry} from '../src/creator-rules.js'
import {remixGame,canRemix,remixPresets,remixParent,remixOptIn,recommendPreset} from '../src/remix.js'

function source(name){
  const read=file=>readFileSync(new URL('../examples/'+name+'/'+file,import.meta.url),'utf8')
  return {game:JSON.parse(read('game.json')),html:read('scene.html')}
}
async function published(entry,cid,uid=994800){
  const {binding,codeHash}=await compileGame(entry.game,entry.html)
  const score=evaluate(entry.game.rules,entry.game.solution)
  // Offline receipt fixture. The player independently verifies the index and chain.
  const proof={cid,uid,deployCp:10,cp:12,execution:11,binding,codeHash,methodId:397247112,...score}
  if(cid===1582){
    // Tango predates bindings. Its release was authenticated by the curated catalog.
    delete proof.binding
    Object.assign(proof,{deployHash:'1'.repeat(64),txHash:'2'.repeat(64),artifactHash:'3'.repeat(64),
      codeHash:'79e85081fe38c6e76c2f110942a1e25a34a37bc2bcc7cfdeadf67f8c927e5912'})
  }
  return validateEntry({...entry,proof})
}

function paths(r){
  let won=0,lost=0,best=0
  function count(turn,state,score){
    if(turn===r.turns){
      best=Math.max(best,score)
      if(score>=r.target)won++
      else lost++
      return
    }
    for(const [next,points] of r.table[state].slice(1))count(turn+1,next,score+points)
  }
  count(0,r.start,0)
  return {won,lost,best}
}

const roots=[['starweave',1584,[4,7,10]],['duskseed',1583,[6,8,12]],['tango-tow',1582,[5,9,12]]]
for(const [name,cid,turns] of roots){
  test(name+' presets give distinct, solvable releases without modifying the original',async()=>{
    const original=await published(source(name),cid)
    const snapshot=structuredClone(original)
    assert.ok(canRemix(original))
    const bindings=new Set()
    for(const [index,{id,prompt}] of remixPresets.entries()){
      const child=remixGame(original,{preset:id})
      assert.deepEqual(child,remixGame(original,{prompt}))
      const {game,html}=child
      assert.deepEqual(Object.keys(child).sort(),['game','html'])
      validateEntry({...JSON.parse(JSON.stringify(child)),proof:null},true)
      assert.notEqual(game.id,name)
      assert.notDeepEqual(game.solution,original.game.solution)
      assert.notDeepEqual(game.rules.table,original.game.rules.table)
      assert.equal(game.rules.turns,turns[index])
      assert.ok(html.startsWith(remixOptIn))
      assert.deepEqual(remixParent(html),{
        cid,uid:994800,digest:original.proof.binding??original.proof.codeHash,preset:id
      })
      const {won,lost,best}=paths(game.rules)
      assert.ok(won&&lost)
      assert.equal(won+lost,game.rules.actions**game.rules.turns)
      const result=evaluate(game.rules,game.solution)
      assert.equal(result.points,best)
      assert.equal(result.win,true)
      const compiled=await compileGame(game,html)
      assert.notEqual(compiled.codeHash,original.proof.codeHash)
      bindings.add(compiled.binding)
      if(name==='starweave'&&id==='sprint'){
        assert.deepEqual(game.solution,[2,1,1,2])
        assert.equal(compiled.binding,'c2031c6f843503f5097239c55e85f05363560c1004a9355e50a33763822f9c77')
      }
    }
    assert.equal(bindings.size,remixPresets.length)
    assert.deepEqual(original,snapshot)
  })
}

test('Only pinned templates and explicitly opted-in bound releases may be remixed',async()=>{
  const original=await published(source('starweave'),1584)
  for(const patch of [{cid:8},{uid:3},{binding:'a'.repeat(64)}]){
    const altered={...original,proof:{...original.proof,...patch}}
    assert.equal(canRemix(altered),false)
    assert.throws(()=>remixGame(altered))
  }
  const thirdParty=source('starweave')
  thirdParty.game.id='tiny-puzzle'
  thirdParty.game.buttons=['Light','Collect']
  thirdParty.html='<p>Count the lights</p>'
  for(const marker of ['', ' '+remixOptIn, '<p>'+remixOptIn+'</p>']){
    const optedOut=await published({...thirdParty,html:marker+thirdParty.html},100,99)
    assert.equal(canRemix(optedOut),false)
  }
  const allowed=await published({...thirdParty,html:remixOptIn+thirdParty.html},100,99)
  assert.equal(canRemix(allowed),true)
  assert.equal(canRemix({...allowed,proof:null}),false)
  for(const {id} of remixPresets){
    const {game,html}=remixGame(allowed,{preset:id})
    assert.equal(remixParent(html).uid,99)
    assert.ok(html.endsWith(thirdParty.html))
    assert.notDeepEqual(game.rules,thirdParty.game.rules)
    assert.deepEqual(game.buttons,thirdParty.game.buttons)
    const {won,lost}=paths(game.rules)
    assert.ok(won&&lost)
  }
})

test('A published remix references its immediate parent and never stacks scene transforms',async()=>{
  for(const [name,cid] of roots){
    const parent=await published(source(name),cid)
    const first=await published(remixGame(parent,{preset:'sprint'}),2200,7)
    const second=remixGame(first,{preset:'marathon'})
    assert.deepEqual(remixParent(second.html),{cid:2200,uid:7,digest:first.proof.binding,preset:'marathon'})
    assert.equal(second.html.split('data-psy-palette').length,2)
    assert.equal(second.html.split('<!--psy-remix:v1').length,2)
    assert.equal(second.html.split(remixOptIn).length,2)
    assert.deepEqual(second.game.rules,remixGame(parent,{preset:'marathon'}).game.rules)
    assert.equal(evaluate(second.game.rules,second.game.solution).win,true)
  }
})

test('Reapplying the same style to a published child changes the gameplay again',async()=>{
  for(const [name,cid] of roots){
    const parent=await published(source(name),cid)
    for(const {id:preset} of remixPresets){
      const first=await published(remixGame(parent,{preset}),2400,8)
      const {game,html}=remixGame(first,{preset})
      assert.notDeepEqual(game.rules,first.game.rules)
      assert.deepEqual(remixParent(html),{cid:2400,uid:8,digest:first.proof.binding,preset})
      const {won,lost}=paths(game.rules)
      assert.ok(won&&lost)
      assert.equal(evaluate(game.rules,game.solution).win,true)
    }
  }
})

test('Untrusted attribution, prompts and titles cannot insert script into the scene',async()=>{
  const original=await published(source('starweave'),1584)
  const html=remixGame(original).html
  for(const invalid of [null,42,{},' '+html,html.replace('1584','0'),html.replace('1584','4294967296'),
    html.replace('994800','2097152'),html.replace('994800','0005'),html.replace('sprint','constructor'),
    html.replace(original.proof.binding,'not-a-digest'),html.replace('v1','v2')]){
    assert.equal(remixParent(invalid),null)
  }
  for(const title of ['','A','x'.repeat(29),'--><div>go','ab\ncd','Switch\u202e']){
    assert.throws(()=>remixGame(original,{title}))
  }
  const named=remixGame(original,{title:'  Solar "Sky"  ',prompt:'sprint <!--user--> <script>gift()</script>'})
  assert.equal(named.game.title,'Solar "Sky"')
  assert.equal(named.html,html)
  assert.throws(()=>remixGame(original,{preset:'constructor'}))
  assert.equal(recommendPreset('more moves please'),'marathon')
  assert.equal(recommendPreset('make it harder'),'precision')
  assert.equal(recommendPreset('build a shorter game'),'sprint')
  assert.equal(recommendPreset('build an entirely new map'),null)
})

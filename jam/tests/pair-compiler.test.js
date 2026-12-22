import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import test from 'node:test'
import {encodeCircuit} from '../src/arcade-cbor.js'
import {bindingHash} from '../src/browser-compiler.js'
import {compilePair} from '../src/pair-compiler.js'

const game={
  id:'twin-lanterns',title:'Twin Lanterns',pitch:'Charge a lantern and light the second flame.',
  genre:'Puzzle',crew:'Ghost',buttons:['Charge','Light'],
  rules:{turns:2,actions:2,start:0,target:3,table:[[[0,0],[1,3],[0,1]],[[0,0],[0,2],[0,3]]]},
  solution:[1,2]
}
const html='<main>Twin Lanterns</main>'
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')

// Pinned from the independent mcp-16 compiler, including all CBOR method bytes.
test('pair compiler matches native ABI, artifact, binding and every method',async()=>{
  const r=await compilePair(game,html)
  assert.equal(r.binding,await bindingHash(game,html))
  assert.equal(r.metadataHash,r.binding)
  assert.equal(r.binding,'cc97f066fe535a07bd26f6753d36e2c16b67e6324cc9445c1424ba8f67577a1a')
  assert.equal(r.artifactHash,'fc306e38f83a1b50d4415a112612264e092c10189b1d229ed2dc45d6ee4e49a9')
  assert.equal(r.codeHash,'980e2fc37cd7c40515608eaa42d0df13bde3806e3ee82990527958a5e3681620')
  assert.equal(r.artifactHash,digest(JSON.stringify(r.artifact)))
  assert.deepEqual(r.methods,[
    {name:'authorize_moon',id:2744182197,inputs:1,hash:'e1f96e8e6333268720a9693c8b61db8afc437959a6ab54f0d03913cb7e733bef'},
    {name:'revoke_moon',id:2984929841,inputs:1,hash:'61763030649de1cbc364dc37cdab8d8ff4f38c1838b8cb18adc027ac6420872b'},
    {name:'settle_game',id:1123957345,inputs:3,hash:'5e416edaf47c076948265f67075ab4b6505b7620dab43066d7301e22e62d3a30'}
  ])
  assert.deepEqual(r.artifact.circuit_definitions.map(c=>digest(encodeCircuit(c))),r.methods.map(m=>m.hash))
})

test('a scene or rule edit changes the settlement, with independent compilation snapshots',async()=>{
  const data=structuredClone(game)
  const building=compilePair(data,html)
  data.rules.table[0][1][1]++
  const r=await building
  for(const edited of [await compilePair(data,html),await compilePair(game,html+' ')]){
    assert.notEqual(edited.binding,r.binding)
    assert.notEqual(edited.artifactHash,r.artifactHash)
    assert.notEqual(edited.codeHash,r.codeHash)
    assert.deepEqual(edited.methods.slice(0,2),r.methods.slice(0,2))
    assert.notEqual(edited.methods[2].hash,r.methods[2].hash)
  }
  r.artifact.circuit_definitions[0].name='changed'
  const fresh=await compilePair(game,html)
  assert.equal(fresh.artifactHash,r.artifactHash)
  assert.equal(fresh.artifact.circuit_definitions[0].name,'authorize_moon')
})

test('maximum table and fully reachable 15-turn path compile in the browser',async()=>{
  const table=Array.from({length:32},(_,i)=>[[0,0],...[0,1,2].map(j=>[(3*i+j)%32,999])])
  const entry={...game,rules:{turns:15,actions:3,start:31,target:14985,table},
    solution:Array(15).fill(3),buttons:['A','B','C']}
  const r=await compilePair(entry,html)
  assert.equal(r.artifact.state_tree_height,4)
  assert.equal(r.methods.length,3)
  assert.equal(r.artifact.circuit_definitions[2].assertions.filter(a=>a.message==='invalid action').length,30)
})

test('rejects out-of-range rules, timeout solutions, unbounded or malformed scenes',async()=>{
  const rules=game.rules
  for(const patch of [{actions:4},{turns:16},{start:2},{table:[]},{table:Array(33).fill(rules.table[0])},
    {target:0},{table:[[[0,1],[0,1],[0,1]]]},{table:[[[0,0],[0,1000],[0,1]]]}]){
    await assert.rejects(compilePair({...game,rules:{...rules,...patch}},html))
  }
  await assert.rejects(compilePair({...game,solution:[1,0]},html))
  for(const scene of ['  ','x'.repeat(49153),'\udfff'])await assert.rejects(compilePair(game,scene))
})

// Read-only release audit. No account permission or wallet transaction.
import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {strict as assert} from 'node:assert'
import {encodeCircuit} from '../src/arcade-cbor.js'
import {readFlight,verifyFlightCode} from '../src/flight-chain.js'
import {FLIGHT_ID,NFT_ID,methodHashes,manifestWords} from '../src/flight-config.js'

const file=path=>readFile(new URL('../flight-contract/'+path,import.meta.url))
const sha=bytes=>createHash('sha256').update(bytes).digest('hex')
const collection=await file('collection.json')
assert.deepEqual(sha(collection).match(/.{8}/g).map(n=>parseInt(n,16)),manifestWords)
for(const pet of JSON.parse(collection).companions){
  assert.ok(['../assets/psychonaut.png','../assets/ghost.png','../assets/66.png'].includes(pet.image))
  assert.equal(sha(await file(pet.image)),pet.sha256)
}
async function release(folder,cid,i){
  const artifact=await file(folder+'/build/compilation_artifact.json')
  const {state_tree_height,circuit_definitions}=JSON.parse(artifact)
  assert.equal(state_tree_height,i?22:4)
  assert.equal(circuit_definitions.length,i?2:1)
  for(const j of i?[1,2]:[0]){
    const record=circuit_definitions.find(c=>c.name===['sync_pilot','claim_pilot','authorize_pilot'][j])
    assert.equal(sha(encodeCircuit(record)),methodHashes[j])
  }
  const pub=JSON.parse(await file(folder+'/deployment.json'))
  assert.equal(pub.network,'Psy Staging')
  assert.equal(pub.cid,cid)
  assert.equal(sha(artifact),pub.artifact)
  assert.match(pub.tx,/^[a-f0-9]{64}$/)
  const response=await fetch('https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/'+pub.tx,{
    signal:AbortSignal.timeout(18000),redirect:'error',credentials:'omit'
  })
  assert.ok(response.ok)
  const {success,data}=await response.json()
  assert.ok(success)
  assert.equal(data.tx_type,'DeployContract')
  assert.equal(data.status,'included')
  assert.equal(data.content_hash,pub.tx)
  assert.equal(data.owner_user_id,pub.deployer)
  assert.equal(data.included_checkpoint_id,pub.checkpoint)
  assert.equal(data.result.contract_id,pub.cid)
  return pub
}
const passport=await release('.',FLIGHT_ID,0)
const companion=await release('../pilot-companion',NFT_ID,1)
await verifyFlightCode(Math.max(passport.checkpoint,companion?.checkpoint??0))
const state=await readFlight(Number(process.argv[2]??passport.deployer))
assert.ok(state.days.available,'Staging UTC evidence unavailable. Try again later.')
console.log(JSON.stringify({passport,companion,state},null,2))

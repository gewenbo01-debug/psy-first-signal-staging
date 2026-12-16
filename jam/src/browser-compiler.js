// Offline compiler for Psy Arcade V2. Its output is the native Psy 0.1.2
// compilation_artifact.json, with the same compact JSON and field order.
import {releaseCircuit} from './arcade-circuit.js'
import {encodeCircuit} from './arcade-cbor.js'
import {validateEntry} from './creator-rules.js'

const utf8=new TextEncoder()
const slots=['round','moves','final_state','points','best','wins','last_checkpoint','last_win']

async function sha256(bytes){
  const hash=await crypto.subtle.digest('SHA-256',bytes)
  return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')
}

// Only the release preimage uses sorted keys. Preserve every byte of the
// scene, including whitespace. The proof is generated after compilation.
function canonical(value){
  if(Array.isArray(value))return '['+value.map(canonical).join(',')+']'
  if(value!==null&&typeof value==='object')
    return '{'+Object.keys(value).sort().map(k=>JSON.stringify(k)+':'+canonical(value[k])).join(',')+'}'
  if(typeof value==='string'&&/[\ud800-\udfff]/u.test(value))throw Error('Invalid Unicode in release.')
  return JSON.stringify(value)
}

export function bindingHash(game,html){
  return sha256(utf8.encode('Psy Arcade release v2\0'+canonical({game,html})))
}

export function abiFor({name,method_id}){
  const felt=()=>({kind:'primitive',name:'Felt'})
  const state=slots.map((name,offset)=>({name,type:felt(),offset,felt_size:1}))
  const fields=slots.map((name,start_slot)=>({
    field_id:start_slot+1,name,type:felt(),start_slot,payload_offset:0,slot_count:1
  }))
  const type_proof_plan={
    protocol_version:1,
    nodes:[{node_id:0,type_key:'primitive:Felt',circuit_kind:'primitive',dependencies:[],
      cache_key_material:'state-layout:v1:Primitive:primitive:Felt'}],
    field_nodes:slots.map(()=>0)
  }
  const state_layout={
    layout_version:1,encoding_version:1,field_count:slots.length,slot_count:slots.length,fields,type_proof_plan
  }
  const inputs=['expected_round','moves'].map(name=>({name,type:felt(),felt_size:1}))
  const methods=[{name,method_id,state_mutability:'external',inputs,outputs:[],input_felt_count:2,output_felt_count:0}]
  const contract={name:'ArcadeGame',state_tree_height:3,state,state_layout,methods}
  return {schema_version:'2.0.0',contract,types:[]}
}

export async function compileGame(game,html){
  // Snapshot before awaiting Web Crypto so edits cannot mix two releases.
  const snapshot=structuredClone(game)
  validateEntry({game:snapshot,html,proof:null},true)
  if(!html.trim())throw Error('Missing game scene.')
  const binding=await bindingHash(snapshot,html)
  const circuit=releaseCircuit(snapshot.rules,binding)
  const artifact={state_tree_height:3,circuit_definitions:[circuit],abi:abiFor(circuit)}
  const [artifactHash,codeHash]=await Promise.all([
    sha256(utf8.encode(JSON.stringify(artifact))),sha256(encodeCircuit(circuit))
  ])
  return {artifact,artifactHash,codeHash,binding}
}

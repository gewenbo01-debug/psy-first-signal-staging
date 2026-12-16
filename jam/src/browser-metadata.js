import {abiFor} from './browser-compiler.js'
import {validateEntry} from './creator-rules.js'

const endpoint='https://services-stg.psy-protocol.xyz/api/v1/contract/abi/pending'
const method={name:'settle_game',method_id:397247112}
const abi=abiFor(method)
const hex=value=>typeof value==='string'&&/^[0-9a-f]{64}$/.test(value)

// The compiler already computed the three release digests before wallet approval.
// Send only that public release and the fixed ABI, never the wallet response or proof.
function payload(tx,artifact,release){
  const circuits=artifact?.circuit_definitions
  if(!hex(tx)||artifact?.state_tree_height!==3||!Array.isArray(circuits)||circuits.length!==1||
     circuits[0]?.name!==method.name||circuits[0].method_id!==method.method_id||
     JSON.stringify(artifact.abi)!==JSON.stringify(abi))
    throw Error('Unexpected Arcade deployment or ABI.')
  const entry=structuredClone(release)
  if(!entry||Object.keys(entry).sort().join(',')!=='artifactHash,binding,codeHash,game,html'||
     ![entry.artifactHash,entry.binding,entry.codeHash].every(hex))
    throw Error('Invalid public release metadata.')
  const {game,html}=entry
  validateEntry({game,html,proof:null},true)
  if(!html.trim())throw Error('Missing game scene.')
  return JSON.stringify({content_hash:tx,abi,metadata:{psy_arcade_v2:entry}})
}

async function confirmation(response){
  if(!response.ok||response.redirected)throw Error()
  const reader=response.body.getReader()
  const decoder=new TextDecoder('utf-8',{fatal:true})
  let remaining=65536,text=''
  for(;;){
    const {done,value}=await reader.read()
    if(done)break
    remaining-=value.byteLength
    if(remaining<0){await reader.cancel();throw Error()}
    text+=decoder.decode(value,{stream:true})
  }
  return JSON.parse(text+decoder.decode())
}

// Start the request in the same turn that receives the deploy content hash.
// Services consumes pending metadata once, when indexing. Even a stored reply
// needs a separate indexed-contract check before claiming public discovery.
export async function registerMetadata(tx,artifact,entry){
  const body=payload(tx,artifact,entry)
  try{
    const reply=await confirmation(await fetch(endpoint,{
      method:'POST',headers:{'Content-Type':'application/json'},body,
      credentials:'omit',redirect:'error',mode:'cors',referrerPolicy:'no-referrer',
      priority:'high',keepalive:new TextEncoder().encode(body).length<=65536,
      signal:AbortSignal.timeout(15000)
    }))
    if(reply?.success===true&&reply.data?.status==='stored'&&reply.data.content_hash===tx)return tx
  }catch{
    // Network errors can arrive after storage. Never retry the wallet action.
  }
  throw Error('Staging did not confirm the public metadata. Check the existing deployment.')
}

// Psy Arcade V3. Generate only bounded replay logic. The owner methods and
// storage ABI come from the fixed mcp-16 template. No scene code is evaluated.
import {bindingHash} from './browser-compiler.js'
import {validateEntry} from './creator-rules.js'
import {encodeCircuit} from './arcade-cbor.js'
import {pairTemplate} from './pair-template.js'

const utf8=new TextEncoder()
async function sha256(bytes){
  const hash=await crypto.subtle.digest('SHA-256',bytes)
  return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')
}

// Number only states reachable at this turn, sorted by the original table ID.
// Four columns keep rejected actions in bounds while the VM evaluates assertions.
function tables({start,turns,table}){
  let current=[start]
  return Array.from({length:turns},()=>{
    const rows=current.map(i=>table[i].slice(1))
    const next=[...new Set(rows.flat().map(edge=>edge[0]))].sort((a,b)=>a-b)
    const targets=Array(4*rows.length).fill(0),gains=targets.slice()
    rows.forEach((row,i)=>row.forEach(([dest,points],j)=>{
      targets[4*i+j+1]=next.indexOf(dest)
      gains[4*i+j+1]=points
    }))
    current=next
    return {targets,gains}
  })
}

// mcp-16 interns operations as each root is resolved. Type-specific reference
// indices occupy the low 32 bits. Raw numbers are immediate VM arguments.
const node=(data_type,op_type,...args)=>({data_type,op_type,args})
const felt=(op,...args)=>node(0,op,...args)
const bool=(op,...args)=>node(1,op,...args)
const lit=n=>felt(1,n)
const add=(a,b)=>felt(4,a,b)
const mul=(a,b)=>felt(6,a,b)
const at=(xs,i)=>felt(20,xs,lit(i))
const eq=(a,b)=>bool(13,a,b)
const and=(a,b)=>bool(9,a,b)
const le=(a,b)=>bool(14,a,b)
const gt=(a,b)=>bool(16,a,b)
const lt=(a,b)=>bool(17,a,b)
const four=f=>[0,1,2,3].map(f)

function settlement(rules,binding,delegated){
  const definitions=[],refs=new Map(),counts=Array(7).fill(0)
  const assertions=[],state_commands=[],state_command_resolution_indices=[]
  function ref(v){
    if(typeof v==='number')return v
    if(v.id!==undefined)return v.id
    const {data_type,op_type,args}=v
    const inputs=args.map(ref),key=[data_type,op_type,...inputs].join(',')
    if(!refs.has(key)){
      const index=counts[data_type]++
      definitions.push({data_type,index,op_type,inputs})
      refs.set(key,data_type*2**32+index)
    }
    return v.id=refs.get(key)
  }
  const zero=lit(0),one=lit(1),yes=bool(2,1)
  const actor=felt(46,0),cid=felt(47,0),cp=felt(48,0)
  const owner=delegated?felt(0,0):actor
  const offset=delegated?1:0
  const nonce=felt(0,offset),first=felt(0,offset+1),second=felt(0,offset+2)
  const circuit_inputs=(delegated?[owner,nonce,first,second]:[nonce,first,second]).map(ref)
  const command=entry=>{
    state_commands.push(entry)
    state_command_resolution_indices.push(definitions.length)
  }
  const get=slot=>{
    const n=state_commands.length
    command({type:'GetSelfUserCurrentContractStateSlotRange',sub_slot_index:ref(lit(slot)),length:4})
    return four(i=>at(node(5,55,n),i))
  }
  const readOwnerGrant=()=>{
    if(!delegated)return get(0)
    // The third command reads the owner's grant, never the delegate's.
    // mcp-16 resolves contract height from word 9 of the first command.
    const n=state_commands.length,height=ref(at(node(5,55,0),9))
    command({type:'GetOtherUserContractStateSlotRange',user_id:ref(owner),contract_id:ref(cid),
      sub_slot_index:ref(zero),length:4,contract_state_tree_height:height})
    return four(i=>at(node(5,55,n),i))
  }
  const set=(slot,values)=>command({type:'SetContractStateSlotRange',condition:ref(yes),
    sub_slot_index:ref(lit(slot)),value:values.map(ref)})
  const require=(test,message)=>assertions.push({left:ref(test),right:ref(yes),message})
  const inBounds=()=>require(one,'Index out of bounds')
  const hash=inputs=>{
    const h=node(3,78,...inputs)
    return four(i=>at(h,i))
  }

  // Each dynamic array read becomes the same nested selects as mcp-16.
  // All input words are checked even if one replay already reaches the target.
  const stages=tables(rules)
  function lookup(row,index){
    // mcp-16 folds select(condition, 0, 0) before interning its inputs.
    let out=zero
    const start=row.findIndex(Boolean)
    if(start===-1)return zero
    for(let i=start;i<row.length;i++)out=felt(23,eq(lit(i),index),lit(row[i]),out)
    return out
  }
  function score(moves){
    const n=2*rules.turns,fits=lt(moves,lit(2**n))
    const bits=node(6,18,n,mul(moves,felt(72,fits)),lit(n))
    const steps=[]
    let state=zero,points=zero
    for(const [i,{targets,gains}] of stages.entries()){
      const action=add(at(bits,2*i),mul(lit(2),at(bits,2*i+1)))
      const index=add(state===zero?zero:mul(state,lit(4)),action)
      steps.push({action,index,length:gains.length})
      points=add(points,lookup(gains,index))
      // Resolve each turn before the next to bound recursion on 32-state games.
      ref(points)
      state=lookup(targets,index)
    }
    return {points,check(){
      require(fits,'extra turn data')
      for(const {action,index,length} of steps){
        require(and(gt(action,zero),le(action,lit(rules.actions))),'invalid action')
        const bounded=lt(index,lit(length))
        require(bounded,'felt index out of bounds')
        require(bounded,'felt index out of bounds')
      }
      require(bool(15,points,lit(rules.target)),'winning replay required')
    }}
  }

  command({type:'GetContractLeaf',contract_id:ref(cid)})
  const [existing]=get(4),[issued,holder,deadline,start]=readOwnerGrant()
  // The native compiler resolves the first write's fixed fields before points.
  ref(yes);ref(owner);ref(cp)
  const left=score(first),right=score(second)
  set(4,[owner,nonce,cp,add(left.points,right.points)])
  set(8,[first,second,left.points,right.points])
  const token=hash([cid,one,zero,zero,owner,zero,zero,zero])
  const metadata=hash(binding.match(/.{8}/g).map(hex=>lit(Number.parseInt(hex,16))))
  set(12,token)
  set(16,metadata)

  require(eq(felt(79,0),lit(2**32)),'direct wallet call required')
  const validAccount=id=>and(gt(id,zero),lt(id,lit(2**21)))
  require(validAccount(actor),'registered account required')
  if(delegated)require(and(validAccount(owner),bool(8,eq(owner,actor))),'distinct owner required')
  inBounds()
  require(eq(existing,zero),'already minted')
  inBounds()
  if(delegated)require(eq(holder,actor),'unauthorized delegate')
  require(and(eq(issued,nonce),gt(nonce,zero)),'stale nonce')
  if(!delegated)require(eq(holder,owner),'wrong owner')
  require(gt(deadline,zero),'revoked')
  require(and(le(start,cp),le(cp,deadline)),'outside grant window')
  left.check()
  right.check()
  four(inBounds)
  const events=[{condition:ref(yes),checkpoint_id:ref(cp),user_id:ref(actor),contract_id:ref(cid),
    data:[lit(3),owner,actor,nonce,...token,...metadata].map(ref)}]
  const name=delegated?'settle_moon_pass':'settle_game'
  const method_id=delegated?3969826962:1123957345
  return {name,method_id,circuit_inputs,circuit_outputs:[],
    state_commands,state_command_resolution_indices,assertions,definitions,events}
}

// Reconstruct the exact little-endian mcp-16 contract_code.bin envelope,
// including the terminal zero flag. All VM methods here have no return data.
export function binary(circuits,codes){
  const bytes=new Uint8Array(11+codes.reduce((sum,b)=>sum+24+b.length,0))
  const view=new DataView(bytes.buffer)
  view.setUint16(0,4,true)
  view.setUint32(2,codes.length,true)
  let p=10
  circuits.forEach(({method_id,circuit_inputs},i)=>{
    const code=codes[i]
    view.setUint32(p,method_id,true)
    view.setUint32(p+4,circuit_inputs.length,true)
    view.setUint32(p+12,1,true)
    view.setUint32(p+16,code.length,true)
    bytes.set(code,p+24)
    p+=24+code.length
  })
  return bytes
}

export async function compilePair(game,html){
  const snapshot=structuredClone(game)
  validateEntry({game:snapshot,html,proof:null},true)
  if(!html.trim())throw Error('Missing game scene.')
  const binding=await bindingHash(snapshot,html)
  return finishPair(pairTemplate(),snapshot.rules,binding,binding,false)
}

// A separate template keeps the SD Key ABI out of the original V3 release.
// Only pass SDK-owned templates here. Neither compiler imports game scripts.
export async function finishPair(artifact,rules,binding,metadataHash,delegated){
  const circuits=artifact.circuit_definitions
  circuits.push(settlement(rules,metadataHash,delegated))
  const codes=circuits.map(encodeCircuit)
  const [artifactHash,codeHash,...hashes]=await Promise.all([
    sha256(utf8.encode(JSON.stringify(artifact))),sha256(binary(circuits,codes)),...codes.map(sha256)
  ])
  const methods=circuits.map(({name,method_id,circuit_inputs},i)=>({
    name,id:method_id,inputs:circuit_inputs.length,hash:hashes[i]
  }))
  return {artifact,artifactHash,binding,codeHash,methods,metadataHash}
}

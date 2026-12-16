// Browser equivalent of the single V2 template in scripts/rules_contract.py.
// Only bounded game data and a digest enter this compiler. The order of every
// field below matters because the deployed CBOR uses Rust struct field order.
import {encodeCircuit} from './arcade-cbor.js'

function check(ok){if(!ok)throw Error('Invalid Psy Arcade release parameters.')}
const uint=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max

function packedRows(rules){
  check(rules&&typeof rules==='object'&&!Array.isArray(rules)&&Object.keys(rules).length===5&&
    ['turns','actions','start','target','table'].every(name=>Object.hasOwn(rules,name)))
  const {turns,actions,start,target,table}=rules
  check(uint(turns,15)&&turns>0&&(actions===2||actions===3)&&uint(target,999*turns)&&target>0)
  check(Array.isArray(table)&&table.length<=32&&uint(start,table.length-1))
  const targets=[],gains=[]
  for(const row of table){
    check(Array.isArray(row)&&row.length===actions+1)
    let destinations=0,rewards=0
    for(const [i,edge] of row.entries()){
      check(Array.isArray(edge)&&edge.length===2&&uint(edge[0],table.length-1)&&uint(edge[1],i?999:0))
      destinations+=edge[0]*256**i
      if(i)rewards+=edge[1]*1024**(i-1)
    }
    targets.push(destinations)
    gains.push(rewards)
  }
  return {targets,gains}
}

// The native compiler resolves each expression when a command, assertion or
// event first uses it. Intern by operation and ordered inputs across all roots.
function emitter(){
  const definitions=[],refs=new Map(),counts=[0,0,0]
  function ref(node){
    if(typeof node==='number')return node
    if(node.id!==undefined)return node.id
    const {data_type,op_type,args}=node
    const inputs=[]
    for(const arg of args)inputs.push(ref(arg))
    const key=[data_type,op_type,...inputs].join(',')
    if(!refs.has(key)){
      const index=counts[data_type]++
      definitions.push({data_type,index,op_type,inputs})
      refs.set(key,data_type*2**32+index)
    }
    node.id=refs.get(key)
    return node.id
  }
  return {definitions,ref}
}

// Psy VM field, boolean and unsigned word references have independent indices.
const felt=(op_type,...args)=>({data_type:0,op_type,args})
const bool=(op_type,...args)=>({data_type:1,op_type,args})
const word=(op_type,...args)=>({data_type:2,op_type,args})
const literal=n=>felt(1,n)
const add=(a,b)=>felt(4,a,b)
const mul=(a,b)=>felt(6,a,b)
const equal=(a,b)=>bool(13,a,b)
const extract=(a,shift,mask)=>word(32,word(42,a,shift),literal(mask))

export function releaseCircuit(rules,binding){
  check(typeof binding==='string'&&/^[0-9a-f]{64}$/.test(binding))
  const {targets,gains}=packedRows(rules)
  const {definitions,ref}=emitter()
  const state_commands=[],state_command_resolution_indices=[],assertions=[],events=[]
  const yes=bool(2,1),zero=literal(0),one=literal(1)
  const expected=felt(0,0),moves=felt(0,1)
  const circuit_inputs=[ref(expected),ref(moves)]
  function command(record){
    state_commands.push(record)
    state_command_resolution_indices.push(definitions.length)
  }
  function get(slot){
    const index=state_commands.length
    command({type:'GetSelfUserCurrentContractStateSlotSingle',sub_slot_index:ref(literal(slot))})
    return felt(20,felt(54,index),zero)
  }
  function set(slot,node,condition=yes){
    command({type:'SetContractStateSlotSingle',condition:ref(condition),sub_slot_index:ref(literal(slot)),value:ref(node)})
  }
  function require(test,message){
    assertions.push({left:ref(test),right:ref(yes),message})
  }

  // The initial state is constant-folded. Later rows use a one-hot selector.
  // A literal zero row contributes no operations, even for sparse tables.
  function select(rows,state){
    if(state===null)return literal(rows[rules.start])
    let result=zero
    for(const [i,value] of rows.entries()){
      if(value)result=add(result,mul(equal(state,literal(i)),literal(value)))
    }
    return result
  }
  const fits=bool(17,moves,literal(4**rules.turns))
  let path=mul(moves,fits),state=null,points=zero
  const steps=[]
  for(let i=0;i<rules.turns;i++){
    const action=word(32,path,literal(3))
    steps.push(action)
    const played=bool(8,equal(action,zero))
    const offset=mul(felt(5,action,played),literal(10))
    const rewards=select(gains,state)
    state=extract(select(targets,state),mul(action,literal(8)),255)
    points=add(points,mul(played,extract(rewards,offset,1023)))
    path=word(42,path,literal(2))
  }

  const round=add(expected,one),win=bool(15,points,literal(rules.target))
  const checkpoint=felt(48,0),user=felt(46,0),contract=felt(47,0)
  const oldRound=get(0),oldWins=get(5)
  set(0,round)
  set(1,moves)
  set(2,state)
  set(3,points)
  set(4,points,bool(16,points,get(4)))
  set(5,add(get(5),win))
  set(6,checkpoint)
  set(7,win)
  const best=get(4)

  const max=literal(0xffffffff)
  require(equal(felt(79,0),literal(2**32)),'direct wallet call required')
  require(bool(9,bool(16,user,zero),bool(17,user,literal(2**24))),'registered pilot required')
  require(equal(oldRound,expected),'stale round')
  require(bool(17,expected,max),'round limit reached')
  require(bool(14,oldWins,expected),'invalid win count')
  require(bool(14,checkpoint,max),'checkpoint overflow')
  require(fits,'extra turn data')
  for(const action of steps)require(bool(14,action,literal(rules.actions)),'invalid action')

  function event(data){
    events.push({condition:ref(yes),checkpoint_id:ref(checkpoint),user_id:ref(user),contract_id:ref(contract),data:data.map(ref)})
  }
  event([one,user,round,moves,state,points,best,win])
  event(binding.match(/.{8}/g).map(hex=>literal(Number.parseInt(hex,16))))
  return {name:'settle_game',method_id:397247112,circuit_inputs,circuit_outputs:[],
    state_commands,state_command_resolution_indices,assertions,definitions,events}
}

export function releaseCode(rules,binding){
  return encodeCircuit(releaseCircuit(rules,binding))
}

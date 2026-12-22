import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {encodeCircuit} from '../src/arcade-cbor.js'
import {FLIGHT_ID, NFT_ID} from '../src/flight-config.js'
import {progress} from '../src/flight.js'
import {weekStart,seasonAchievements,loadWeekly} from '../src/weekly.js'

// Canned JSON-RPC results only. A fake service can offer any index hints,
// while the pinned bytecode and historical account leaves stay independent.
const monday=Date.parse('2026-12-21T00:00:00Z')/1000
const cp=50000
const record=(uid,round,mask,trials,lastCp,included=lastCp+11)=>({
  uid,round,mask,trialCount:trials,lastCp,included,crew:1,season:1,cp,cid:FLIGHT_ID,...progress(mask,trials)
})
const prior=record(41,1,7,1,9999) // Executed Sunday. Included after midnight.
const fresh=record(41,2,7,2,18000)
const newest=record(41,3,7,3,27000)
const champion=record(9,1,7,1,10000)
const tied=record(5,1,3,0,20340)
const empty=Array(12).fill(0)
const words=s=>s?[s.round,s.mask,s.crew,s.trialCount,s.xp,s.level,s.lastCp,
  s.trialCount?s.lastCp:0,s.lastCp,0,0,0]:empty
const define=dir=>{
  const artifact=JSON.parse(readFileSync(new URL('../'+dir+'/build/compilation_artifact.json',import.meta.url)))
  return {state_tree_height:artifact.state_tree_height,functions:artifact.circuit_definitions.map(c=>({
    method_id:c.method_id,num_inputs:c.circuit_inputs.length,
    num_outputs:0,vm_type:1,code:[...encodeCircuit(c)]}))}
}
const contracts=new Map([[FLIGHT_ID,define('flight-contract')],[NFT_ID,define('pilot-companion')]])
const event=s=>({contract_id:FLIGHT_ID,method_id:2294536652,user_id:s.uid,checkpoint_id:s.included,
  created_at:'2001-01-01T00:00:00Z',
  data:[1,s.uid,s.round,s.mask,s.xp,s.crew,s.lastCp,1].map(n=>'0x'+n.toString(16))})
const transaction=s=>({owner_user_id:s.uid,result:{user_id:s.uid},included_checkpoint_id:s.included,
  content_hash:'a'.repeat(64),tx_type:'UserEndcap',status:'included',kind:'execute_contract'})
function mock(t,rows=[prior,champion,fresh,tied,newest]){
  const context={events:rows.map(event),txs:rows.map(transaction),time:c=>monday+c-10000,
    snapshot:(uid,cp)=>words(rows.filter(s=>s.uid===uid&&s.included<=cp).at(-1)),calls:[]}
  t.mock.method(globalThis,'fetch',async(url,options)=>{
    const {pathname,searchParams,origin}=new URL(url)
    context.calls.push(url)
    if(origin==='https://services-stg.psy-protocol.xyz'){
      if(pathname==='/api/v1/events'){
        assert.equal(searchParams.get('contract_ids'),String(FLIGHT_ID))
        assert.equal(searchParams.get('to_checkpoint'),String(cp))
        const offset=Number(searchParams.get('offset')),limit=Number(searchParams.get('limit'))
        return Response.json({success:true,data:{events:context.events.slice(offset,offset+limit),total:context.events.length}})
      }
      if(pathname==='/api/v1/transactions')return Response.json({success:true,data:{items:context.txs}})
      assert.fail('Unexpected endpoint '+pathname)
    }
    const {method,id,params}=JSON.parse(options.body)
    let result
    switch(method){
      case 'psy_get_latest_checkpoint_id': result=cp;break
      case 'psy_get_checkpoint_leaf_data':
        result={global_chain_root:'f1'.repeat(32),stats:{block_time:context.time(params[0])}}
        break
      case 'psy_get_contract_code_definition':
        result=structuredClone(contracts.get(params[1]))
        if(context.tampered)result.functions[0].code.pop()
        break
      case 'psy_check_user_id_in_realm': result=origin==='https://realm0-stg.psy-protocol.xyz';break
      case 'psy_get_user_contract_state_tree_leaf_hash':{
        const [at,uid,cid,index]=params
        assert.equal(cid,FLIGHT_ID)
        result=context.snapshot(uid,at).slice(index*4,index*4+4).reverse().map(n=>n.toString(16).padStart(16,'0')).join('')
        break
      }
      default: assert.fail('Unexpected method '+method)
    }
    return Response.json({jsonrpc:'2.0',id,result})
  })
  return context
}

test('Leaderboard weeks start Monday UTC across month, leap day and year boundaries',()=>{
  assert.equal(weekStart('2026-12-21'),'2026-12-21')
  assert.equal(weekStart('2027-01-03'),'2026-12-28')
  assert.equal(weekStart('2024-03-03'),'2024-02-26')
  assert.throws(()=>weekStart('2027-02-29'))
  assert.throws(()=>weekStart('2027-02-28T01:00:00Z'))
})
test('Season trophies use monotonic Passport counters and survive a weekly reset',()=>{
  const earned=s=>seasonAchievements(s).filter(x=>x.earned).map(x=>x.name)
  assert.equal(earned(champion).length,2)
  assert.deepEqual(earned({...newest,cp:cp+70000}),earned(newest))
  assert.equal(earned({...record(22,95,7,95,780000),cp:780001}).length,6)
  for(const s of [null,{xp:4900},...[
    {mask:8},{lastCp:cp+1},{trialCount:200},{level:50},{xp:4900},{season:2},{cid:FLIGHT_ID+1},{cp:0},{uid:0},{round:0}
  ].map(change=>({...newest,...change}))])assert.deepEqual(seasonAchievements(s),[])
})
test('Weekly XP uses execution time and only the delta. Ties share rank without stacking',async t=>{
  const m=mock(t)
  m.events.push(event(champion))
  const data=await loadWeekly()
  assert.equal(data.start,'2026-12-21')
  assert.equal(data.partial,false)
  assert.deepEqual(data.rows.map(r=>[r.uid,r.xp,r.place]),[[9,200,1],[5,100,2],[41,100,2]])
  assert.equal(data.rows[2].level,4)
  assert.ok(data.rows[0].receipt.endsWith('a'.repeat(64)))
})
test('Omitting earlier syncs cannot reclassify prior-week XP as a weekly gain',async t=>{
  const m=mock(t)
  m.events=[event(newest)]
  const result=await loadWeekly()
  assert.deepEqual(result.rows,[])
  assert.equal(result.partial,true)
  m.events=[event(fresh),event(newest)]
  const ok=await loadWeekly()
  assert.equal(ok.rows[0].xp,100)
})
test('Wrong contract, altered event, future checkpoint and duplicate receipt hints cannot add XP',async t=>{
  const m=mock(t)
  m.events=[event({...newest,xp:4900}),{...event(tied),contract_id:1},
    event({...champion,included:cp+1}),event(champion),{...event(tied),data:[]}]
  m.txs.push(transaction(champion))
  const result=await loadWeekly()
  assert.equal(result.partial,true)
  assert.deepEqual(result.rows.map(r=>[r.uid,r.xp,r.receipt]),[[9,200,null]])
})
test('Wrong bytecode and missing checkpoint time reject the leaderboard',async t=>{
  const m=mock(t)
  m.tampered=true
  await assert.rejects(loadWeekly(),/verified/)
  m.tampered=false
  m.time=()=>0
  await assert.rejects(loadWeekly(),/verify/)
})
test('A history outage is disclosed and never promotes a lifetime score',async t=>{
  const m=mock(t)
  const before=m.snapshot
  m.snapshot=(uid,at)=>at<cp?empty:before(uid,at)
  const data=await loadWeekly()
  assert.equal(data.partial,true)
  assert.deepEqual(data.rows.map(r=>r.uid),[9,5])
})
test('An empty week has no synthetic entries. Truncated activity has explicit coverage',async t=>{
  const m=mock(t,[prior])
  assert.deepEqual((await loadWeekly()).rows,[])
  m.events=Array(513).fill(event(prior))
  const data=await loadWeekly()
  assert.equal(data.partial,true)
  assert.equal(data.rows.length,0)
})
test('A new sync during the scan cannot leak into an earlier leaderboard snapshot',async t=>{
  const later=record(41,4,7,4,cp-1,cp+1)
  const m=mock(t,[prior,fresh,newest,later])
  m.events=[event(prior),event(fresh),event(newest)]
  const data=await loadWeekly()
  assert.deepEqual(data.rows.map(r=>[r.uid,r.xp,r.included]),[[41,100,newest.included]])
  assert.equal(data.partial,false)
})
test('Bounded reads disclose partial coverage and malformed receipt targets never become links',async t=>{
  const pilots=Array.from({length:25},(_,i)=>record(100+i,1,7,1,12000+i))
  const m=mock(t,pilots)
  m.txs.forEach(item=>{item.content_hash='"><script>bad()</script>'})
  const data=await loadWeekly()
  assert.equal(data.partial,true)
  assert.equal(data.rows.length,data.pilotLimit)
  assert.equal(data.found,25)
  assert.ok(data.rows.every(r=>r.place===1&&r.receipt===null))
})

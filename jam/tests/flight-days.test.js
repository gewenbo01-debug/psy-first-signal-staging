import test from 'node:test'
import assert from 'node:assert/strict'
import {activeDays,nextSlot,openSlot} from '../src/flight-days.js'

const dates = ['2028-02-28','2028-02-29','2028-03-01']
const midnight = Date.parse('2028-02-29T00:00:00Z')/1000
const clocks = [null,midnight-1,midnight,midnight+1,midnight+86400]

function coordinator(t) {
  const mock = {requests:[], change:()=>{}}
  t.mock.method(globalThis,'fetch',async (url,options) => {
    const {id} = JSON.parse(options.body)
    mock.requests.push({url, id, options})
    const response = {jsonrpc:'2.0',id,result:{
      global_chain_root:'12'.repeat(32),stats:{block_time:clocks[id]}
    }}
    mock.change(response)
    return {ok:true,json:async()=>response}
  })
  return mock
}

test('execution dates follow the Staging UTC clock across midnight and leap day', async t => {
  const {requests} = coordinator(t)
  t.mock.method(Date,'now',()=>{throw Error('Local clock was used.')})
  const result = await activeDays([2,1,4],4)
  assert.deepEqual(result,{available:true,days:dates,slots:[dates[1],dates[0],dates[2]],count:3,
    latestDay:dates[2],todayPlayed:true,nextUTC:'2028-03-02T00:00:00.000Z'})
  assert.deepEqual(requests.map(r=>r.id),[1,2,4])
  for (const {url,id,options} of requests) {
    assert.equal(url,'https://coordinator-stg.psy-protocol.xyz')
    assert.equal(options.method,'POST')
    assert.equal(options.redirect,'error')
    assert.equal(options.credentials,'omit')
    assert.deepEqual(JSON.parse(options.body),{
      id,jsonrpc:'2.0',method:'psy_get_checkpoint_leaf_data',params:[id]
    })
  }
})

test('distinct checkpoints on a single UTC day count once and can be repaired',async t=>{
  coordinator(t)
  const blank = await activeDays([0,0,0],3)
  assert.deepEqual(blank.slots,[null,null,null])
  assert.equal(nextSlot(blank.slots,blank.latestDay),1)
  const duplicate = await activeDays([1,2,3],4)
  assert.deepEqual(duplicate.days,dates.slice(0,2))
  assert.equal(duplicate.count,2)
  assert.equal(duplicate.todayPlayed,false)
  assert.equal(nextSlot(duplicate.slots,duplicate.latestDay),3)
  const sameDay = await activeDays([0,2,0],3)
  assert.equal(sameDay.todayPlayed,true)
  assert.equal(nextSlot(sameDay.slots,sameDay.latestDay),0)
  const replay = await activeDays([1,1,1],4)
  assert.equal(replay.count,1)
})

test('all day combinations preserve prior distinct activity, fill blanks first and stop at three',()=>{
  const options = [null,...dates]
  for (const a of options) for (const b of options) for (const c of options) {
    const slots = [a,b,c]
    const unique = new Set(slots.filter(Boolean))
    for (const next of [...dates,'2028-03-02']) {
      const choice = nextSlot(slots,next)
      if (unique.size === 3 || slots.some(d => d && d >= next)) {
        assert.equal(choice,0)
      } else {
        assert.ok(choice >= 1 && choice <= 3)
        if (slots.includes(null)) assert.equal(choice,slots.indexOf(null)+1)
        const replaced = [...slots]
        replaced[choice-1] = next
        assert.deepEqual(new Set(replaced.filter(Boolean)),new Set([...unique,next]))
      }
    }
  }
  assert.equal(nextSlot(['2028-02-31',null,null],dates[2]),0)
  assert.equal(nextSlot([null,null,null],'2028-02-31'),0)
  assert.equal(nextSlot([null,,null],dates[2]),0)
})

test('untrusted or future checkpoint IDs fail before a request',async t=>{
  const {requests} = coordinator(t)
  for (const cp of [undefined,NaN,null,-1,1.1,2**32,'1',true,[],{}]) {
    assert.equal((await activeDays([cp,1,2],4)).available,false)
    assert.equal((await activeDays([1,2,3],cp)).available,false)
    assert.equal(openSlot([cp,0,0]),0)
  }
  for (const slots of [null,{},[1,2], [1,2,3,4],[,1,2],[1,2,5]]) {
    assert.equal((await activeDays(slots,4)).available,false)
  }
  assert.deepEqual(requests,[])
})

test('malformed, stale, missing or contradictory evidence never produces eligibility',async t=>{
  const rpc = coordinator(t)
  for (const alter of [
    r=>{r.id=1},r=>{r.error={code:1}},r=>{delete r.result.global_chain_root},
    r=>{r.result.global_chain_root='0'.repeat(64)},r=>{r.result.global_chain_root=['12'.repeat(32)]},
    r=>{delete r.result.stats},r=>{throw Error('Temporary outage')},
    ...[0,NaN,null,'1800000',-1,midnight-1,midnight-2,midnight*1000,midnight+0.5]
      .map(s => r=>{r.result.stats.block_time=s})
  ]) {
    rpc.change = r=>{if (r.id === 2) alter(r)}
    const result = await activeDays([1,2,4],4)
    assert.equal(result.available,false)
    assert.equal(result.count,0)
    assert.deepEqual(result.days,[])
    assert.equal(nextSlot(result.slots,result.latestDay),0)
  }
  assert.equal(openSlot([1,2,4]),0)
  assert.equal(openSlot([1,0,4]),2)
})

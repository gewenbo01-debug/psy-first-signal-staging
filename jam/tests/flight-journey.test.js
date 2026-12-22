import test from 'node:test'
import assert from 'node:assert/strict'
import {activityRail,saveTrial,savedTrial,pendingFlight} from '../src/flight-journey.js'
import {signal} from '../src/flight.js'
import {createProfile} from '../src/profile.js'
import {FLIGHT_ID,NFT_ID} from '../src/flight-config.js'

const pilot={uid:123,cp:1000,round:2,canTrial:true,mask:7,minted:false}
const moves=signal(pilot.uid,pilot.round)
const storage=()=>{
  const rows=new Map()
  return {getItem:k=>rows.get(k)??null,setItem:(k,v)=>rows.set(k,String(v))}
}

test('a completed Signal persists by pilot and round without changing verified state',()=>{
  const db=storage(),profile=createProfile(db)
  const other={...pilot,uid:pilot.uid+1}
  const bad=[(moves[0]+1)%4,...moves.slice(1)]
  assert.equal(saveTrial(pilot,bad,profile),false)
  assert.equal(savedTrial(pilot,profile),false)
  assert.equal(saveTrial({...pilot,canTrial:false},moves,profile),false)
  assert.equal(saveTrial(Object.freeze(pilot),moves,profile),true)
  const fresh=createProfile({getItem:db.getItem})
  assert.equal(savedTrial(pilot,fresh),true)
  for(const state of [other,{...pilot,round:3},{...pilot,canTrial:false}])
    assert.equal(savedTrial(state,fresh),false)
  assert.equal(savedTrial(pilot,createProfile(storage())),false)
})
test('denied storage only restores the session and reports the failed save',()=>{
  const profile=createProfile({})
  assert.equal(saveTrial(pilot,moves,profile),false)
  assert.equal(savedTrial(pilot,profile),true)
  assert.equal(savedTrial(pilot,createProfile({})),false)
})
test('pending sync and mint recover by contract, wallet and live round or approval only',t=>{
  const localStorage=storage(),hash='41'.repeat(32)
  const key=(cid,method)=>'sky-relay:stg:'+cid+':'+pilot.uid+':'+method
  const prior=globalThis.window
  t.after(()=>{if(prior===undefined)delete globalThis.window;else globalThis.window=prior})
  globalThis.window={localStorage}
  localStorage.setItem(key(FLIGHT_ID,'sync_pilot'),JSON.stringify({id:'2',hash}))
  assert.deepEqual(pendingFlight(pilot),{claim:false,round:2,hash})
  assert.equal(pendingFlight({...pilot,uid:124}),null)
  const advanced={...pilot,round:3,approval:{deadline:1050}}
  assert.equal(pendingFlight(advanced),null)
  localStorage.setItem(key(NFT_ID,'claim_pilot'),JSON.stringify({id:'season1-1050',hash}))
  const pending=pendingFlight(advanced)
  assert.deepEqual(pending,{claim:true,deadline:1050,hash})
  assert.deepEqual(pendingFlight({...advanced,approval:null,cp:1050},pending),pending)
  assert.equal(pendingFlight({...advanced,cp:1051},pending),null)
  assert.equal(pendingFlight({...advanced,minted:true},pending),null)
  assert.equal(pendingFlight({...advanced,approval:{deadline:1100}}),null)
})
test('the date rail follows confirmed UTC days across month boundaries and gaps',()=>{
  const history=['2026-12-21','2026-12-31']
  const state={...pilot,days:{days:history,available:true,todayPlayed:true,nextUTC:'2027-01-01T00:00:00Z'}}
  const html=activityRail(state)
  assert.match(html,/Dec 21/)
  assert.match(html,/Dec 31/)
  assert.match(html,/Jan 1 at 00:00 UTC/)
  assert.doesNotMatch(html,/flToday/)
  const next={...state,days:{...state.days,todayPlayed:false}}
  assert.match(activityRail(next,{canPlay:true}),/Complete the Signal/)
  assert.match(activityRail(next,{readyToSync:true}),/Sync your win/)
  assert.match(activityRail({...state,days:{available:false}}),/unavailable/)
  assert.equal(activityRail({...state,minted:true}),'')
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {createProfile,colors} from '../src/profile.js'
import {progress} from '../src/flight.js'
import {FLIGHT_ID} from '../src/flight-config.js'
import {rankRewards,applyCaptain,newSquad,parseSquad,joinSquad} from '../src/rank-rewards.js'

const state=(uid,level)=>{
  const mask=level===1?0:level===2?3:7
  const trialCount=Math.max(0,(level-1)*2-3)
  return {uid,cid:FLIGHT_ID,season:1,cp:800000,mask,trialCount,crew:mask?1:0,...progress(mask,trialCount)}
}
const storage=()=>{
  const data=new Map()
  return {getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)}
}
const lead=state(12,20), pilot=state(109,3), guest=state(110,1)
test('rank rewards map every verified level onto the next milestone',()=>{
  for(let level=1;level<=50;level++){
    const s=state(42,level)
    const r=rankRewards(s)
    assert.equal(r.level,level)
    assert.equal(r.winged,level>=5)
    assert.equal(r.comet,level>=10)
    assert.equal(r.squads,level>=20)
    if (level===50) {
      assert.equal(r.title,'Season 1 Architect')
      assert.equal(r.next,null)
    } else {
      assert.equal(r.title,null)
      assert.equal(r.next.level,[2,3,5,10,20,50].find(n=>n>level))
      assert.equal(r.next.remaining,(r.next.level-1)*100-s.xp)
    }
  }
  const s=state(42,3)
  assert.equal(rankRewards({...s,xp:250,trialCount:2}).next.remaining,150)
})
test('practice and inconsistent rewards do not qualify as verified progress',()=>{
  assert.equal(rankRewards(null),null)
  assert.equal(rankRewards({level:50,xp:4900}),null)
  for(const patch of [{uid:0},{uid:2**21},{uid:'42'},{cid:FLIGHT_ID+1},{season:2},
    {mask:3},{trialCount:96},{cp:0},{xp:4900},{level:50},{crew:0},{crew:4}]) {
    assert.equal(rankRewards({...lead,...patch}),null)
    assert.throws(()=>newSquad({...lead,...patch}),/20/)
  }
  assert.throws(()=>newSquad(state(42,19)),/20/)
})
test('only the connected Captain can equip a Comet, with no unlock from practice or public links',()=>{
  const db=storage(), p=createProfile(db)
  assert.equal(colors.filter(x=>x.id==='comet').length,1)
  p.write('psy-arcade:paint:v1','comet')
  p.write('psy-arcade:comet:v1',lead.uid)
  p.write('psy-arcade:stg:flight:s1:comet','1')
  applyCaptain(lead,true,p)
  assert.equal(p.current([]),'azure')
  assert.throws(()=>p.equip('comet',[]),/locked/)
  applyCaptain(pilot,false,p)
  assert.equal(p.available('comet',[]),false)
  applyCaptain(lead,false,p)
  assert.equal(p.equip('comet',[]),true)
  const hangar=createProfile(db)
  assert.equal(hangar.current([]),'comet')
  applyCaptain(state(1000,10),false,p)
  assert.equal(hangar.available('comet',[]),true)
  assert.equal(hangar.current([]),'azure')
  applyCaptain(null,false,p)
  assert.equal(hangar.available('comet',[]),false)
})
test('malformed invitations, duplicates and overfilled rosters are ignored',()=>{
  const code='01234567abcd'
  for(const hash of [null,true,'#squad/1/12/','x'.repeat(5000),'#squad/1/1/'+code+'/2/3/4',
     '#squad/1/12/'+code+'/12','#squad/1/12/'+code+'/33/33','#squad/1/12/'+code+'?evil=1',
     '#squad/2/1/'+code,'#squad/1/01/'+code,'#squad/1/0/'+code,'#squad/1/2097152/'+code,
     '#squad/1/1/'+code+'/02','#squad/1/3/<script>','https://elsewhere/#squad/1/1/'+code]){
    assert.equal(parseSquad(hash),null)
  }
})
test('three pilots exchange unsigned practice invites and later update the lead roster',async()=>{
  const invite=newSquad(lead)
  assert.deepEqual(parseSquad(invite.hash),invite)
  assert.deepEqual(invite.members,[lead.uid])
  const lookup=async uid=>{assert.equal(uid,lead.uid);return lead}
  const duo=await joinSquad(invite.hash,pilot,lookup)
  assert.deepEqual(duo.members,[lead.uid,pilot.uid])
  const full=await joinSquad(duo.hash,guest,lookup)
  assert.deepEqual(full.members,[lead.uid,pilot.uid,guest.uid])
  assert.deepEqual(await joinSquad(full.hash,lead,()=>assert.fail()),full)
  assert.deepEqual(await joinSquad(full.hash,pilot,lookup),full)
  await assert.rejects(joinSquad(full.hash,state(9000,3),()=>assert.fail()),/full/)
})
test('a link cannot substitute for a verified Staging leader',async()=>{
  const {hash}=newSquad(lead)
  await assert.rejects(joinSquad(hash,pilot,async()=>state(lead.uid,19)),/Level 20/)
  await assert.rejects(joinSquad(hash,pilot,async()=>state(13,20)),/Level 20/)
  await assert.rejects(joinSquad(hash,pilot,async()=>{throw Error('Unavailable')}),/Unavailable/)
  await assert.rejects(joinSquad(hash,{level:20},()=>assert.fail()),/registered/)
})

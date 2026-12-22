// Rewards come exclusively from the pinned Passport and companion contracts.
import {confirmedApproval} from './pilot-approval.js'
// No practice XP, date from the device or launcher receipt enters a transaction.
import {activeUid,connectPilot,contractAt,readLeaves,transact} from './chain.js'
import {activeDays,nextSlot,openSlot} from './flight-days.js'
import {signal,packSignal,progress,candidates} from './flight.js'
import {twoToOne,hashOutToHex} from './poseidon.js'
import {FLIGHT_ID as cid,NFT_ID as nft,ISSUER_ID,methodHashes,manifestWords,discordIssuerOrigin} from './flight-config.js'

import {discordClient} from './discord-claim.js'
const flightAuthority=discordIssuerOrigin?discordClient(discordIssuerOrigin):null
export const flightConfig=Object.freeze({cid,nft,season:1,provider:!!nft&&!!flightAuthority})
// Pin every callable method including the privileged operator entry point.
const programs=[
  {id:cid,height:4,methods:[[2294536652,7,0]]},
  {id:nft,height:22,methods:[[1425881530,2,1],[1940403150,6,2]]}
]
const checkedUid=uid=>Number.isSafeInteger(uid)&&uid>0&&uid<2**21
function check(ok,msg='Unexpected Staging Passport data.'){
  if(!ok)throw Error(msg)
}
export async function connectFlight(){
  const pilot=await connectPilot()
  check(checkedUid(pilot.uid),'Switch to your registered Psy Staging account.')
  return pilot
}
export async function verifyFlightCode(cp){
  const mismatch='This Passport release could not be verified on Psy Staging.'
  await Promise.all(programs.map(async ({id,height,methods})=>{
    const code=await contractAt(cp,id)
    check(code?.state_tree_height===height&&code.functions?.length===methods.length,mismatch)
    for(const [method,count,index] of methods){
      const f=code.functions.find(item=>item.method_id===method)
      check(f&&f.num_inputs===count&&f.num_outputs===0&&f.vm_type===1&&Array.isArray(f.code)&&
        f.code.every(byte=>Number.isInteger(byte)&&byte>=0&&byte<256),mismatch)
      const digest=await crypto.subtle.digest('SHA-256',Uint8Array.from(f.code))
      check(Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')===methodHashes[index],mismatch)
    }
  }))
}

const hash=(a,b)=>twoToOne(a.map(BigInt),b.map(BigInt))
const eq=(words,digest)=>words.length===4&&words.every((word,i)=>word===String(digest[i]))
const emptyNFT=()=>[[0,0,0,0],['0','0','0','0'],['0','0','0','0']]
export function decodeFlight(uid,{cp,leaves},nftLeaves=emptyNFT()){
  check(checkedUid(uid)&&Number.isSafeInteger(cp)&&cp>0&&cp<=0xffffffff&&leaves?.length===3)
  check(nftLeaves?.length===3&&[...leaves,...nftLeaves].every(l=>Array.isArray(l)&&l.length===4))
  const slots=leaves.slice(0,3).flat()
  check(slots.every(n=>Number.isInteger(n)&&n>=0&&n<=0xffffffff))
  const [round,mask,crew,trialCount,xp,level,lastCp,trialCp,a,b,c,pad]=slots
  const [balance,lockedCrew,mintedAt,levelAtMint]=nftLeaves[0]
  check(pad===0&&nftLeaves[0].every(n=>Number.isInteger(n)&&n>=0&&n<=0xffffffff)&&balance<=1)
  const checkpoints=[a,b,c]
  const earned=progress(mask,trialCount)
  const count=(mask&1)+((mask>>1)&1)+((mask>>2)&1)
  const minted=balance===1
  const saved=checkpoints.filter(Boolean)
  check(!round?slots.every(n=>n===0):
    mask>0&&crew>=1&&crew<=3&&round<=count+trialCount&&round>=Math.max(1,trialCount)&&
    xp===earned.xp&&level===earned.level&&lastCp>0&&lastCp<=cp&&balance<=1&&
    (trialCount?mask===7&&trialCp===lastCp&&trialCp>=(trialCount-1)*7200+1:!trialCp)&&
    saved.length<=round&&new Set(saved).size===saved.length&&saved.every(n=>n<=lastCp))
  let tokenId=null
  if(minted){
    const token=hash([nft,1,0,0],[uid,0,0,0])
    check(nft>0&&lockedCrew===crew&&mintedAt>0&&mintedAt<=cp&&levelAtMint>=3&&levelAtMint<=level&&
      saved.length===3&&mask===7&&trialCount>0&&eq(nftLeaves[1],token)&&
      eq(nftLeaves[2],hash(manifestWords.slice(0,4),manifestWords.slice(4))))
    tokenId=hashOutToHex(token)
  }else check(nftLeaves[0].every(v=>v===0)&&[...nftLeaves[1],...nftLeaves[2]].every(v=>v==='0'))
  const readyAt=trialCp?trialCp+7200:0
  return {uid,cid,season:1,cp,round,mask,crew,trialCount,...earned,lastCp,trialCp,checkpoints,
    minted,tokenId,mintedAt,levelAtMint,readyAt,canTrial:trialCount<95&&cp>=readyAt}
}

async function snapshot(uid){
  check(checkedUid(uid),'Invalid Staging pilot.')
  check(cid>0,'Pilot deployment is awaiting confirmation.')
  const raw=await readLeaves(cid,uid,3,3)
  const [collection,,days]=await Promise.all([
    nft?readLeaves(nft,uid,3,1,raw.cp):null,verifyFlightCode(raw.cp),activeDays(raw.leaves[2].slice(0,3),raw.cp)])
  const state=decodeFlight(uid,raw,collection?.leaves)
  const eligible=state.mask===7&&state.level>=3&&state.trialCount>0&&days.available&&days.count===3
  return {...state,days,eligible}
}
export async function readFlight(uid){
  try {return await snapshot(uid)}catch(e){
    if(!/Could not read Psy Staging|fetch failed/.test(e.message))throw e
    return snapshot(uid)
  }
}

export function planFlight(old,crew,packed,replays){
  check([1,2,3].includes(crew)&&(!old.crew||old.crew===crew),'This companion is already locked.')
  const moves=replays.map((n,i)=>(old.mask&(1<<i))?0:n)
  check(moves.length===3&&[0,2393].includes(moves[0])&&[0,150].includes(moves[1])&&
    [0,38294,38297,39257].includes(moves[2]),'Invalid game replay.')
  const mask=moves.reduce((m,n,i)=>n?m|(1<<i):m,old.mask)
  const trial=packed!==null
  if(trial)check(mask===7&&old.canTrial&&packed===packSignal(signal(old.uid,old.round)),'Check your signal and current round.')
  check(mask!==old.mask||trial,'No new stamps or trials to sync.')
  const slot=old.days.available?nextSlot(old.days.slots,old.days.latestDay):openSlot(old.checkpoints)
  const trialCount=old.trialCount+Number(trial)
  if(!old.minted&&trialCount>=93){
    check(old.days.available&&old.days.count+Number(slot>0)+(95-trialCount)>=3,
      'Save your remaining trials for another UTC date. Three active dates are required.')
  }
  return {inputs:[old.round,crew,...moves,trial?packed+1:0,slot],check(s){
    if(s.round===old.round)return null
    check(s.uid===old.uid&&s.round===old.round+1&&s.crew===crew&&s.mask===mask&&
      s.trialCount===trialCount&&s.minted===old.minted&&s.lastCp>old.lastCp&&
      s.checkpoints.every((n,i)=>n===(slot===i+1?s.lastCp:old.checkpoints[i])),
      'A different Passport update was confirmed. Refresh before continuing.')
    return s
  }}
}

function sameWallet(pilot,state){
  check(checkedUid(pilot?.uid)&&state?.uid===pilot.uid&&state.cid===cid,'Reconnect the original Staging wallet.')
}
export async function syncFlight(pilot,state,crew,packed,report){
  sameWallet(pilot,state)
  const replays=candidates()
  return transact(cid,pilot,'sync_pilot',String(state.round),s=>{
    check(state.round===s.round,'Passport updated. Refresh before signing.')
    return planFlight(s,crew,packed,replays)
  },report,(_,uid)=>readFlight(uid))
}

export async function claimFlight(pilot,state,report=()=>{},{present,signal}={}){
  sameWallet(pilot,state)
  check(nft&&!state.minted&&state.eligible&&(state.approval||flightAuthority),'Claim unavailable. Your verified progress is saved.')
  // Never consume a proof on behalf of an account that changed after connect.
  if(!state.approval){
    const current=await readFlight(pilot.uid)
    check(current.eligible&&!current.minted&&current.crew===state.crew&&
      current.checkpoints.every((cp,i)=>cp===state.checkpoints[i]),'Refresh your Passport before verification.')
    check(await activeUid(window.psy,pilot.address)===pilot.uid,'Reconnect the original Staging wallet.')
  }
  report(state.approval?'Checking your existing approval…':'Checking your Discord link…')
  const grant=state.approval??await flightAuthority({pilot,report,present,signal})
  check(grant?.cid===nft&&grant.uid===pilot.uid&&grant.issuer===ISSUER_ID&&grant.issuer!==pilot.uid&&
    Number.isSafeInteger(grant.deadline),'Invalid eligibility authorization.')
  check(!signal?.aborted,'Claim cancelled. Your progress is saved.')
  report('Checking the approval on Psy Staging…')
  return transact(nft,pilot,'claim_pilot','season1-'+grant.deadline,s=>{
    if(s.minted)return {confirmed:s}
    check(s.eligible&&s.approved&&s.crew===state.crew&&s.checkpoints.every((cp,i)=>cp===state.checkpoints[i])&&
      s.cp<grant.deadline&&grant.deadline<=s.cp+120,'Refresh eligibility and try again.')
    return {inputs:[grant.issuer,grant.deadline],check:n=>n.minted&&n.uid===s.uid&&n.crew===s.crew?n:null}
  },report,async(_,uid)=>{
    const current=await readFlight(uid)
    return {...current,approved:await confirmedApproval(current,grant)}
  },()=>check(!signal?.aborted,'Claim cancelled. Your progress is saved.')).catch(error=>{
    if(error?.pending)error.deadline=grant.deadline
    throw error
  })
}

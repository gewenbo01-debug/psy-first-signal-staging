// The index is a discovery mechanism. Treat every package as untrusted until
// its generated contract and the author's first round (V2) or mint (V3) match.
import {bindingHash} from './browser-compiler.js'
import {authorHistory} from './chain.js'
import {codeAt,sha256} from './creator-chain.js'
import {evaluate,validateGame,validateEntry,validateSocialEntry,pairMethodId} from './creator-rules.js'
import {releaseCode} from './arcade-circuit.js'
import {compilePair} from './pair-compiler.js'
import {readPair} from './pair-chain.js'
import {remixParent,canRemix} from './remix.js'
import {mountRelease} from './social.js'
import {savedIds,readSnapshot,checkpointHint,rememberCheckpoint,releaseKey} from './fast-releases.js'

const services='https://services-stg.psy-protocol.xyz/api/v1/'
const size=12
const positive=n=>Number.isSafeInteger(n)&&n>0&&n<=0xffffffff
// Saved releases and live verifications deliberately never share a cache.
const snapshots=new Map(), cache=new Map()
const verifying=new Map(), loading=new Map()
function share(tasks,key,load){
  if(!tasks.has(key))tasks.set(key,load().finally(()=>tasks.delete(key)))
  return tasks.get(key)
}
function require(ok){if(!ok)throw Error('Unverified Psy Arcade release.')}
export {bindingHash}
async function query(path,limit){
  const response=await fetch(services+path,{redirect:'error',credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(18000)})
  require(response.ok)
  const stream=response.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true})
  let body=''
  for(;;){
    const {value,done}=await stream.read()
    if(done)break
    limit-=value.byteLength
    if(limit<0){await stream.cancel();throw Error('Index response too large.')}
    body+=decoder.decode(value,{stream:true})
  }
  const reply=JSON.parse(body+decoder.decode())
  require(reply.success===true)
  return reply.data
}

export async function candidate(row){
  const {contract_id:cid,deployer:uid,checkpoint_id:deployCp}=row
  require(positive(cid)&&positive(uid)&&uid<2**21&&positive(deployCp))
  require(!Object.hasOwn(row.metadata,'psy_arcade_v3'))
  const {game,html,binding,codeHash}=row.metadata.psy_arcade_v2
  validateGame(game)
  require(typeof html==='string'&&html.trim()&&new TextEncoder().encode(html).length<=49152)
  require(typeof binding==='string'&&await bindingHash(game,html)===binding)
  const computed=await sha256(releaseCode(game.rules,binding))
  require(codeHash===computed)
  const proof={cid,uid,deployCp,binding,codeHash:computed,methodId:397247112,...evaluate(game.rules,game.solution)}
  return {game,html,proof}
}

// A new deployment may be opened by its author before the first mint.
// This validates its package only. Discovery additionally requires pairRelease.
export async function pairCandidate(row){
  const {contract_id:cid,deployer:uid,checkpoint_id:deployCp,metadata}=row
  require(positive(cid)&&positive(uid)&&uid<2**21&&positive(deployCp))
  require(!Object.hasOwn(metadata,'psy_arcade_v2'))
  const fields=metadata.psy_arcade_v3
  require(fields&&Object.keys(fields).length===5&&
    ['game','html','binding','codeHash','artifactHash'].every(k=>Object.hasOwn(fields,k)))
  const {game,html,binding,codeHash,artifactHash}=structuredClone(fields)
  const compiled=await compilePair(game,html)
  const settle=compiled.methods[2]
  require(compiled.binding===binding&&compiled.metadataHash===binding&&
    compiled.artifactHash===artifactHash&&compiled.codeHash===codeHash&&
    settle?.name==='settle_game'&&settle.id===pairMethodId&&settle.inputs===3)
  return {game,html,cid,uid,deployCp,binding,codeHash,artifactHash}
}

export async function pairRelease({game,html,cid,uid,deployCp,binding,codeHash,artifactHash},read=readPair){
  // readPair checks registration, all methods, both winning replays, and
  // the immutable collectible at a single confirmed checkpoint.
  const state=await read({game,html,cid},uid)
  require(state.claimed===true&&state.cid===cid&&state.owner===uid&&state.binding===binding&&state.execution>=deployCp)
  const {cp,execution,tokenId}=state
  const proof={cid,uid,deployCp,binding,codeHash,artifactHash,methodId:pairMethodId,cp,execution,tokenId}
  return validateSocialEntry({game,html,proof})
}

export async function firstRound(entry,history,verifyCode=codeAt){
  const {proof:p}=entry,{head,leaf}=history
  require(head>p.deployCp)
  const hint=checkpointHint(p)
  const boundary=cp=>Promise.all([leaf(cp-1,0),leaf(cp-1,1),leaf(cp,0),leaf(cp,1)])
  const plausible=positive(hint)&&hint>p.deployCp&&hint<=head
  const [latest,tail,atHint]=await Promise.all([
    leaf(head,0),leaf(head,1),plausible?boundary(hint).catch(()=>null):null,
    verifyCode(entry,p.deployCp),verifyCode(entry,head)
  ])
  require(latest[0]>=1)
  // Execution precedes inclusion. A hint only replaces the search when its
  // two freshly read leaves actually straddle the first state transition.
  let lo=p.deployCp,hi=head,pair
  if(latest[0]===1&&tail[2]>lo&&tail[2]<=head)lo=tail[2]-1
  if(atHint&&hint>lo&&atHint[0][0]===0&&atHint[2][0]===1){
    hi=hint
    pair=atHint
  }else{
    // For old releases with a single round, bracket inclusion close to the
    // execution checkpoint first. A late inclusion falls back to full search.
    if(latest[0]===1&&hi-lo>64){
      const near=lo+32
      if((await leaf(near,0))[0]>0)hi=near
      else lo=near
    }
    while(hi-lo>1){
      const mid=Math.floor((lo+hi)/2)
      if((await leaf(mid,0))[0]>0)hi=mid
      else lo=mid
    }
    pair=await boundary(hi)
  }
  const [priorA,priorB,a,b]=pair
  require(priorA.length===4&&priorB.length===4&&[...priorA,...priorB].every(v=>v===0))
  const expected=[1,p.moves,p.state,p.points,p.points,1,b[2],1]
  require(a.length===4&&b.length===4&&[...a,...b].every((v,i)=>v===expected[i]))
  const ready=validateEntry({...entry,proof:{...p,cp:hi,execution:b[2]}})
  await Promise.all([...new Set([hi,b[2]])].filter(cp=>cp!==head&&cp!==p.deployCp).map(cp=>verifyCode(entry,cp)))
  rememberCheckpoint(ready.proof)
  return ready
}

function playable(release,snapshot){
  const {proof:{cid,uid,binding},game:{title,genre,crew,pitch,rules}}=release
  return Object.freeze({id:'community-'+cid,title,genre,crew,pitch,author:uid,cid,max:rules.turns*999,
    ...(release.proof.methodId===pairMethodId?{pairHref:'#pair-'+cid}:{}),
    binding,parent:remixParent(release.html),remixable:canRemix(release),snapshot,
    mount:opts=>mountRelease(release,{...opts,snapshot})})
}

async function savedGame(cid){
  if(!snapshots.has(cid))snapshots.set(cid,readSnapshot(cid).then(release=>playable(release,true))
    .catch(()=>{snapshots.delete(cid);return null}))
  return snapshots.get(cid)
}

export async function communitySnapshots(){
  return (await Promise.all(savedIds.map(savedGame))).filter(Boolean)
}

function current(cid){
  const item=cache.get(cid)
  if(item?.expires>Date.now())return item
  cache.delete(cid)
}

async function accept(row,headers,force=false){
  // Validate the exact incoming metadata before matching it to a verified or
  // in-flight proof. Never let a self-reported digest bypass this step.
  const pair=Object.hasOwn(row.metadata,'psy_arcade_v3')
  const entry=pair?await pairCandidate(row):await candidate(row)
  const {cid,uid}=pair?entry:entry.proof
  const key=pair?'v3:'+releaseKey(entry)+':'+entry.artifactHash:releaseKey(entry.proof)
  const previous=current(cid)
  if(!force&&previous?.key===key)return previous.game
  return share(verifying,key,async()=>{
    const release=pair?await pairRelease(entry):await firstRound(entry,await authorHistory(cid,uid,headers))
    const game=playable(release,false)
    if(cache.size>=60)cache.delete(cache.keys().next().value)
    cache.set(cid,{key,game,expires:Date.now()+60000})
    return game
  })
}

export async function deploymentByHash(hash){
  require(typeof hash==='string'&&/^[0-9a-f]{64}$/.test(hash))
  return query('transaction/hash/'+hash,262144)
}
export async function indexedContract(cid){
  require(positive(cid))
  const row=await query('get/contract/info?contract_id='+cid,262144)
  require(row?.contract_id===cid)
  return row
}
// Fast path is for play only. The publisher and watcher use indexedContract,
// candidate and firstRound directly, and never fall back to saved data.
export async function communityGame(cid,{live=false}={}){
  require(positive(cid))
  if(!live){
    const hit=current(cid)
    if(hit)return hit.game
    if(savedIds.includes(cid)){
      const game=await savedGame(cid)
      if(game)return game
    }
  }
  return share(loading,cid,async()=>accept(await indexedContract(cid),undefined,live))
}
export async function communityPage(page,onGame){
  require(Number.isSafeInteger(page)&&page>=0&&page<10000)
  const rows=await query('get/search/contracts?function_name=settle_game&limit='+size+'&offset='+page*size,3145728)
  require(Array.isArray(rows)&&rows.length<=size)
  const pending=rows.filter(row=>row?.metadata?.psy_arcade_v2||row?.metadata?.psy_arcade_v3)
  const headers=new Map()
  let rejected=0
  const run=async()=>{
    while(pending.length){
      const row=pending.shift()
      let game
      try{game=await accept(row,headers)}catch{rejected++;continue}
      onGame(game)
    }
  }
  await Promise.all([run(),run()])
  return {more:rows.length===size,rejected}
}

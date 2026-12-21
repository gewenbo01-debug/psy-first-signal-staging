// The index is a discovery mechanism. Treat every package as untrusted until
// its entire independently generated contract and author's first round match.
import {bindingHash} from './browser-compiler.js'
import {authorHistory} from './chain.js'
import {codeAt,sha256} from './creator-chain.js'
import {evaluate,validateGame,validateEntry} from './creator-rules.js'
import {releaseCode} from './arcade-circuit.js'
import {remixParent,canRemix} from './remix.js'
import {mountRelease} from './social.js'

const services='https://services-stg.psy-protocol.xyz/api/v1/'
const size=12
const positive=n=>Number.isSafeInteger(n)&&n>0&&n<=0xffffffff
const cache=new Map()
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
  const {game,html,binding,codeHash}=row.metadata.psy_arcade_v2
  validateGame(game)
  require(typeof html==='string'&&html.trim()&&new TextEncoder().encode(html).length<=49152)
  require(typeof binding==='string'&&await bindingHash(game,html)===binding)
  const computed=await sha256(releaseCode(game.rules,binding))
  require(codeHash===computed)
  const proof={cid,uid,deployCp,binding,codeHash:computed,methodId:397247112,...evaluate(game.rules,game.solution)}
  return {game,html,proof}
}

export async function firstRound(entry,history,verifyCode=codeAt){
  const {proof:p}=entry,{head,leaf}=history
  require(head>p.deployCp)
  const [latest,tail]=await Promise.all([leaf(head,0),leaf(head,1),verifyCode(entry,p.deployCp),verifyCode(entry,head)])
  require(latest[0]>=1)
  // Execution precedes inclusion. Never infer inclusion from a timestamp.
  let lo=p.deployCp,hi=head
  if(latest[0]===1&&tail[2]>lo&&tail[2]<=head)lo=tail[2]-1
  while(hi-lo>1){
    const mid=Math.floor((lo+hi)/2)
    if((await leaf(mid,0))[0]>0)hi=mid
    else lo=mid
  }
  const [priorA,priorB,a,b]=await Promise.all([leaf(lo,0),leaf(lo,1),leaf(hi,0),leaf(hi,1)])
  require([...priorA,...priorB].every(v=>v===0))
  const expected=[1,p.moves,p.state,p.points,p.points,1,b[2],1]
  require(a.length===4&&b.length===4&&[...a,...b].every((v,i)=>v===expected[i]))
  const ready=validateEntry({...entry,proof:{...p,cp:hi,execution:b[2]}})
  await Promise.all([...new Set([hi,b[2]])].filter(cp=>cp!==head&&cp!==p.deployCp).map(cp=>verifyCode(entry,cp)))
  return ready
}

async function accept(row){
  const entry=await candidate(row)
  const {cid,uid}=entry.proof
  const key=cid+'-'+entry.proof.binding
  const previous=cache.get(key)
  if(previous&&previous.expires>Date.now()&&previous.game.author===uid)return previous.game
  const release=await firstRound(entry,await authorHistory(cid,uid))
  const {title,genre,crew,pitch,rules}=entry.game
  const game={id:'community-'+cid,title,genre,crew,pitch,author:uid,cid,max:rules.turns*999,
    binding:entry.proof.binding,parent:remixParent(release.html),remixable:canRemix(release),
    mount:opts=>mountRelease(release,opts)}
  if(cache.size>=60)cache.delete(cache.keys().next().value)
  cache.set(key,{game,expires:Date.now()+120000})
  return game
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
export async function communityGame(cid){
  return accept(await indexedContract(cid))
}
export async function communityPage(page,onGame){
  require(Number.isSafeInteger(page)&&page>=0&&page<10000)
  const rows=await query('get/search/contracts?function_name=settle_game&limit='+size+'&offset='+page*size,3145728)
  require(Array.isArray(rows)&&rows.length<=size)
  const pending=rows.filter(row=>row?.metadata?.psy_arcade_v2)
  let rejected=0
  const run=async()=>{
    while(pending.length){
      const row=pending.shift()
      let game
      try{game=await accept(row)}catch{rejected++;continue}
      onGame(game)
    }
  }
  await Promise.all([run(),run()])
  return {more:rows.length===size,rejected}
}

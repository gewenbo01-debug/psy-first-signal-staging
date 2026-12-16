#!/usr/bin/env node
// Read public metadata and history only. Never execute the scene or request a wallet.
import {lstatSync, readFileSync} from 'node:fs'
import timers from 'node:timers/promises'
import {pathToFileURL} from 'node:url'
import {isDeepStrictEqual, parseArgs} from 'node:util'
import {compileGame} from '../src/browser-compiler.js'
import {maxBytes, readPackage} from '../src/browser-release.js'
import {authorHistory} from '../src/chain.js'
import {candidate, firstRound} from '../src/community.js'

const usage='node scripts/watch-game.mjs PATH [--timeout 900] [--uid 42]'
const index='https://services-stg.psy-protocol.xyz/api/v1/get/search/contracts?function_name=settle_game&limit=12&offset=0'
const gameURL='https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/#community-'
const rpc=new Map([
  ['https://coordinator-stg.psy-protocol.xyz',['psy_get_latest_checkpoint_id','psy_get_contract_code_definition']],
  ...[0,1].map(i=>['https://realm'+i+'-stg.psy-protocol.xyz',['psy_check_user_id_in_realm','psy_get_user_contract_state_tree_leaf_hash']])
])

async function latest(){
  const response=await fetch(index,{cache:'no-store',signal:AbortSignal.timeout(18000)})
  if(!response.ok)throw Error('Index HTTP '+response.status)
  const chunks=[]
  let remaining=3145728
  for await(const chunk of response.body){
    remaining-=chunk.length
    if(remaining<0)throw Error('Oversized Staging index.')
    chunks.push(chunk)
  }
  const reply=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(chunks)))
  if(reply?.success!==true||!Array.isArray(reply.data)||reply.data.length>12)throw Error('Invalid Staging index.')
  return reply.data
}

export async function watchGame(text,{uid,timeout=900}={}){
  if(uid!==undefined&&(!Number.isSafeInteger(uid)||uid<1||uid>=2**21))throw Error('Invalid Staging user ID.')
  if(!Number.isSafeInteger(timeout)||timeout<1||timeout*1000>0x7fffffff)throw Error('Invalid timeout in seconds.')
  const {game,html}=readPackage(text)
  const {binding,codeHash,artifactHash}=await compileGame(game,html)
  const deadline=AbortSignal.timeout(timeout*1000)
  const request=globalThis.fetch
  // The shared history helpers also use fetch. Pin their reads and enforce the
  // same deadline across the entire checkpoint search, including its RPCs.
  globalThis.fetch=(url,options={})=>{
    const allowed=url===index ? (options.method??'GET')==='GET' :
      options.method==='POST'&&rpc.get(url)?.includes(JSON.parse(options.body).method)
    if(!allowed)throw Error('Unexpected network operation.')
    return request(url,{...options,credentials:'omit',redirect:'error',
      signal:options.signal?AbortSignal.any([options.signal,deadline]):deadline})
  }
  let reason='No exact match among the latest 12 contracts.'
  try{
    for(;;){
      let rows
      try{rows=await latest()}catch{reason='Staging index unavailable.'}
      const matches=rows?.filter(row=>{
        const m=row?.metadata?.psy_arcade_v2
        return (uid===undefined||row?.deployer===uid)&&m?.binding===binding&&m.codeHash===codeHash&&
          m.artifactHash===artifactHash&&m.html===html&&isDeepStrictEqual(m.game,game)
      })??[]
      if(matches.length>1)throw Error('Ambiguous release. Multiple contracts match this package.'+
        (uid===undefined?' Specify --uid to filter by Staging account.':''))
      if(matches.length){
        const entry=await candidate(matches[0])
        const {cid,uid:owner,deployCp}=entry.proof
        reason='Waiting for the first confirmed round on contract '+cid+'.'
        try{
          const history=await authorHistory(cid,owner)
          if(history.head>deployCp&&(await history.leaf(history.head,0))[0]>0){
            const {proof}=await firstRound(entry,history)
            deadline.throwIfAborted()
            return {url:gameURL+cid,contractId:cid,owner,ownerMatched:uid===undefined?null:true,proof}
          }
        }catch(error){
          if(!error.message.startsWith('Could not read Psy Staging.'))throw error
          reason='Staging history unavailable.'
        }
      }
      await timers.setTimeout(8000,undefined,{signal:deadline})
    }
  }catch(error){
    if(deadline.aborted)throw Error('Verification timed out. '+reason+' Check the existing launch before retrying.')
    throw error
  }finally{globalThis.fetch=request}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  try{
    const {values,positionals}=parseArgs({allowPositionals:true,options:{
      timeout:{type:'string'},uid:{type:'string'},help:{type:'boolean',short:'h'}
    }})
    if(values.help)console.log(usage)
    else{
      if(positionals.length!==1||Object.values(values).some(v=>!/^\d+$/.test(v)))throw Error(usage)
      const [path]=positionals,stat=lstatSync(path)
      if(!stat.isFile()||stat.size>maxBytes)throw Error('Expected a game.psy.json package.')
      const text=new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(path))
      const options=Object.fromEntries(Object.entries(values).map(([k,v])=>[k,Number(v)]))
      console.log(JSON.stringify(await watchGame(text,options)))
    }
  }catch(error){console.error(error.message);process.exitCode=1}
}

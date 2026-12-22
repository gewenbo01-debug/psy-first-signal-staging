import {compilePair} from './pair-compiler.js'
import {readPair,verifyPairCode} from './pair-chain.js'
// Only the public game enters this module. Never accept an artifact, endpoint,
// owner, contract ID, settlement inputs or a signing directive from a package.
import {activeUid,authorHistory,exclusive,txHash} from './chain.js'
import {candidate,firstRound,deploymentByHash,indexedContract,pairCandidate} from './community.js'
import {validateEntry} from './creator-rules.js'
import {codeAt} from './creator-chain.js'
import {compileGame} from './browser-compiler.js'
import {registerMetadata} from './browser-metadata.js'

function require(ok,message){if(!ok)throw Error(message)}
export const maxBytes=160*1024
export function readPackage(text){
  require(typeof text==='string'&&new TextEncoder().encode(text).length<=maxBytes,'Game file too large.')
  const payload=JSON.parse(text)
  require(payload&&Object.keys(payload).sort().join(',')==='game,html','Select a game.psy.json package.')
  const {game,html}=payload
  validateEntry({game,html,proof:null},true)
  require(html.trim(),'Missing game scene.')
  return {game,html}
}
function freeze(value){
  if(value&&typeof value==='object'&&!Object.isFrozen(value)){
    Object.freeze(value)
    for(const child of Object.values(value))freeze(child)
  }
  return value
}
export async function prepareRelease({game,html},{pair=false}={}){
  game=structuredClone(game)
  if(pair){
    const {artifact,binding,codeHash,artifactHash}=await compilePair(game,html)
    return freeze({pair:true,artifact,entry:{game,html,binding,codeHash,artifactHash}})
  }
  const {artifact,...digests}=await compileGame(game,html)
  return freeze({artifact,entry:{game,html,...digests}})
}
function key({entry,pair},{uid}){
  require(Number.isSafeInteger(uid)&&uid>0&&uid<2**21,'Unsupported Staging user.')
  return 'psy-arcade:stg:'+(pair?'v3:':'v2:')+uid+':'+entry.binding
}
export function progress(r,p){
  const value=window.localStorage.getItem(key(r,p))
  if(value===null)return {}
  const record=JSON.parse(value)
  require(record&&record.deployment&&(record.deployment===true||txHash(record.deployment)===record.deployment)&&
    (!record.settlement||record.settlement===true||txHash(record.settlement)===record.settlement),
    'Check Psy Wallet activity. Invalid saved launch.')
  return record
}
function save(r,p,record){
  const storage=window.localStorage,k=key(r,p)
  if(record.deployment)storage.setItem(k,JSON.stringify(record))
  else storage.removeItem(k)
}
function correctWallet(p){
  const provider=window.psy
  require(provider?.request,'Unlock the Psy Wallet extension.')
  return activeUid(provider,p.address).then(uid=>{
    require(uid===p.uid&&provider===window.psy,'Reconnect the same Staging account.')
    return provider
  })
}
function declined(error){
  return Number(error?.code)===4001||
    /^(?:(?:user|wallet|request|transaction) )?(?:reject(?:ed)?|declined|cancelled|canceled|denied)\b|^insufficient (?:funds|balance|gas)|^failed to send request to wallet/i.test(String(error?.message||error))
}
// Write the in-flight marker before opening a wallet prompt. Only a definite
// refusal can clear it. Timeouts, disconnects and reloads go to read-only recovery.
async function request(r,p,kind,providerCall,report){
  const previous=progress(r,p)
  require(!previous[kind],'Already requested. Check Staging instead.')
  const record={...previous,[kind]:true}
  save(r,p,record)
  let hash
  try{hash=txHash(await providerCall())}
  catch(error){
    hash=txHash(error)
    if(!hash&&declined(error)){
      save(r,p,previous)
      throw Error(/insufficient/i.test(error?.message)?'Insufficient test PSY in Psy Wallet.':'Cancelled in Psy Wallet. No transaction was sent.')
    }
  }
  if(kind==='deployment'&&hash){
    // Start the pending-ABI upload before the deployment is indexed.
    const uploaded=registerMetadata(hash,r.artifact,r.entry,r.pair).catch(()=>null)
    save(r,p,{deployment:hash})
    report('Registering the public game and checking deployment…')
    if(!await uploaded)report('Checking whether Staging received the game metadata…')
  }else if(hash)save(r,p,{...previous,[kind]:hash})
  if(!hash&&kind==='deployment')throw Error('No deployment hash returned. Check Psy Wallet activity before continuing.')
  return hash
}
export function deploy(r,p,report=()=>{}){
  return exclusive(key(r,p),async()=>{
    require(!progress(r,p).deployment,'Deployment already requested. Check Staging instead.')
    const wallet=await correctWallet(p)
    if(r.pair){
      const build=await wallet.request({method:'psy_getWalletBuildInfo'})
      require(build?.mode==='staging'&&build.version==='0.4.50.2','NFT sessions need the Psy Arcade Staging extension 0.4.50.2. Choose Score only to use the standard wallet.')
      await correctWallet(p)
    }
    const {circuit_definitions,abi}=r.artifact
    const phases={approved:'Approved. Preparing your proof…',proving:'Generating a proof in Psy Wallet. This can take several minutes. Keep this tab open.',submitting:'Submitting the deployment to Staging…'}
    report('Confirm deployment in Psy Wallet. Keep this tab open during proving.')
    return request(r,p,'deployment',()=>wallet.request({
      method:'psy_deployContract',params:[p.address,circuit_definitions,abi],
      onProgress:phase=>{if(phases[phase])report(phases[phase])}
    }),report)
  })
}
function waiting(message){return Object.assign(Error(message),{waiting:true})}
async function verifiedContract(r,p,hash){
  const tx=await deploymentByHash(hash).catch(()=>null)
  if(!tx)throw waiting('Waiting for the deployment receipt…')
  require(txHash(tx.content_hash)===hash&&tx.tx_type==='DeployContract'&&tx.owner_user_id===p.uid,
    'This deployment does not belong to the connected Staging account.')
  if(tx.status!=='included')throw waiting('Waiting for deployment inclusion…')
  const cid=tx.result?.contract_id
  require(Number.isSafeInteger(cid)&&cid>0&&cid<=0xffffffff,'Invalid deployment receipt.')
  const row=await indexedContract(cid).catch(()=>null)
  if(r.pair){
    if(!row?.metadata?.psy_arcade_v3)throw waiting('Contract '+cid+' included. Waiting for public game metadata…')
    const pair=await pairCandidate(row)
    require(pair.uid===p.uid&&pair.cid===cid&&pair.deployCp===tx.included_checkpoint_id&&
      ['binding','codeHash','artifactHash'].every(k=>pair[k]===r.entry[k]),'The Staging release does not match this game.')
    return pair
  }
  if(!row?.metadata?.psy_arcade_v2)throw waiting('Contract '+cid+' included. Waiting for public game metadata…')
  const entry=await candidate(row),proof=entry.proof
  require(proof.deployCp===tx.included_checkpoint_id&&proof.uid===p.uid&&proof.cid===cid&&
    proof.binding===r.entry.binding&&proof.codeHash===r.entry.codeHash&&
    row.metadata.psy_arcade_v2.artifactHash===r.entry.artifactHash,
    'The indexed game differs from this package. Check your deployment hash.')
  return entry
}
export async function inspect(r,p,recoveryHash){
  const record=progress(r,p)
  const hash=txHash(record.deployment)||txHash(recoveryHash)
  require(hash,'Paste your deployment transaction hash from Psy Wallet.')
  const entry=await verifiedContract(r,p,hash)
  if(r.pair){
    const {cid,deployCp}=entry
    const [,state]=await Promise.all([verifyPairCode(entry,deployCp),readPair(entry,p.uid)])
    require(state.cp>=deployCp&&(!state.claimed||state.execution>=deployCp),'Unexpected on-chain game state.')
    if(!txHash(record.deployment))await exclusive(key(r,p),async()=>{
      const current=progress(r,p)
      require(!txHash(current.deployment)||current.deployment===hash,'Another deployment is active.')
      save(r,p,{...current,deployment:hash})
    })
    const proof={...r.entry,cid,uid:p.uid,deployCp,deployHash:hash,cp:state.cp,points:state.total}
    return {entry:{...entry,proof},receipt:state.claimed?{game:entry.game,html:entry.html,proof,state}:null}
  }
  const {cid,deployCp}=entry.proof
  const history=await authorHistory(cid,p.uid)
  if(history.head<deployCp)throw waiting('Waiting for the Staging checkpoint…')
  const [a,b]=await Promise.all([history.leaf(history.head,0),history.leaf(history.head,1)])
  let receipt=null
  if(a[0]){
    receipt=await firstRound(entry,history)
    const tx=txHash(record.settlement)
    if(tx)receipt=validateEntry({...receipt,proof:{...receipt.proof,deployHash:hash,txHash:tx,artifactHash:r.entry.artifactHash}})
  }else{
    require([...a,...b].every(n=>n===0),'Unexpected first-round state.')
    await Promise.all([...new Set([deployCp,history.head])].map(cp=>codeAt(entry,cp)))
  }
  if(!txHash(record.deployment)){
    await exclusive(key(r,p),async()=>{
      const latest=progress(r,p)
      require(!txHash(latest.deployment)||latest.deployment===hash,'Another deployment is active.')
      save(r,p,{...latest,deployment:hash})
    })
  }
  return {entry,receipt}
}
export function settle(r,p,report=()=>{}){
  require(!r.pair,'Finish two games under your browser session.')
  return exclusive(key(r,p),async()=>{
    const record=progress(r,p)
    require(txHash(record.deployment)&&!record.settlement,'Check deployment and wallet activity first.')
    report('Verifying the deployed code and your empty first round…')
    const {entry,receipt}=await inspect(r,p)
    require(!receipt,'First round already included. Check Staging.')
    const wallet=await correctWallet(p)
    require(typeof wallet.sendTransaction==='function','Update Psy Wallet to sign transactions.')
    const {cid,moves}=entry.proof
    report('Confirm settle_game in Psy Wallet. Keep this tab open. Proving can take several minutes.')
    return request(r,p,'settlement',()=>wallet.sendTransaction(p.address,{
      contract_id:BigInt(cid),method_name:'settle_game',inputs:[0n,BigInt(moves)]
    }),report)
  })
}

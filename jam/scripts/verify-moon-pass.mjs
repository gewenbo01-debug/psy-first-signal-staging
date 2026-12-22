#!/usr/bin/env node
// Public evidence only. No native CLI, signer, secret, account connection or write.
import {grantTx,settlementTx,verifyRun} from './moon-receipts.mjs'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {MOON_PASS_ID,refreshPass,verifyPassCode} from '../src/moon-pass.js'
import {verifyMoonScope} from '../src/moon-scope.js'
import {moonPassDigest} from '../src/game-assets.js'
const file=path=>readFileSync(new URL('../moon-pass/'+path,import.meta.url))
const sha=path=>createHash('sha256').update(file(path)).digest('hex')
const release=JSON.parse(file('deployment.json'))
const tx='66e0d98549ecd7e8f2d0f3771617717d261b56a28ec3e625d6bf8518073381c5'
const key='0c0212b4b36ed10f3ac3013ce8335631452752c7434362a060b35a4d14f84f86'
const pair={owner:994800,delegate:1317800,cid:MOON_PASS_ID}
try {
  const args=process.argv.slice(2)
  if(args.length>1||args.length===1&&args[0]!=='--staging')throw Error('Use --staging for read-only verification.')
  if(release.tx!==tx||release.checkpoint!==473476||release.cid!==1657||release.cid!==pair.cid||
    release.owner!==pair.owner||release.network!=='Psy Staging'||sha('collection.json')!==moonPassDigest||
    sha('build/compilation_artifact.json')!==release.artifactSha256||
    release.artifactSha256!=='761b1a31664b2dbdff1b26770aec3c526680574cba7af8d5931b589878b74327')
    throw Error('Unrecognized Moon Pass deployment.')
  if(!args.length)console.log('Offline artifact and collection verified. Use --staging to check the public chain.')
  else {
    async function receipt(hash){
      const res=await fetch('https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/'+hash,
        {redirect:'error',signal:AbortSignal.timeout(20000)})
      if(!res.ok)throw Error('Staging receipt unavailable for '+hash+'.')
      return (await res.json()).data
    }
    const [data,grant,mint]=await Promise.all([tx,grantTx,settlementTx].map(receipt))
    if(data?.status!=='included'||data.tx_type!=='DeployContract'||data.owner_user_id!==pair.owner||
       data.result?.contract_id!==pair.cid||data.included_checkpoint_id!==release.checkpoint||data.content_hash!==tx)
      throw Error('Staging deployment receipt not verified.')
    await verifyPassCode(release.checkpoint)
    const state=await refreshPass(pair)
    const scope=await verifyMoonScope({...pair,cp:state.cp})
    if(scope.publicKey!==key)throw Error('Unexpected registered session key.')
    console.log(JSON.stringify({network:release.network,deployment:tx,includedAt:release.checkpoint,
      registered:true,policyFingerprint:scope.fingerprint,...state,...verifyRun(grant,mint,state)},null,2))
  }
} catch(error) {console.error(error.message);process.exitCode=1}

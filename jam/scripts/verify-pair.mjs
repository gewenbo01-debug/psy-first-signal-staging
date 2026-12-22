#!/usr/bin/env node
// Public reads only. A verified author mint controls eligibility for discovery.
import {indexedContract,pairCandidate} from '../src/community.js'
import {readPair,verifyPairCode} from '../src/pair-chain.js'

const [id,account,...extra]=process.argv.slice(2)
const valid=(v,max)=>/^[1-9][0-9]{0,9}$/.test(v)&&Number(v)<=max
try {
  if(extra.length||!valid(id,0xffffffff)||(account!==undefined&&!valid(account,2**21-1)))
    throw Error('Usage: node scripts/verify-pair.mjs CID [OWNER]')
  const cid=Number(id)
  const entry=await pairCandidate(await indexedContract(cid))
  const {uid,deployCp,game,artifactHash,codeHash}=entry
  const owner=account===undefined?uid:Number(account)
  const [,creator]=await Promise.all([verifyPairCode(entry,deployCp),readPair(entry,uid)])
  const state=owner===uid?creator:await readPair(entry,owner,creator.cp)
  if(creator.cp<deployCp||[state,creator].some(s=>s.claimed&&s.execution<deployCp))
    throw Error('Inconsistent release timeline.')
  const listed=creator.claimed
  const site='https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'
  console.log(JSON.stringify({network:'Psy Staging',title:game.title,gameId:game.id,
    deployCp,creator:uid,artifactHash,codeHash,...state,listed,
    play:site+'#pair-'+cid,community:listed?site+'#community-'+cid:null,
    receipt:state.claimed?site+'#pair-'+cid+'?owner='+owner:null},null,2))
} catch (error) {
  console.error(error.message)
  process.exitCode=1
}

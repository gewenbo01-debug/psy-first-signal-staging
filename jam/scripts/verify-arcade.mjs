#!/usr/bin/env node
// Check a release and owner independently of the wallet, relay and game page.
import {readFileSync} from 'node:fs'
import {verifyRelease} from './arcade-host.mjs'
import {openArcadeGame} from '../src/arcade-session.js'
import {parseOwner} from '../src/aster-chain.js'
try {
  const [file,uid,...flags]=process.argv.slice(2)
  if(!file||!uid||flags.length>1||(flags.length===1&&flags[0]!=='--require-mint'))
    throw Error('Usage: node scripts/verify-arcade.mjs arcade-release.json OWNER [--require-mint]')
  const owner=parseOwner(uid)
  const {release,verifiedAt}=await verifyRelease(JSON.parse(readFileSync(file,'utf8')))
  const client=await openArcadeGame(release)
  const state=await client.read(owner)
  if(state.cp<verifiedAt)throw Error('Stale checkpoint. Check again.')
  const minted=state.claimed&&state.policyMatched
  console.log(JSON.stringify({network:'Psy Staging',title:release.game.title,
    artifactHash:client.artifactHash,binding:client.binding,...state,verifiedMint:minted},null,2))
  if(!minted&&flags.includes('--require-mint'))process.exitCode=2
}catch(e){console.error(e.message);process.exitCode=1}

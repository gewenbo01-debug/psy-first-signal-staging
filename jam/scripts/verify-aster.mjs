#!/usr/bin/env node
// Public reads only. This command cannot authorize or settle a session.
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {parseArgs} from 'node:util'
import {bindingHash} from '../src/browser-compiler.js'
import {fingerprintHex,parseOwner,publicGame,readAster,verifyAsterCode} from '../src/aster-chain.js'
import {contractAt} from '../src/chain.js'

const file=path=>readFileSync(new URL('../'+path,import.meta.url))
const load=path=>JSON.parse(file(path))
const sha=path=>createHash('sha256').update(file('aster-sd/'+path)).digest('hex')
try {
  const {positionals,values}=parseArgs({allowPositionals:true,options:{fingerprint:{type:'string'}}})
  if(positionals.length>1)throw Error('Usage: node scripts/verify-aster.mjs [OWNER] [--fingerprint HEX]')
  const deployment=load('aster-sd/deployment.json')
  const {cid,creator,deployCp}=deployment
  const owner=parseOwner(positionals[0]??creator)
  const expected=values.fingerprint===undefined?null:fingerprintHex(values.fingerprint)
  const plan=load('aster-sd/plan.json')
  const game=load('examples/asters-return/game.json')
  const scene=file('examples/asters-return/scene.html').toString()
  if(plan.metadataSha256!==sha('collection.json')||plan.artifactSha256!==sha('build/compilation_artifact.json')||
      await bindingHash(game,scene)!==load('aster-sd/collection.json').binding)
    throw Error('The local release files do not match the Aster collection.')
  const state=await readAster(deployment,owner,expected)
  await verifyAsterCode(await contractAt(deployCp,cid))
  console.log(JSON.stringify({network:'Psy Staging',title:game.title,creator,deployCp,...state,
    artifactSha256:plan.artifactSha256,play:publicGame,receipt:state.claimed?publicGame+'?owner='+owner:null},null,2))
} catch(error) {console.error(error.message);process.exitCode=1}

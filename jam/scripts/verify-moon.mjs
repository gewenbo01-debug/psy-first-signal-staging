#!/usr/bin/env node
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {validateMoonReference, confirmMoonReference} from '../src/moon-reference.js'
import {MOON_CODE_SHA256} from '../src/moon-chain.js'
const file=name=>readFileSync(new URL('../'+name,import.meta.url))
const digest=data=>createHash('sha256').update(data).digest('hex')
try {
  const args=process.argv.slice(2)
  if(args.length>1||args.length===1&&args[0]!=='--staging')throw Error('Usage: node scripts/verify-moon.mjs [--staging]')
  const raw=file('receipts/moon-proof.json').toString('utf8')
  const proof=await validateMoonReference(raw)
  const artifact=file('moon-contract/build/compilation_artifact.json')
  const binary=file('moon-contract/build/contract_code.bin')
  if(digest(artifact)!==proof.artifact_sha256||digest(binary.subarray(34))!==MOON_CODE_SHA256)throw Error('Local Moon Mirror artifact mismatch.')
  console.log('Receipt and build match. Contract 1581, player '+proof.owner+', round 1, '+proof.state.catches+'/12 catches, '+proof.state.points+' points.')
  if(args.length){
    const verified=await confirmMoonReference(raw)
    console.log('Psy Staging code and both state snapshots verified. Execution '+verified.checkpoint+', inclusion '+verified.cp+'.')
  }else console.log('Offline only. Add --staging to compare with the coordinator and realm.')
} catch(error) {console.error(error.message);process.exitCode=1}

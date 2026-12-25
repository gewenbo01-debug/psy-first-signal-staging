#!/usr/bin/env node
// Offline operator tool. It never enrolls a game, signs or makes an RPC.
// Use an explicitly supplied reviewed wallet checkout, not a URL or page.
import {createHash} from 'node:crypto'
import {lstatSync,readFileSync,realpathSync,writeFileSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {compileDelegated} from '../aster-sd/compiler.js'
import {assetMetadata} from '../src/game-assets.js'
import {hashOutToHex} from '../src/poseidon.js'
const [walletArg,mode,...rest]=process.argv.slice(2)
if(!walletArg||!['--check','--write'].includes(mode)||rest.length)throw Error('Usage: node scripts/sync-hosted-registry.mjs REVIEWED_WALLET_CHECKOUT --check|--write')
const wallet=realpathSync(resolve(walletArg)),target=fileURLToPath(new URL('../src/hosted-registry.js',import.meta.url))
const source=join(wallet,'src/background/arcade-hosted-registry.js')
const safe=path=>{if(realpathSync(path)!==path||!lstatSync(path).isFile()||lstatSync(path).size>1_000_000)throw Error('Invalid reviewed input');return readFileSync(path)}
safe(source)
const {hostedReleaseIds,reviewedHostedRelease}=await import(pathToFileURL(source))
if(!Array.isArray(hostedReleaseIds)||!hostedReleaseIds.length||new Set(hostedReleaseIds).size!==hostedReleaseIds.length)throw Error('Invalid registry')
const entries=[]
for(const id of hostedReleaseIds){
  const p=reviewedHostedRelease(id)
  if(!p||p.contractId!==id||!Number.isInteger(id)||id<=0||!Number.isInteger(p.deployCp)||p.deployCp<=0||
    !/^[a-z][a-z0-9-]*$/.test(p.name)||![p.sha256,p.fingerprint,p.methodHash].every(h=>/^[a-f0-9]{64}$/.test(h))||!/^0x[a-f0-9]{64}$/.test(p.metadata))throw Error('Invalid registry pin')
  const bytes=safe(join(wallet,'cloud/releases',p.name+'.json'))
  if(createHash('sha256').update(bytes).digest('hex')!==p.sha256)throw Error('Reviewed release SHA changed')
  const r=JSON.parse(bytes)
  if(r.cid!==id||r.deployCp!==p.deployCp||r.fingerprint!==p.fingerprint)throw Error('Release identity mismatch')
  const compiled=await compileDelegated(r.game,r.html)
  if(compiled.methods.find(m=>m.name==='settle_moon_pass')?.hash!==p.methodHash||hashOutToHex(assetMetadata(compiled.metadataHash))!==p.metadata)throw Error('Release compiler mismatch')
  entries.push(Object.fromEntries(['contractId','name','sha256','deployCp','fingerprint','methodHash','metadata'].map(k=>[k,p[k]])))
}
entries.sort((a,b)=>a.contractId-b.contractId)
const text=`// Generated offline from the operator-reviewed wallet registry. Do not add page-provided entries.\nconst releases = new Map(${JSON.stringify(entries.map(p=>[p.contractId,p]),null,2)}.map(([id,p])=>[id,Object.freeze(p)]));\nexport const hostedReleaseIds=Object.freeze([...releases.keys()]);\nexport function reviewedHostedRelease(id){return releases.get(id)??null;}\n`
if(mode==='--write')writeFileSync(target,text)
else if(readFileSync(target,'utf8')!==text)throw Error('SDK and wallet hosted registry differ; review and regenerate locally')
console.log(`Verified ${entries.length} operator-reviewed entries against exact release bytes and independent game compiler`)

#!/usr/bin/env node
// Package one confirmed table-game release. Public Staging reads only.
// The SD Key policy fingerprint must come from an independent policy build.
// A contract code hash alone cannot identify a delegate's signing policy.
import {createHash} from 'node:crypto'
import {existsSync,lstatSync,mkdirSync,readFileSync,readdirSync,realpathSync,writeFileSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {compileDelegated} from '../aster-sd/compiler.js'
import {fingerprintHex,verifyAsterCode} from '../src/aster-chain.js'
import {contractAt} from '../src/chain.js'
import {stagingRead} from '../src/staging-read.js'
import {reviewedReleaseStatus} from '../src/arcade-session.js'
import {collectSdkSources} from './sdk-sources.mjs'
import {checkSeal,hostFiles} from './arcade-build-seal.mjs'

const usage='Usage: node scripts/arcade-host.mjs GAME_DIR deployment.json EMPTY_OUTPUT_DIR'
const dist=fileURLToPath(new URL('../dist/',import.meta.url))
const site='https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'
const positive=n=>Number.isSafeInteger(n)&&n>0&&n<=0xffffffff

function readInput(path){
  const stat=lstatSync(path)
  if(!stat.isFile()||stat.size>65536)throw Error('Expected a small regular file at '+path)
  return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(readFileSync(path))
}

function checkOutput(out){
  if(existsSync(out)&&(!lstatSync(out).isDirectory()||readdirSync(out).length))
    throw Error('Choose a new or empty output directory.')
}

// Check both the supplied checkpoint and the current confirmed deployment.
// None of the release's URLs or user-provided hashes select code to trust.
export async function verifyRelease({game,html,cid,deployCp,fingerprint,network}){
  if(!positive(cid)||!positive(deployCp)||(network!==undefined&&network!=='Psy Staging'))
    throw Error('Expected a confirmed Psy Staging contract ID and deployment checkpoint.')
  const release={cid,deployCp,fingerprint:fingerprintHex(fingerprint),game:structuredClone(game),html}
  const {methods,binding,artifactHash,metadataHash}=await compileDelegated(release.game,release.html)
  const plan={
    methods:Object.fromEntries(methods.map(({name,id})=>[name,id])),
    codeSha256:Object.fromEntries(methods.map(({name,hash})=>[name,hash]))
  }
  const reviewedRelease=reviewedReleaseStatus({...release,methodHash:plan.codeSha256.settle_moon_pass,metadataHash})
  if(reviewedRelease==='mismatch')throw Error('This game does not match the reviewed deployment. Do not package.')
  const response=await stagingRead('https://coordinator-stg.psy-protocol.xyz',{
    method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(12000),
    body:JSON.stringify({jsonrpc:'2.0',id:1,method:'psy_get_latest_checkpoint_id',params:[]})
  })
  const data=await response.json()
  if(!response.ok||data?.jsonrpc!=='2.0'||data.id!==1||data.error!=null||
      !positive(data.result)||data.result<deployCp)throw Error('Unconfirmed Psy Staging checkpoint.')
  const verifiedAt=data.result
  await Promise.all([...new Set([deployCp,verifiedAt])].map(async cp=>
    verifyAsterCode(await contractAt(cp,cid),plan)))
  return {release,verifiedAt,binding,artifactHash,codeSha256:plan.codeSha256,reviewedRelease}
}

// srcdoc inherits the parent's script-src in addition to its own sandbox.
// Only literal, inline script blocks are supported. Never substitute game
// text, attributes or URLs into the host. HTML parsing normalizes CR / CRLF.
export function hostPage(page,html){
  const scripts=html.replace(/\r\n?/g,'\n')
  const hashes=new Set()
  let count=0
  for(const match of scripts.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)){
    if(!/^\s*(?:type\s*=\s*(?:"(?:text\/javascript|module)"|'(?:text\/javascript|module)'))?\s*$/i.test(match[1]))
      throw Error('Use inline scene scripts without external sources or attributes.')
    hashes.add("'sha256-"+createHash('sha256').update(match[2]).digest('base64')+"'")
    count++
  }
  if(count!==(scripts.match(/<script\b/gi)??[]).length)
    throw Error('Expected complete inline scene script blocks.')
  const directive=/script-src 'self'(?: 'sha256-[A-Za-z0-9+/]{43}=')*;/
  if(!directive.test(page)||!page.includes('<head>')||!page.includes('sandbox="allow-scripts"')||!page.includes("connect-src 'self'"))
    throw Error('Check the host Content Security Policy and rebuild the SDK.')
  const scriptSources=["'self'",...hashes].join(' ')
  return page.replace(directive,'script-src '+scriptSources+';')
    .replace('<head>','<head>\n<meta name="psy-game" content="release">')
    .replace('<title>Aster’s Return · Psy Arcade</title>','<title>Psy Arcade</title>')
    .replace('Enable JavaScript to play Aster’s Return.','Enable JavaScript to play.')
    .replaceAll('href="./#games"','href="'+site+'#games"')
    .replaceAll('href="guide.html"','href="'+site+'guide.html"')
}

export async function buildHost(dir,deployment,out,build=dist){
  checkOutput(out)
  const game=JSON.parse(readInput(join(dir,'game.json')))
  const html=readInput(join(dir,'scene.html'))
  const pin=JSON.parse(readInput(deployment))
  const inputs={cid:pin?.cid,deployCp:pin?.deployCp,fingerprint:pin?.fingerprint,network:pin?.network,game,html}
  const files=new Map()
  if(!existsSync(build))throw Error('Run npm run build before packaging the host.')
  const root=realpathSync(build)
  for(const name of hostFiles){
    const file=join(root,name)
    if(!existsSync(file)||realpathSync(file)!==file||!lstatSync(file).isFile())
      throw Error('Run npm run build first. Missing or invalid host file '+name)
    files.set(name,readFileSync(file))
  }
  if(!files.get('aster.js').includes('arcade-release.json'))
    throw Error('The host bundle predates Arcade support. Run npm run build first.')
  const sdkRoot=realpathSync(fileURLToPath(new URL('../',import.meta.url)))
  const provenance=checkSeal(root,collectSdkSources(sdkRoot),files)
  files.set('aster.html',hostPage(files.get('aster.html').toString(),html))
  const {release,...verified}=await verifyRelease(inputs)
  // Prevent markup interpretation even on a misconfigured static server.
  files.set('arcade-release.json',JSON.stringify(release).replaceAll('<','\\u003c')+'\n')
  checkOutput(out)
  mkdirSync(out,{recursive:true})
  for(const folder of ['assets','src'])mkdirSync(join(out,folder))
  for(const [name,data] of files)writeFileSync(join(out,name),data,{flag:'wx'})
  return {network:'Psy Staging',game:game.id,cid:release.cid,deployCp:release.deployCp,
    fingerprint:release.fingerprint,fingerprintSource:'operator',...verified,...provenance,
    output:resolve(out),entry:'aster.html?game=release',registry:'arcade-release.json'}
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const args=process.argv.slice(2)
    if(args.length!==3||args.some(s=>!s))throw Error(usage)
    console.log(JSON.stringify(await buildHost(...args),null,2))
  }catch(error){
    console.error(error.message)
    process.exitCode=1
  }
}

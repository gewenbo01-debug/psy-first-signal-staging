#!/usr/bin/env node
// Prepare both release paths locally. Never import code from a game directory.
import {createHash, randomUUID} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import {cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync,
  realpathSync, rmSync, symlinkSync, writeFileSync} from 'node:fs'
import {homedir, tmpdir} from 'node:os'
import {basename, dirname, join, relative, resolve, sep} from 'node:path'
import {fileURLToPath} from 'node:url'
import {parseArgs} from 'node:util'
import {gunzipSync} from 'node:zlib'
import {bindingHash} from '../src/browser-compiler.js'
import {evaluate, validateEntry} from '../src/creator-rules.js'
import {encodeCircuit} from '../src/arcade-cbor.js'

const ROOT = realpathSync(fileURLToPath(new URL('../', import.meta.url)))
const PUBLIC = 'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'
const HELP = `Usage: node scripts/quickstart.mjs GAME [--work EMPTY_DIRECTORY]

GAME contains game.json and scene.html. Choose an output directory outside the SDK
and game. The default is a new folder in ~/.psy-arcade. Standard output is JSON.

This tests desktop and touch play and prepares both Staging release plans.
The preview and launcher links contain the source and winning solution.
No upload, wallet, native Psy CLI or transaction is involved.

First use: npm ci
Browser tests: python3 -m pip install playwright
If Chrome is unavailable: python3 -m playwright install chromium`

function require(ok, message) { if (!ok) throw Error(message) }
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
const json = value => JSON.stringify(value, null, 2) + '\n'
const inside = (root, path) => path === root || path.startsWith(root + sep)

// Resolve existing ancestors before creating anything, including through
// symlinks. A rerun must not leave stale results mixed with a new release.
function destination(work, game) {
  const path = resolve(work ?? join(homedir(),'.psy-arcade','quickstart-' + randomUUID()))
  let base = path
  while (!existsSync(base)) base = dirname(base)
  const out = resolve(realpathSync(base), relative(base, path))
  require(!inside(ROOT,out) && !inside(game,out),
    'Keep --work outside the SDK and game directory.')
  if (existsSync(path)) require(lstatSync(path).isDirectory() && !readdirSync(path).length,
    'Choose a new or empty --work directory.')
  return out
}

// arcade.py browser calls build.mjs, which normally replaces dist/. Run it
// against a private SDK copy. Only the requested game files go to the tester.
function testGame(scratch, game) {
  const sdk = join(scratch,'sdk')
  const work = join(scratch,'output')
  const modules = join(ROOT,'node_modules')
  require(existsSync(join(modules,'esbuild')), 'Run npm ci in the extracted Psy Arcade SDK first.')
  const folders = new Set(['assets','src','scripts','tests','tools','receipts','examples','contract',
    'duo-contract','flight-contract','moon-contract','moon-pass','aster-sd','moon-browser','pilot-companion'])
  mkdirSync(sdk,{mode:0o700})
  for (const name of readdirSync(ROOT)) {
    if (!folders.has(name) && !/^(?:package(?:-lock)?\.json|[\w.-]+\.(?:css|html|md))$/.test(name)) continue
    cpSync(join(ROOT,name), join(sdk,name), {
      recursive:true, filter:path => {
        const item = lstatSync(path)
        return (item.isFile() || item.isDirectory()) && !basename(path).startsWith('.') && basename(path)!=='__pycache__' &&
          !/(^|[_.-])(?:secrets?|keystore|credentials?|private[-_]?key|mnemonic|seed)([_.-]|$)/i.test(basename(path))
      }
    })
  }
  symlinkSync(modules,join(sdk,'node_modules'),'junction')
  const env = {TMPDIR:scratch}
  for (const key of ['HOME','PATH','LANG','PLAYWRIGHT_BROWSERS_PATH']) {
    if (process.env[key]) env[key] = process.env[key]
  }
  const child = spawnSync('python3',['-B','scripts/arcade.py','browser',game,'--work',work,'--share-preview'],
    {cwd:sdk, env, encoding:'utf8', maxBuffer:2*1024*1024, timeout:300000})
  if (child.error) throw Error('Could not run Python 3 browser tests. ' + child.error.message)
  if (child.status !== 0) {
    const message = child.stderr.trim().slice(-3000)
    throw Error(message + (message.includes('playwright') ?
      '\nInstall browser tests with python3 -m pip install playwright and python3 -m playwright install chromium.' : ''))
  }
  const result = JSON.parse(child.stdout)
  require(result.work === work && !result.opened && result.url === PUBLIC+'launch.html' &&
    result.previewImportUrl === PUBLIC+'preview.html', 'Unexpected SDK browser result.')
  const data = readFileSync(join(work,'game.psy.json'))
  const prefix = result.previewImportUrl + '#v1.'
  const compressed = result.previewUrl.slice(prefix.length)
  require(result.previewUrl.startsWith(prefix) && /^[\w-]+$/.test(compressed) &&
    gunzipSync(Buffer.from(compressed,'base64url'),{maxOutputLength:160*1024}).equals(data),
    'Preview bytes differ from the tested game.')
  return {work, data, result}
}

export async function preparePair(data, tested) {
  const source = JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data))
  require(Object.keys(source).sort().join(',')==='game,html','Expected a tested game.psy.json.')
  const {game,html} = source
  validateEntry({game,html,proof:null},true)
  const winningReplay = evaluate(game.rules,game.solution)
  require(tested.id===game.id && winningReplay.win &&
    ['moves','points','state','win'].every(k=>tested[k]===winningReplay[k]) &&
    tested.binding===await bindingHash(game,html), 'The game differs from the tested browser replay.')
  const {compilePair} = await import('../src/pair-compiler.js')
  const {artifact, artifactHash, binding, metadataHash, codeHash, methods} = await compilePair(game,html)
  const bytes = Buffer.from(JSON.stringify(artifact))
  const names = ['authorize_moon','revoke_moon','settle_game']
  const circuits = artifact.circuit_definitions
  require(binding===tested.binding && metadataHash===binding && digest(bytes)===artifactHash &&
    /^[0-9a-f]{64}$/.test(codeHash) && methods.length===3 && circuits.length===3 && methods.every((m,i)=>
      m.name===names[i] && m.name===circuits[i].name && m.id===circuits[i].method_id &&
      m.inputs===[1,1,3][i] && digest(encodeCircuit(circuits[i]))===m.hash),
    'The V3 contract does not match the tested release.')
  const plan = {version:3,status:'prepared',network:'Psy Staging',gameId:game.id,
    binding,metadataHash,artifactHash,codeHash,methods,winsRequired:2,winningReplay}
  return {plan, bytes, pairUrl:PUBLIC+'launch.html#pair='+data.toString('base64url')}
}

function handoff(result) {
  return [
    '# Psy Arcade · ' + result.id,
    'Desktop and touch browser tests passed. The winning replay scored ' + result.points + ' points.',
    '[Play the preview](' + result.previewUrl + ') · [Import a file](' + result.previewImportUrl + ')',
    'The preview and V3 launcher links contain the game source and winning solution. If a link is shortened, use [game.psy.json](./game.psy.json).',
    '## Review the two-win NFT release',
    '[Open the V3 launcher](' + result.pairUrl + ')',
    'Review [pair-plan.json](./pair-plan.json) and [the compiled artifact](./pair-artifact.json) before signing. Compare the hashes with the launcher.',
    'Both plans are unsigned. Quickstart sends no transaction and does not change the listing status. A Staging release requires the developer’s own wallet.',
    '## Other files',
    '- [Desktop screenshot](./browser/desktop.png) and [touch screenshot](./browser/mobile.png)',
    '- [Standard V2 launcher](./launch.html) and [single-round plan](./contract-plan.json)',
    '- [Machine-readable results](./quickstart.json)',
    ''
  ].join('\n\n')
}

export async function quickstart(directory, work) {
  require(lstatSync(directory).isDirectory(), 'Choose a game directory.')
  const game = realpathSync(directory)
  const target = destination(work, game)
  const tmp = realpathSync(tmpdir())
  require(!inside(ROOT,tmp) && !inside(game,tmp),'Set TMPDIR outside the SDK and game.')
  const scratch = mkdtempSync(join(tmp,'psy-quickstart-'))
  try {
    const {work:prepared, data, result:v2} = testGame(scratch,game)
    const {plan,bytes,pairUrl} = await preparePair(data,v2)
    const path = name => join(target,name)
    const result = {...v2, status:'prepared', work:target,
      package:path('game.psy.json'), launcher:path('launch.html'), previewFile:path('preview.md'),
      contractPlan:path('contract-plan.json'), pairUrl, pairPlan:path('pair-plan.json'),
      pairArtifact:path('pair-artifact.json'), pair:plan,
      browserTests:{desktop:'passed',mobile:'passed',checks:['win','loss','replay','exit']},
      screenshots:{desktop:path('browser/desktop.png'),mobile:path('browser/mobile.png')},
      handoff:path('README.md'), results:path('quickstart.json')}
    const write = (name, content) => writeFileSync(join(prepared,name), content, {flag:'wx',mode:0o600})
    write('pair-plan.json',json(plan))
    write('pair-artifact.json',bytes)
    write('README.md',handoff(result))
    write('quickstart.json',json(result))
    for (const name of ['desktop','mobile']) require(
      lstatSync(join(prepared,'browser',name+'.png')).isFile(), 'Missing browser screenshot.')
    mkdirSync(target,{recursive:true,mode:0o700})
    require(lstatSync(target).isDirectory() && !readdirSync(target).length, 'Output directory changed.')
    cpSync(prepared,target,{recursive:true,force:false,errorOnExist:true})
    return result
  } finally {
    rmSync(scratch,{recursive:true,force:true})
  }
}

if (process.argv[1] && existsSync(process.argv[1]) && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const {values,positionals} = parseArgs({allowPositionals:true,options:{
      work:{type:'string'}, help:{type:'boolean',short:'h'}
    }})
    if (values.help) console.log(HELP)
    else {
      require(positionals.length===1, HELP)
      console.error('Testing both browser layouts. Preview and launch links contain the source and solution.')
      const result = await quickstart(positionals[0], values.work)
      console.error('Open ' + result.handoff + ' for the preview, launch links and test results.')
      console.log(JSON.stringify(result))
    }
  } catch (error) {
    console.error('Quickstart stopped. ' + error.message)
    process.exitCode = 1
  }
}

// Offline build. Inputs are data only. This script has no wallet or signing path.
import {readFileSync, writeFileSync, mkdirSync, readdirSync, lstatSync, existsSync} from 'node:fs'
import {dirname, join, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {compileDelegated} from './compiler.js'
import {encodeCircuit} from '../src/arcade-cbor.js'
import {binary} from '../src/pair-compiler.js'

const here=dirname(fileURLToPath(import.meta.url))
const [dir,out]=process.argv.slice(2)
if(!dir||!out||process.argv.length!==4)throw Error('Usage: node aster-sd/generate.mjs GAME_DIR EMPTY_OUTPUT_DIR')
if(existsSync(out)&&(!lstatSync(out).isDirectory()||readdirSync(out).length))throw Error('Choose a new or empty output directory.')
for(const name of ['game.json','scene.html']){
  const st=lstatSync(join(dir,name))
  if(!st.isFile()||st.size>65536)throw Error('Expected a small regular file for '+name)
}
const game=JSON.parse(readFileSync(join(dir,'game.json'),'utf8'))
const html=readFileSync(join(dir,'scene.html'),'utf8')
const {collection,artifact,methods,binding,metadataHash,artifactHash,codeHash}=await compileDelegated(game,html)
const words=metadataHash.match(/.{8}/g).map(x=>parseInt(x,16))
const plan={
  artifactSha256:artifactHash,contractCodeSha256:codeHash,metadataSha256:metadataHash,
  methods:Object.fromEntries(methods.map(({name,id})=>[name,id])),
  codeSha256:Object.fromEntries(methods.map(({name,hash})=>[name,hash]))
}

// Each turn has a dense table of reachable states. Four columns keep invalid
// actions inside array bounds while the VM evaluates the assertions.
function scorer({start,actions,table,turns,target}){
  let states=[start]
  const lines=[]
  for(let i=0;i<turns;i++){
    const rows=states.map(state=>table[state].slice(1))
    states=[...new Set(rows.flat().map(([dest])=>dest))].sort((a,b)=>a-b)
    const targets=Array(4*rows.length).fill(0),gains=targets.slice()
    rows.forEach((row,j)=>row.forEach(([dest,points],k)=>{
      targets[4*j+k+1]=states.indexOf(dest)
      gains[4*j+k+1]=points
    }))
    lines.push(`
    let action${i} = bits[${2*i}] + 2 * bits[${2*i+1}];
    assert(action${i} > 0 && action${i} <= ${actions}, "invalid action");
    let index${i} = state * 4 + action${i};
    let targets${i}: [Felt; ${targets.length}] = [${targets.join(', ')}];
    let gains${i}: [Felt; ${gains.length}] = [${gains.join(', ')}];
    points += gains${i}[index${i}];
    state = targets${i}[index${i}];`)
  }
  return `// Two bits per turn, least significant first. A timeout cannot count as a move.
fn score_run(moves: Felt) -> Felt {
    let fits = moves < ${4**turns};
    assert(fits, "extra turn data");
    let bits = split_bits(moves * (fits as Felt), ${2*turns});
    let mut state: Felt = 0;
    let mut points: Felt = 0;
${lines.join('\n')}
    assert(points >= ${target}, "winning replay required");
    points
}`
}

const template=readFileSync(join(here,'../moon-pass/main.psy'),'utf8')
const scoring=/\/\/ Same twelve waves[\s\S]*?\n\}/
const commitment=/let metadata = hash_two_to_one\(.*\);/
if(!scoring.test(template)||!commitment.test(template))throw Error('Unsupported grant template')
const source=template.replace('// Moon Pass,','// Delegated Arcade,')
  .replaceAll('MoonPass','DelegatedArcade')
  .replaceAll('MoonGrant','ArcadeGrant')
  .replaceAll('MoonMinted','ArcadeMinted')
  .replace(scoring,scorer(game.rules))
  .replace(commitment,`let metadata = hash_two_to_one([${words.slice(0,4).join(', ')}], [${words.slice(4).join(', ')}]);`)
mkdirSync(out,{recursive:true})
mkdirSync(join(out,'build'))
const save=(name,data)=>writeFileSync(join(out,name),data,{flag:'wx'})
save('collection.json',collection)
save('main.psy',source)
save('plan.json',JSON.stringify(plan,null,2)+'\n')
save('build/abi.json',JSON.stringify(artifact.abi,null,2))
save('build/compilation_artifact.json',JSON.stringify(artifact))
save('build/circuit_defs.json',JSON.stringify(artifact.circuit_definitions))
save('build/contract_code.bin',binary(artifact.circuit_definitions,artifact.circuit_definitions.map(encodeCircuit)))
// Bind the wallet review page to this particular artifact. Never inject
// user-provided names, game HTML or source text into the trusted deployer.
const launcher=readFileSync(join(here,'deploy.html'),'utf8')
  .replaceAll('Aster’s Return','SD Key game')
  .replace(/const pin='[0-9a-f]{64}'/,"const pin='"+artifactHash+"'")
  .replace('<img src="../assets/psy-wordmark.svg" alt="Psy">','<b>Psy</b>')
if(!launcher.includes("const pin='"+artifactHash+"'"))throw Error('Missing contract pin')
save('deploy.html',launcher)
console.log(JSON.stringify({game:game.id,binding,...plan,output:resolve(out)}))

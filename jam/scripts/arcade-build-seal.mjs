// A local freshness seal, not a release signature or a governance decision.
// Hash only the SDK's explicit source list. No absolute paths, timestamps, working-directory
// traversal or secrets. Host assets and both distribution archives are bound independently.
import {createHash} from 'node:crypto';
import {existsSync,lstatSync,readFileSync,realpathSync} from 'node:fs';
import {join} from 'node:path';
export const hostFiles=Object.freeze(['aster.html','aster.js','aster.css','assets/ghost.png','assets/psy-wordmark.svg',
  ...['archivo','mono','space'].flatMap(name=>['assets/'+name+'.woff2','assets/'+name+'.LICENSE.txt']),
  'src/poseidon.LICENSE.txt']);
export const archiveFiles=Object.freeze(['sky-relay.zip','agent-starter.zip']);
export const sealName='arcade-build-seal.json';
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
export function sourceSeal(project){
  if(!(project instanceof Map)||!project.size)throw Error('Empty SDK source manifest')
  return digest(JSON.stringify([...project.keys()].sort().map(name=>[name,digest(project.get(name))])))
}
export function buildSeal(project,artifacts){
  const names=[...hostFiles,...archiveFiles].sort()
  return Buffer.from(JSON.stringify({schema:'psy.arcade.local-build.v1',sourceSha256:sourceSeal(project),
    artifacts:names.map(name=>{if(!artifacts.has(name))throw Error('Missing required build output: '+name);
      return [name,digest(artifacts.get(name))]})})+'\n')
}
function readSmall(root,name,limit){
  const f=join(root,name)
  if(!existsSync(f)||realpathSync(f)!==f)throw Error('Missing or invalid '+name+'. Run npm run build first.')
  const s=lstatSync(f)
  if(!s.isFile()||s.size===0||s.size>limit)throw Error('Invalid '+name+'. Run npm run build first.')
  return readFileSync(f)
}
export function checkSeal(root,project,host){
  root=realpathSync(root)
  const recorded=readSmall(root,sealName,8192), artifacts=new Map(host)
  for(const n of archiveFiles)artifacts.set(n,readSmall(root,n,32*1024*1024))
  const current=buildSeal(project,artifacts)
  if(!recorded.equals(current))throw Error('Stale or mixed host build: SDK source, host assets, or distribution ZIP changed. Run npm run build first.')
  return {sourceSha256:JSON.parse(current).sourceSha256,buildSealSha256:digest(recorded)}
}

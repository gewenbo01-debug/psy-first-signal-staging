import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdirSync,mkdtempSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname,join} from 'node:path'
import {archiveFiles,buildSeal,checkSeal,hostFiles,sealName,sourceSeal} from '../scripts/arcade-build-seal.mjs'
const src=new Map([['src/aster-ui.js',Buffer.from('release v2')],['package-lock.json',Buffer.from('test lock')]])
const outputs=new Map([...hostFiles,...archiveFiles].map(n=>[n,Buffer.from(n)]))
function env(t){
  const dir=mkdtempSync(join(tmpdir(),'psy-build-gate-'));t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const write=(n,b)=>{mkdirSync(dirname(join(dir,n)),{recursive:true});writeFileSync(join(dir,n),b)}
  for(const [n,b] of outputs)write(n,b)
  return {dir,write,host:new Map(hostFiles.map(n=>[n,outputs.get(n)]))}
}
test('canonical local seal is insensitive to traversal order and binds the lock',()=>{
  assert.equal(sourceSeal(src),sourceSeal(new Map([...src].reverse())))
  assert.notEqual(sourceSeal(src),sourceSeal(new Map([...src,['package-lock.json',Buffer.from('new')]])))
})
test('pre-seal dist is not accepted just for containing the release marker',t=>{
  const {dir,host}=env(t);host.set('aster.js',Buffer.from('arcade-release.json'))
  assert.throws(()=>checkSeal(dir,src,host),/Run npm run build/)
})
test('fresh dist checked against current source; reject older source even with intact output',t=>{
  const {dir,write,host}=env(t);write(sealName,buildSeal(src,outputs))
  assert.equal(checkSeal(dir,src,host).sourceSha256,sourceSeal(src))
  assert.throws(()=>checkSeal(dir,new Map([...src,['src/aster-ui.js',Buffer.from('different')]]),host),/Stale or mixed/)
})
test('mixed host asset or either distribution archive is independently rejected',t=>{
  const {dir,write,host}=env(t);write(sealName,buildSeal(src,outputs))
  const before=Buffer.from('changed')
  for(const n of hostFiles){const bad=new Map(host);bad.set(n,before);assert.throws(()=>checkSeal(dir,src,bad),/Stale or mixed/)}
  for(const n of archiveFiles){write(n,before);assert.throws(()=>checkSeal(dir,src,host),/Stale or mixed/);write(n,outputs.get(n))}
})

import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {openArcadeGame,reservePendingIntent} from '../src/arcade-session.js'

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
for(const [example,dir] of [['asters-return','aster'],['moon-mirror','moon']]){
  test(example+' only reuses identical validated release data',async t=>{
    const release={
      ...JSON.parse(read(dir+'-sd/deployment.json')),
      game:JSON.parse(read('examples/'+example+'/game.json')),
      html:read('examples/'+example+'/scene.html')
    }
    const first=await openArcadeGame(release)
    assert.equal(first.reviewedRelease,'exact')
    assert.ok(Object.isFrozen(first))
    const digest=t.mock.method(crypto.subtle,'digest')
    assert.equal((await openArcadeGame(structuredClone(release))).binding,first.binding)
    assert.equal(digest.mock.callCount(),0)
    await assert.rejects(openArcadeGame({...release,network:'Mainnet'}))
    await assert.rejects(openArcadeGame({...release,game:{...release.game,extra:undefined}}))
    assert.equal((await openArcadeGame({...release,html:release.html+' '})).reviewedRelease,'mismatch')
    assert.ok(digest.mock.callCount()>0)
    await openArcadeGame(release)
    release.game.title+='!'
    assert.equal((await openArcadeGame(release)).reviewedRelease,'mismatch')
    assert.equal(first.reviewedRelease,'exact')
  })
}

test('a reservation cannot overwrite a marker created during serialization',t=>{
  const store=new Map()
  const previous=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  t.after(()=>previous?Object.defineProperty(globalThis,'localStorage',previous):delete globalThis.localStorage)
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)
  }})
  const intent={toJSON(){store.set('owner','newer');return {action:'grant'}}}
  assert.throws(()=>reservePendingIntent('owner',intent),/Do not submit/)
  assert.equal(store.get('owner'),'newer')
})

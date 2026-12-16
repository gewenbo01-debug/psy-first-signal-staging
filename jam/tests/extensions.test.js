import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync, writeFileSync, readFileSync, rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {createGame} from '../scripts/new-game.mjs'
import {validateCatalog, catalog} from '../src/library.js'
test('the creator tool registers playable games without replacing existing source',async t=>{
  const dir=mkdtempSync(join(tmpdir(),'psy-extension-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const list=join(dir,'extensions.js')
  writeFileSync(list,'export const extensions = [\n]\n')
  writeFileSync(join(dir,'package.json'),'{"type":"module"}')
  for (const id of ['../steal', 'New Game', 'studio', 'playtest', 'games', 'rush', 'pulse','two-pilots', 'dock']) {
    assert.throws(()=>createGame(id,dir))
  }
  const id='fixture-'+Date.now()
  createGame(id,dir)
  createGame(id+'-b',dir)
  const {extensions}=await import(list)
  assert.equal(extensions.length,2)
  validateCatalog([...catalog,...extensions])
  const before=readFileSync(list,'utf8')
  assert.throws(()=>createGame(id,dir))
  assert.equal(readFileSync(list,'utf8'),before)
})

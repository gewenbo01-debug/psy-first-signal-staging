import test from 'node:test'
import assert from 'node:assert/strict'
import {gzipSync,gunzipSync} from 'node:zlib'
import {readPackage,maxBytes} from '../src/browser-release.js'
import {launchHash,previewHash,readPreview} from '../src/preview-link.js'

const demo={game:{id:'sun-pot',title:'Sun Pot ☀',pitch:'Bloom in two turns.',
  genre:'Strategy',crew:'Ghost',buttons:['Gather','Bloom'],
  rules:{turns:2,actions:2,start:0,target:4,table:[[[0,0],[1,0],[0,0]],[[1,0],[1,0],[0,4]]]},
  solution:[1,2]},html:'<p>星 ☀</p>'}
// Python 3.13 gzip.compress(json.dumps(demo, ensure_ascii=False, sort_keys=True,
// separators=(',', ':')).encode(), compresslevel=9, mtime=0), unpadded base64url.
const python='#v1.H4sIAAAAAAAC_zWOvQrCMBSFXyXcOWoVpyIOLq6CY-gQa2gDaVKSG0RE8DHcfDcHn8OTokty75fzkxt1ejBU3-iUmYNPVCvaa-5NJEk7F8JAjaQ2mgvVtO9DYvDO-AgTHTlqNt0VyJ6xp-xnYyiK0XLbg0wJwnrBlyA4R5_meI3ZmVRKdct2Kl1JSqwjU11JYn1yiFdKVbJqpFpOZ5lx_bY_WzeAcMTOwLzGWEoQeEdicLnkI2opV0Vm2U3_zl4cAov380HQ9Tw40M24_TxfBW4W45buX0NSBBIcAQAA'
const hash=bytes=>'#v1.'+bytes.toString('base64url')
const compressed=text=>hash(gzipSync(text))
const reject=fragment=>assert.rejects(readPreview(fragment),/Invalid or incomplete preview link/)

test('Python and browser previews preserve the Unicode source and hand it off to the legacy launcher',async t=>{
  t.mock.method(globalThis,'fetch',()=>assert.fail('No upload during preview'))
  assert.deepEqual(await readPreview(python),demo)
  const fragment=await previewHash(demo)
  assert.match(fragment,/^#v1\.[A-Za-z0-9_-]+$/)
  const bytes=gunzipSync(Buffer.from(fragment.slice(4),'base64url'))
  assert.deepEqual(readPackage(bytes.toString()),demo)
  const source=await readPreview(fragment)
  assert.deepEqual(source,demo)
  const launch=launchHash(source)
  assert.match(launch,/^#game=[A-Za-z0-9_-]+$/)
  assert.deepEqual(Buffer.from(launch.slice(6),'base64url'),bytes)
  assert.equal(globalThis.fetch.mock.callCount(),0)
})

test('large scenes spanning many chunks preserve all bytes through both paths',async()=>{
  const data={...demo,html:Buffer.from(Array.from({length:36864},(_,i)=>(i*31+(i>>6))%251)).toString('base64')}
  assert.equal(data.html.length,49152)
  const fragment=await previewHash(data)
  assert.ok(fragment.length>2048)
  assert.deepEqual(await readPreview(fragment),data)
  assert.deepEqual(readPackage(Buffer.from(launchHash(data).slice(6),'base64url').toString()),data)
})

test('unsupported versions, padding, alternate pad bits and damaged data fail cleanly',async()=>{
  for(const fragment of [null,{},'',python.slice(1),python.replace('v1','v2'),'#v1.','#v1.a',
    '#v1.'+'x'.repeat(220*1024),python+'=',python+'\n',python.replace('_','/'),
    python+'?x=1',python.slice(0,-3),launchHash(demo),hash(Buffer.from(JSON.stringify(demo)))])
    await reject(fragment)
  const bytes=Buffer.from(python.slice(4),'base64url')
  bytes[bytes.length-8]^=1
  await reject(hash(bytes))
  const malformed=Buffer.from(JSON.stringify(demo))
  malformed[malformed.indexOf('星')]=0xff
  await reject(compressed(malformed))
  // atob accepts this spelling although its final bits are nonzero.
  const source=JSON.stringify(demo)
  const canonical=[source,source+' '].map(s=>hash(gzipSync(s,{level:0}))).find(f=>f.length%4)
  const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
  const alternate=canonical.slice(0,-1)+alphabet[alphabet.indexOf(canonical.at(-1))+1]
  assert.deepEqual(await readPreview(canonical),demo)
  assert.deepEqual(Buffer.from(alternate.slice(4),'base64url'),Buffer.from(canonical.slice(4),'base64url'))
  await reject(alternate)
})

test('launcher and preview reject extra privileges, losing solutions and invalid scenes',async()=>{
  for(const bad of [{...demo,proof:null},{...demo,wallet:42},{...demo,html:''},
    {...demo,html:'x'.repeat(49153)},{...demo,game:{...demo.game,solution:[2,2]}},
    {...demo,game:{...demo.game,uid:42}}]){
    assert.throws(()=>launchHash(bad))
    await assert.rejects(previewHash(bad))
    await reject(compressed(JSON.stringify(bad)))
  }
})

test('both the declared size and actual streamed bytes are bounded before parsing',async()=>{
  const source=JSON.stringify(demo)
  const text=source+' '.repeat(maxBytes-Buffer.byteLength(source))
  assert.deepEqual(await readPreview(compressed(text)),demo)
  await reject(compressed(text+' '))
  const forged=gzipSync(text.repeat(8))
  forged.writeUInt32LE(maxBytes,forged.length-4)
  await reject(hash(forged))
  await reject(hash(Buffer.concat([gzipSync(text),gzipSync(' ')])))
})

import {maxBytes,readPackage} from './browser-release.js'

// Only the same two fields accepted by the launcher travel in a link.
// Leave room for gzip framing and stored blocks on incompressible input.
const prefix='#v1.'
// The copy action must also work from a local SDK server. Keep its address,
// query parameters and session data out of the link sent to another device.
export const playtestURL=hash=>'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/preview.html'+hash
const gzipLimit=maxBytes+1024
const invalid='Invalid or incomplete preview link. Open game.psy.json instead.'

function pack(data){
  if(!data||Object.keys(data).sort().join(',')!=='game,html')throw Error('Expected game.psy.json.')
  const text=JSON.stringify(data)
  readPackage(text)
  return new TextEncoder().encode(text)
}

function base64url(bytes){
  let binary=''
  for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192))
  return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
}

// Feeding the inflater small chunks bounds how much output it can queue
// before the reader checks the limit, even for a forged gzip length.
async function transform(input,codec,limit){
  let offset=0
  const stream=new ReadableStream({
    pull(controller){
      if(offset>=input.length)return controller.close()
      controller.enqueue(input.subarray(offset,offset+1024))
      offset+=1024
    }
  })
  const reader=stream.pipeThrough(codec).getReader()
  const result=new Uint8Array(limit)
  let size=0
  try{
    for(;;){
      const {value,done}=await reader.read()
      if(done)return result.subarray(0,size)
      if(value.byteLength>limit-size){
        await reader.cancel()
        throw Error(invalid)
      }
      result.set(value,size)
      size+=value.byteLength
    }
  }finally{
    reader.releaseLock()
  }
}

export async function readPreview(hash){
  if(typeof DecompressionStream!=='function')throw Error('Open game.psy.json or use a browser with gzip support.')
  try{
    if(typeof hash!=='string'||hash.length>prefix.length+Math.ceil(gzipLimit*4/3)||
      !hash.startsWith(prefix))throw Error(invalid)
    const token=hash.slice(prefix.length)
    if(!/^[A-Za-z0-9_-]+$/.test(token)||token.length%4===1)throw Error(invalid)
    const binary=atob(token.replace(/-/g,'+').replace(/_/g,'/'))
    const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0))
    // Re-encoding also rejects alternate spellings with nonzero pad bits.
    if(bytes.length<18||base64url(bytes)!==token)throw Error(invalid)
    const size=new DataView(bytes.buffer).getUint32(bytes.length-4,true)
    if(!size||size>maxBytes)throw Error(invalid)
    const json=await transform(bytes,new DecompressionStream('gzip'),size)
    if(json.length!==size)throw Error(invalid)
    return readPackage(new TextDecoder('utf-8',{fatal:true}).decode(json))
  }catch{
    // Do not echo a parser error containing part of an untrusted scene.
    throw Error(invalid)
  }
}

export async function previewHash(data){
  const bytes=pack(data)
  if(typeof CompressionStream!=='function')throw Error('Share game.psy.json or use a browser with gzip support.')
  return prefix+base64url(await transform(bytes,new CompressionStream('gzip'),gzipLimit))
}

export function launchHash(data){
  return '#game='+base64url(pack(data))
}

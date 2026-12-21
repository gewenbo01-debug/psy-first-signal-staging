import { validId,validateEntry,validateListing } from './creator-rules.js'
import { sha256 } from './creator-chain.js'
import { mountRelease } from './social.js'

const reserved=new Set(['daily','match','tiebreaker','passport','star-circuit','community','games','studio','hangar','rush','playtest','mint','two-pilots','relay-link','home','flight','index','moon-mirror','constructor','prototype'])
export const creatorId=id=>validId(id)&&!reserved.has(id)&&!/^community-[0-9]+$/.test(id)

async function read(name,limit) {
  const res=await fetch('./games/'+name+'.json',{cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(15000)})
  if (!res.ok) throw Error('Missing game data.')
  const bytes=await res.arrayBuffer()
  if(bytes.byteLength>limit)throw Error('Game data too large.')
  return bytes
}
const parse=bytes=>JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes))
export async function decodeGame(item,bytes,preview=false) {
  validateListing(item)
  const hash=await sha256(bytes)
  if(hash!==item.sha256)throw Error('Game digest mismatch.')
  const entry=validateEntry(parse(bytes),preview)
  if(['id','title','pitch','crew','genre'].some(k=>item[k]!==entry.game[k])||item.max!==entry.game.rules.turns*999)
    throw Error('Game listing mismatch.')
  return entry
}
function mount(item,opts) {
  let closed=false,cleanup
  const {root,exit}=opts
  root.textContent='Loading '+item.title+'…'
  read(item.id,262144).then(bytes=>decodeGame(item,bytes,['127.0.0.1','localhost'].includes(location.hostname)))
    .then(entry=>{if(!closed){root.replaceChildren();cleanup=mountRelease(entry,opts)}})
    .catch(()=>{
      if(closed)return
      const back=document.createElement('button')
      back.textContent='Back to games'
      back.className='primary'
      back.onclick=exit
      root.replaceChildren('Unable to verify this game. Please reload and try again. ',back)
    })
  return ()=>{closed=true;cleanup?.()}
}
export async function loadCuratedSource(id) {
  const listing=(await loadCreatorGames([])).find(game=>game.id===id)
  if(!listing)throw Error('Unavailable source.')
  const {mount,...item}=listing
  return decodeGame(item,await read(id,262144))
}
export async function loadCreatorGames(builtins){
  if(location.protocol==='file:') return []
  const rows=parse(await read('index',1048576))
  const used=new Set(builtins.map(g=>g.id)),games=[]
  for(const item of rows){
    try{validateListing(item)}catch{continue}
    if(creatorId(item.id)&&!used.has(item.id)){
      used.add(item.id)
      games.push({...item,mount:opts=>mount(item,opts)})
    }
  }
  return games
}

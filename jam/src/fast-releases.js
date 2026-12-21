// Only these three built-in, previously verified public releases may play
// offline. The pin covers every byte of the game, HTML and complete receipt.
// Staging verification at checkpoint 464123 used the public index, code at
// deploy/execution/inclusion/head, and the state on both sides of inclusion.
import {savedGames} from './fast-games.js'
import {sha256} from './creator-chain.js'
import {validateEntry} from './creator-rules.js'

const pins = {
  1583: {uid:994800, deploy:415931, cp:415950, sha:'21a6d2bb43b748bf42a5174208e7181075893fd0c6eaf731331d7a9a8a5bd9c3'},
  1584: {uid:994800, deploy:416587, cp:416642, sha:'148b3707c76b30790b536078f5da6c4fbe36b6d67037cdddada18d6c192be0aa'},
  1636: {uid:994800, deploy:462857, cp:462888, sha:'44f641fd999d4bad6369f3d6a972a657d517c47f960e81e3f5fc504cbd4140af'}
}

export const savedIds = /* @__PURE__ */ Object.freeze([1636,1584,1583])

export async function readSnapshot(cid,raw=savedGames[cid]){
  const pin=pins[cid]
  if(!savedIds.includes(cid)||typeof raw!=='string'||
     await sha256(new TextEncoder().encode(raw))!==pin.sha)throw Error('Unknown saved game.')
  const entry=validateEntry(JSON.parse(raw))
  const p=entry.proof
  if(p.cid!==cid||p.uid!==pin.uid||p.deployCp!==pin.deploy||p.cp!==pin.cp)
    throw Error('Mismatched saved release.')
  return entry
}

// Only the checkpoint number can come from local storage. Every hint must
// still pass the complete two-checkpoint and deployed-code checks each time.
const storageKey='psy-arcade:stg:first-round-hints:v1'
export const releaseKey = p => [p.cid,p.uid,p.deployCp,p.binding,p.codeHash].join(':')
function savedHints(){
  try{
    const raw=window.localStorage.getItem(storageKey)
    if(raw&&raw.length<=16384){
      const rows=JSON.parse(raw)
      if(Array.isArray(rows))return rows.slice(0,48).filter(r=>Array.isArray(r)&&
        typeof r[0]==='string'&&r[0].length<180&&Number.isSafeInteger(r[1])&&r.length===2)
    }
  }catch{}
  return []
}
export function checkpointHint(p){
  const pin=pins[p.cid]
  if(pin&&pin.uid===p.uid&&pin.deploy===p.deployCp)return pin.cp
  const key=releaseKey(p)
  return savedHints().find(row=>row[0]===key)?.[1]
}
export function rememberCheckpoint(p){
  if(typeof window==='undefined'||checkpointHint(p)===p.cp)return
  const key=releaseKey(p)
  const rows=[[key,p.cp],...savedHints().filter(row=>row[0]!==key).slice(0,47)]
  try{window.localStorage.setItem(storageKey,JSON.stringify(rows))}catch{}
}

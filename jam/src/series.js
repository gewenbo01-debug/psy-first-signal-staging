// Async scorecards are local to this browser. A return link counts only
// when the earlier path matches one the browser actually completed.
import {makeMatch,readMatch,matchResult} from './circuit.js'
const key='psy-arcade:circuit:scorecards:v1'
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)

function load(profile){
  try{
    const raw=profile.read(key)
    if(raw?.length<=8192){
      const data=JSON.parse(raw)
      if(Array.isArray(data))return data.slice(0,30).map(readMatch).filter(Boolean)
    }
  }catch{}
  return []
}
function keep(profile,card){
  const others=load(profile).filter(m=>m.mode!==card.mode||m.seed!==card.seed)
  const list=[card,...others].slice(0,30)
  profile.write(key,JSON.stringify(list.map(makeMatch)))
}
export function saveSeries(profile,hash){
  const card=readMatch(hash)
  if(card)keep(profile,card)
}
export function receiveSeries(profile,invite){
  if(!invite?.prior)return null
  const saved=load(profile).find(m=>m.mode===invite.mode&&m.seed===invite.seed)
  if(!saved||!same(saved.runs,invite.prior))return null
  if(!same(saved.prior,invite.runs))keep(profile,{...saved,prior:invite.runs})
  return matchResult(saved.seed,saved.runs,invite.runs)
}
export function seriesHistory(profile){
  const played=load(profile).filter(m=>m.prior)
  const summary={win:0,tie:0,loss:0}
  const items=played.map(card=>{
    const result=matchResult(card.seed,card.runs,card.prior)
    summary[result.outcome]++
    const hash=makeMatch({mode:card.mode,seed:card.seed,runs:card.prior,prior:card.runs})
    return {hash,mode:card.mode,...result}
  })
  return {items,summary}
}

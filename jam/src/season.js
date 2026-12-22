// Practice missions. One immutable result per game per UTC date, shared by
// local profiles in the same browser. No wallet, award, XP or chain imports.
import {dayKey} from './rush.js'

const prefix='psy-arcade:season:v1:s1:'
const dayMs=86400000
const names=['Lyra','Orion','Draco','Cygnus','Phoenix','Aquila','Vela']
// scripts/build.mjs disables Moon Mirror in the blank creator starter.
const hasMoonMirror=true
const timings=[
  ['pulse','Pulse Lab','pulse',500,[150,200,250]],
  ['moon-mirror','Moon Mirror','moon-mirror',1500,[300,400,500]]
]
const featured=[
  ['community-1584','Starweave','starweave',13,[8,9,10]],
  ['community-1636','Starweave Sprint','remix',13,[8,10,11]],
  ['community-1583','Duskseed','duskseed',19,[9,11,13]]
]
const mod=(value,n)=>(value%n+n)%n
const midnight=day=>Date.parse(day+'T00:00:00Z')
const weekday=day=>mod(midnight(day)/dayMs+3,7)
const resultKey=(day,id)=>prefix+day+':'+id

// One daily board, one timing game and one Community game. The latter two
// change every day. A patch goal can be lower than a game's full win target.
export function dailyMissions(now=Date.now()){
  const day=dayKey(now), n=midnight(day)/dayMs
  const goal=(games)=>{
    const [id,title,art,max,targets]=games[mod(n,games.length)]
    const target=targets[mod(Math.floor(n/games.length),targets.length)]
    return {id,title,art,href:'#'+id,target,max,goal:'Score '+target+'+ points'}
  }
  return [
    {id:'star-circuit',title:'Star Circuit',art:'circuit',href:'#daily',target:6,max:54,goal:'Finish a board'},
    goal(hasMoonMirror?timings:timings.slice(0,1)),
    goal(featured)
  ]
}

function validScore(value,mission){
  return Number.isSafeInteger(value)&&value>=mission.target&&value<=mission.max
}
function earned(profile,day,mission){
  const raw=profile.read(resultKey(day,mission.id))
  return typeof raw==='string' && /^[1-9]\d{0,3}$/.test(raw) && validScore(Number(raw),mission)
}

// Called only after the host finishes a round. Independent keys prevent
// concurrent tabs from overwriting different missions or counting one twice.
export function recordMission(gameId,points,profile,now=Date.now()){
  try{
    const day=dayKey(now)
    const mission=dailyMissions(now).find(item=>item.id===gameId)
    if(!mission||!validScore(points,mission)||earned(profile,day,mission))return false
    profile.write(resultKey(day,gameId),String(points))
    return true
  }catch{
    // Optional practice records must not interrupt the game's own results.
    return false
  }
}

export function readSeason(profile,now=Date.now()){
  const day=dayKey(now)
  const patch=weekday(day)
  const monday=dayKey(midnight(day)-patch*dayMs)
  const patches=names.map((name,i)=>({name,today:i===patch,count:0}))
  const missions=dailyMissions(now).map(m=>({...m,done:earned(profile,day,m)}))
  const dates=new Set([day])
  for(const key of profile.keys(prefix)){
    const date=key.slice(prefix.length,prefix.length+10)
    if(key[prefix.length+10]!==':'||!/^\d{4}-\d{2}-\d{2}$/.test(date)||date>day)continue
    const ms=midnight(date)
    if(Number.isFinite(ms)&&dayKey(ms)===date)dates.add(date)
  }
  const history=[]
  let weekTotal=0,seasonTotal=0,completeDays=0
  for(const date of [...dates].sort().reverse()){
    const done=date===day?missions.filter(m=>m.done).length:
      dailyMissions(midnight(date)).filter(m=>earned(profile,date,m)).length
    if(!done)continue
    const reward=patches[weekday(date)]
    if(done===3){
      reward.count++
      completeDays++
    }
    if(date>=monday)weekTotal+=done
    seasonTotal+=done
    history.push({date,done,patch:done===3?reward.name:null})
  }
  return {day,missions,count:missions.filter(m=>m.done).length,patch:patches[patch].name,patches,
    collected:patches.filter(p=>p.count>0).length,completeDays,weekTotal,seasonTotal,history,
    saved:profile.persisted()}
}

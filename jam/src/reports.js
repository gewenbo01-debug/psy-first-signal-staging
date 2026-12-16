import {createStudy, studyStatus} from './study.js'
import {summarize, validateReport} from './cohorts.js'
import {dayKey} from './rush.js'
const $=id=>document.getElementById(id)
const text=(id,msg)=>$(id).textContent=msg
const diary=createStudy()
const node=(tag,value)=>Object.assign(document.createElement(tag),{textContent:value})
const yes=value=>value?'Yes':'No'
let batch=null,sequence=0
function save(name,contents,type='application/json') {
  const a=document.createElement('a')
  const url=URL.createObjectURL(new Blob([contents],{type}))
  a.href=url
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function personal() {
  const r=diary.snapshot()
  $('details').hidden=!r
  $('confirm').hidden=true
  if(!r) {
    text('status','Two days of play')
    text('timeline','Check the optional playtest box before starting a race. You can play without joining and earn exactly the same paints.')
    text('contents','')
    $('stats').replaceChildren()
    return
  }
  const {due,active,elapsed}=studyStatus(r.first)
  text('status',active?'Playtest in progress':'Ready to share')
  text('timeline','First race on '+r.first+' UTC. '+(active?'Save your final report on or after '+due+' UTC, even if you skip the next race.':'The observation period has closed. You can save this file without flying again.'))
  text('contents',JSON.stringify(r,null,2))
  const rows=[['First day finish',yes(r.finished)],['Chose to race again',yes(r.rematch)],['Challenges created',r.sent.length],['Invitations finished',r.received.filter(i=>i.finished).length+' / '+r.received.length],['Next-day start',r.returned?'Yes':elapsed===0?'Tomorrow':active?'Open':'No']]
  $('stats').replaceChildren(...rows.map(([label,value])=>{
    const row=document.createElement('div')
    row.append(node('dt',label),node('dd',value))
    return row
  }))
}
$('erase').onclick=()=>{ $('confirm').hidden=false;$('cancel').focus() }
$('cancel').onclick=()=>{ $('confirm').hidden=true;$('erase').focus() }
$('delete').onclick=()=>{
  const erased=diary.erase()
  personal()
  text('outcome',erased?'Local playtest data erased.':'This browser blocked storage changes.')
}
$('download').onclick=()=>{
  const r=diary.snapshot()
  if(!r) return personal()
  save('psy-rush-'+r.pilot+'-'+r.observed+'.json',JSON.stringify(r,null,2))
  text('outcome','Only a local file was created. Share it privately if you choose.')
}
function metric(title,a,b) {
  const item=document.createElement('li')
  item.append(node('b',title),node('span',b?a+' / '+b+'  ·  '+(a*100/b).toFixed(1)+'%':'Awaiting reports'))
  return item
}
function render(input) {
  const s=summarize(input)
  batch=s
  $('totals').hidden=$('reset').hidden=$('csv').hidden=false
  text('groupTitle',s.pilots+' browser'+(s.pilots===1?'':'s')+' · latest file per browser')
  $('metrics').replaceChildren(
    metric('First-day finish / starts',s.finished,s.pilots),
    metric('Race again / finishers',s.rematch,s.finished),
    metric('Created a challenge / finishers',s.senders,s.finished),
    metric('Started by another browser / links',s.accepted,s.links),
    metric('Completed by another browser / links',s.completed,s.links),
    metric('Next-day start / final reports',s.returned,s.eligible))
  text('pending',s.pending+' still in progress · '+s.unknown+' need a newer file · '+s.eligible+' final. Only final files count toward next-day return.')
}
function clear() {
  batch=null
  sequence++
  $('totals').hidden=$('reset').hidden=$('csv').hidden=true
  $('metrics').replaceChildren()
  $('files').value=''
  text('message','')
}
$('reset').onclick=clear
$('files').onchange=async()=>{
  const files=Array.from($('files').files)
  if(!files.length)return
  clear()
  const seq=sequence
  try {
    if(files.length>500||files.some(f=>f.size>8192)) throw Error('Choose up to 500 reports, each 8 KB or smaller.')
    const reports=await Promise.all(files.map(async f=>{
      let raw
      try {raw=JSON.parse(await f.text())} catch {throw Error('Select JSON files saved from My report.')}
      return validateReport(raw)
    }))
    if(seq!==sequence)return
    render(reports)
    text('message',reports.length+' file'+(reports.length===1?'':'s')+' read on this device.')
  } catch(error) {
    if(seq===sequence) text('message','No files imported. '+error.message)
  }
}
$('csv').onclick=()=>{
  if(!batch)return
  save('rush-summary-'+dayKey()+'.csv',Object.keys(batch).join(',')+'\r\n'+Object.values(batch).join(',')+'\r\n','text/csv')
}
$('invite').onclick=async()=>{
  const url=new URL('./#playtest',location.href).href
  try {
    await navigator.clipboard.writeText(url)
    text('message','Invitation copied. Players choose whether to join before starting.')
  } catch {text('message','Share this optional invitation · '+url)}
}
function route() {
  const name=location.hash==='#group'?'group':'mine'
  for(const id of ['mine','group']) {
    $(id).hidden=name!==id
    const link=document.querySelector('nav a[href="#'+id+'"]')
    if(id===name) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  }
  if(name==='mine') personal()
}
window.addEventListener('hashchange',route)
window.addEventListener('storage',personal)
window.addEventListener('pageshow',route)
route()

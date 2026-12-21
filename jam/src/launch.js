import {makeChallenge} from './challenge.js'
import {remixParent,remixOptIn} from './remix.js'
import {connectPilot,txHash} from './chain.js'
import {evaluate} from './creator-rules.js'
import {readPackage,maxBytes,prepareRelease,progress,deploy,inspect,settle} from './browser-release.js'

const $=id=>document.getElementById(id)
const steps=Array.from(document.querySelectorAll('ol li'))
const labels=['Connect Psy Wallet','Deploy in Psy Wallet','Settle in Psy Wallet','Check Staging']
const messages=['Use the Staging browser extension with test PSY.',
  'Publish your rules, scene and solution with the contract.',
  'Confirm one winning replay to unlock Community listing.']
const cache='psy-arcade:launch-source'
let release,pilot,verified,finished,busy=false,stored={}
const warnLeaving=event=>{
  event.preventDefault()
  event.returnValue=true
}
// Wallet proof generation can take several minutes. Show time actually spent
// instead of estimating proof progress or constructing a second request.
async function sign(kind){
  const start=Date.now()
  const tick=()=>{
    const elapsed=Math.floor((Date.now()-start)/1000)
    const time=Math.floor(elapsed/60)+':'+String(elapsed%60).padStart(2,'0')
    $('go').textContent=(kind===1?'Deployment':'Settlement')+' · '+time
  }
  window.addEventListener('beforeunload',warnLeaving)
  const timer=setInterval(tick,1000)
  try{
    tick()
    await (kind===1?deploy:settle)(release,pilot,note)
  }finally{
    clearInterval(timer)
    window.removeEventListener('beforeunload',warnLeaving)
  }
}
const note=(text,error=false)=>{
  $('status').textContent=text
  $('status').classList.toggle('error',error)
}
function download(id,object){
  const link=$(id)
  if(link.href)URL.revokeObjectURL(link.href)
  link.href=URL.createObjectURL(new Blob([JSON.stringify(object)],{type:'application/json'}))
}
function action(){
  if(!pilot)return 0
  if(!stored.deployment)return 1
  if(verified&&!stored.settlement)return 2
  return 3
}
function render(){
  stored=pilot?progress(release,pilot):{}
  const current=finished?3:verified?2:pilot?1:0
  steps.forEach((step,i)=>{step.className=i<current?'done':i===current&&release?'active':''})
  $('account').textContent=pilot?'Connected to Psy Staging · User '+pilot.uid:messages[0]
  $('contract').textContent=verified?'Contract #'+verified.cid+' · Checkpoint '+verified.deployCp:
    stored.deployment?'Deployment requested. Waiting for verification.':messages[1]
  $('round').textContent=finished?verified.points+' points · Checkpoint '+verified.cp:
    stored.settlement?'Settlement requested. Waiting for first-round inclusion.':messages[2]
  $('heading').textContent=finished?'Your game is live':'Launch your game'
  $('go').hidden=!!finished
  $('go').textContent=busy?'Working…':labels[action()]
  $('go').disabled=busy||!release
  $('choose').disabled=busy
  $('choose').textContent=release?'Change game ↑':'Choose game file ↑'
  $('finish').hidden=!finished
  $('history').hidden=!stored.deployment
  $('proof').replaceChildren()
  for(const [name,val] of [['Deployment',stored.deployment],['Settlement',stored.settlement]]){
    if(!val)continue
    const code=document.createElement('code')
    code.textContent=txHash(val)||'Waiting for wallet hash'
    $('proof').append(name,code)
  }
  $('resume').hidden=!pilot||!!txHash(stored.deployment)
  $('recover').disabled=busy
  if(stored.deployment===true)$('resume').open=true
}
async function run(fn){
  if(busy||top!==self)return
  busy=true
  try{render();await fn()}
  catch(error){note(error?.message||'Check Psy Wallet and try again.',true)}
  finally{
    busy=false
    try{render()}catch{pilot=null;verified=null;finished=false;render();note('Enable local storage to preserve your launch progress.',true)}
  }
}
async function load(text){
  const data=readPackage(text)
  const prepared=await prepareRelease(data)
  const {game}=data
  const result=evaluate(game.rules,game.solution)
  release=prepared
  pilot=verified=null
  finished=false
  $('hash').value=''
  $('resume').open=false
  $('genre').textContent=game.genre
  $('title').textContent=game.title
  $('pitch').textContent=game.pitch
  const parent=remixParent(data.html)
  $('attribution').hidden=!data.html.startsWith(remixOptIn)
  $('attribution').textContent=parent?
    'Source credit · #'+parent.cid+' · Pilot '+parent.uid+' · '+parent.preset:
    'This game allows other players to remix it.'
  $('score').textContent=game.rules.turns+' turns · '+result.points+' points · Winning replay'
  $('moves').textContent=game.solution.map(choice=>game.buttons[choice-1]).join(' → ')+' ('+result.moves+')'
  $('binding').textContent=release.entry.binding
  $('code').textContent=release.entry.codeHash
  $('summary').hidden=false
  download('source',data)
  try{sessionStorage.setItem(cache,text)}catch{}
  note('Game compiled locally. Review the public data before signing. Test PSY fees apply.')
}
function select(files){
  if(!files.length)return
  run(async()=>{
    // Invalidate the earlier choice even when parsing the new file fails.
    pilot=verified=release=null
    finished=false
    $('summary').hidden=true
    $('genre').textContent='Creator tools'
    $('title').textContent='Bring your game'
    $('pitch').textContent='Open the launcher your agent built or drop game.psy.json here.'
    try{sessionStorage.removeItem(cache)}catch{}
    if(files.length!==1||files[0].size>maxBytes)throw Error('Choose one game.psy.json file up to 160 KiB.')
    await load(new TextDecoder('utf-8',{fatal:true}).decode(await files[0].arrayBuffer()))
  })
}
$('choose').onclick=()=>$('file').click()
$('file').onchange=e=>{select(e.target.files);e.target.value=''}
window.ondragover=e=>{e.preventDefault();$('package').classList.add('dragging')}
window.ondragleave=()=>$('package').classList.remove('dragging')
window.ondrop=e=>{e.preventDefault();window.ondragleave();select(e.dataTransfer.files)}
$('copyChallenge').onclick=async()=>{
  const link=$('copyChallenge').dataset.link
  if(!link||!finished)return
  try{await navigator.clipboard.writeText(link);note('Challenge copied. Invite a friend to match your winning replay.')}
  catch{note('Copy this challenge link · '+link)}
}
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText($('play').href);note('Community link copied.')}
  catch{note('Copy this link · '+$('play').href)}
}
async function check(wait=false,recoveryHash){
  const limit=Date.now()+150000
  render()
  note('Reading the contract and first round on Psy Staging…')
  do{
    try{
      const {entry,receipt}=await inspect(release,pilot,recoveryHash)
      verified=(receipt??entry).proof
      render()
      if(receipt){
        $('copyChallenge').hidden=true
        try{
          const hash=await makeChallenge('community-'+verified.cid,receipt,receipt.game.solution)
          $('copyChallenge').dataset.link=new URL('./'+hash,location.href).href
          $('copyChallenge').hidden=false
        }catch{} // A share-link failure cannot undo a confirmed first round.
        finished=true
        $('play').href='./#community-'+verified.cid
        download('download',receipt)
        note('Verified your contract and first win on Psy Staging. Share your game with players.')
        return
      }
      if(!stored.settlement){
        note('Approve settle_game on #'+verified.cid+' with inputs [0, '+verified.moves+'] to record '+verified.points+' points. Proving can take several minutes.')
        return
      }
      note('Waiting for the winning replay to appear on Psy Staging…')
    }catch(e){
      if(e?.waiting)note(e.message)
      else if(wait&&e?.message?.startsWith('Could not read Psy Staging.')){
        note('Waiting for a response from Staging. Retrying the read only…')
      }else throw e
    }
    if(!wait||Date.now()>limit)break
    await new Promise(resolve=>setTimeout(resolve,2600))
  }while(true)
  note($('status').textContent+' Check again later. No new transaction is needed.')
}
$('recover').onclick=()=>run(()=>{
  const value=$('hash').value.trim()
  if(!/^(?:0x)?[a-f0-9]{64}$/i.test(value))throw Error('Enter a valid deployment hash.')
  return check(false,value)
})
$('go').onclick=()=>{
  const intent=action()
  run(async()=>{
    if(intent!==action())return check()
    if(intent===0){
      note('Select your Staging account in Psy Wallet.')
      pilot=await connectPilot()
      render()
      if(stored.deployment)return check()
      note('Review the game data, then confirm deployment in Psy Wallet. Keep this tab open.')
      return
    }
    if(intent===1||intent===2)await sign(intent)
    await check(intent!==3)
  })
}
if(self!==top||!window.isSecureContext){
  $('choose').disabled=true
  note('Open the launcher in its own HTTPS tab.',true)
}else{
  const hash=location.hash
  if(hash)history.replaceState(null,'',location.pathname)
  run(async()=>{
    if(hash){
      try{sessionStorage.removeItem(cache)}catch{}
      if(hash.length>maxBytes*1.4||!/^#game=[A-Za-z0-9_-]+$/.test(hash))throw Error('Invalid launch link. Choose game.psy.json.')
      const binary=atob(hash.slice(6).replace(/-/g,'+').replace(/_/g,'/'))
      await load(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(binary,c=>c.charCodeAt(0))))
    }else{
      const text=sessionStorage.getItem(cache)
      if(text)await load(text)
    }
  })
}

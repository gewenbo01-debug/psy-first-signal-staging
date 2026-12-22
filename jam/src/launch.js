import {previewHash,playtestURL} from './preview-link.js'
import {makeChallenge} from './challenge.js'
import {remixParent,remixOptIn} from './remix.js'
import {connectPilot,txHash} from './chain.js'
import {evaluate} from './creator-rules.js'
import {readPackage,maxBytes,prepareRelease,progress,deploy,inspect,settle} from './browser-release.js'
import {recordRelease} from './passport.js'

const $=id=>document.getElementById(id)
const arcadeSite='https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'
const steps=Array.from(document.querySelectorAll('ol li'))
const labels=['Connect Psy Wallet','Deploy in Psy Wallet','Settle in Psy Wallet','Check Staging']
const messages=['Use the Staging browser extension with test PSY.',
  'Publish your rules, scene and solution with the contract.',
  "Confirm the game's example replay to unlock Community listing."]
const cache='psy-arcade:launch-source'
const modeKey='psy-arcade:launch-mode'
const ownerKey='psy-arcade:launch-owner'
let release,pilot,verified,finished,busy=false,stored={}
let loading=false,restoring=false,revision=0,resumeOwner
const pending=()=>!!stored.deployment&&!finished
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
function clearDownload(id){
  const link=$(id)
  if(link.href)URL.revokeObjectURL(link.href)
  link.removeAttribute('href')
}
function download(id,object){
  clearDownload(id)
  const link=$(id)
  link.href=URL.createObjectURL(new Blob([JSON.stringify(object)],{type:'application/json'}))
}
function action(){
  if(!pilot)return 0
  if(!stored.deployment)return 1
  if(verified&&!stored.settlement&&!release?.pair)return 2
  return 3
}
function render(){
  const owner=pilot??resumeOwner
  stored=owner?progress(release,owner):{}
  const pair=!!release?.pair
  $('mode').disabled=busy||loading||!!stored.deployment
  $('releaseMode').hidden=!release
  $('modeInfo').textContent=pair?
    'Requires Psy Arcade Staging 0.4.50.2. One session approval covers two wins and a non-transferable NFT per wallet. Fees apply for deployment, the grant and automatic settlement.':
    'Use the standard Staging wallet to deploy and record an example score.'
  $('lastStep').textContent=pair?'Win twice to go live':'Settle the example win'
  $('pairLink').hidden=!(pair&&verified&&!finished)
  if(!$('pairLink').hidden)$('pairLink').href=arcadeSite+'#pair-'+verified.cid
  else $('pairLink').removeAttribute('href')
  const current=finished?3:verified?2:pilot?1:0
  steps.forEach((step,i)=>{step.className=i<current?'done':i===current&&release?'active':''})
  $('account').textContent=pilot?'Connected to Psy Staging · User '+pilot.uid:
    resumeOwner?'Reconnect Staging user '+resumeOwner.uid+' to resume.':messages[0]
  $('contract').textContent=verified?'Contract #'+verified.cid+' · Checkpoint '+verified.deployCp:
    stored.deployment?'Deployment requested. Waiting for verification.':messages[1]
  $('round').textContent=finished?verified.points+' points · Checkpoint '+verified.cp:
    pair?'Play two winning rounds as the creator. Your wallet settles them together. Your game appears in Community after verification.':
    stored.settlement?'Settlement requested. Waiting for first-round inclusion.':messages[2]
  $('heading').textContent=finished?'Your game is live':'Launch your game'
  $('go').hidden=!!finished
  $('go').textContent=busy?'Working…':labels[action()]
  $('go').disabled=loading||busy||!release
  $('choose').disabled=busy||loading
  $('choose').textContent=release?'Change game ↑':'Choose game file ↑'
  $('finish').hidden=!finished
  $('draft').hidden=!release||!!finished
  $('importHint').hidden=!!release
  $('history').hidden=!stored.deployment
  $('proof').replaceChildren()
  for(const [name,val] of [['Deployment',stored.deployment],['Settlement',stored.settlement]]){
    if(!val)continue
    const code=document.createElement('code')
    code.textContent=txHash(val)||'Waiting for wallet hash'
    $('proof').append(name,code)
  }
  $('resume').hidden=!pilot||!!txHash(stored.deployment)
  $('recover').disabled=loading||busy
  if(stored.deployment===true)$('resume').open=true
}
async function run(fn){
  if(busy||loading||!release||top!==self)return
  busy=true
  try{render();await fn()}
  catch(error){note(error?.message||'Check Psy Wallet and try again.',true)}
  finally{
    busy=false
    try{render()}catch{pilot=verified=resumeOwner=null;finished=false;render();note('Enable local storage to preserve your launch progress.',true)}
  }
}

// Reset before parsing, including invalid files and links. No action or
// download from the previous selection may be available during compilation.
function clearSelection(){
  release=pilot=verified=resumeOwner=null
  finished=false
  $('switchNotice').hidden=true
  $('separate').removeAttribute('href')
  $('summary').hidden=true
  $('genre').textContent='Creator tools'
  $('title').textContent='Bring your game'
  $('pitch').textContent='Drop game.psy.json here to compile your game contract.'
  $('testLink').removeAttribute('href')
  $('draftUrl').hidden=true
  $('draftUrl').value=''
  $('shareDraft').disabled=true
  $('draftStatus').textContent=''
  $('callPlan').textContent=''
  $('hash').value=''
  $('resume').open=false
  $('history').open=false
  $('summary').querySelector('details').open=false
  $('play').removeAttribute('href')
  delete $('copyChallenge').dataset.link
  clearDownload('source')
  clearDownload('artifact')
  clearDownload('download')
  render()
}
function showSource(data){
  const {game}=data
  const result=evaluate(game.rules,game.solution)
  $('genre').textContent=game.genre
  $('title').textContent=game.title
  $('pitch').textContent=game.pitch
  const parent=remixParent(data.html)
  $('attribution').hidden=!data.html.startsWith(remixOptIn)
  $('attribution').textContent=parent?
    'Source credit · #'+parent.cid+' · Pilot '+parent.uid+' · '+parent.preset:
    'This game allows other players to remix it.'
  $('mode').value=release.pair?'pair':'score'
  $('callPlan').textContent=release.pair?'authorize_moon(nonce) → settle_game(nonce + 1, first, second)':'settle_game(0, '+result.moves+')'
  const version=revision
  previewHash(data).then(hash=>{
    if(version!==revision)return
    $('testLink').href='preview.html'+hash
    $('draftUrl').value=playtestURL(hash)
    $('shareDraft').disabled=false
  }).catch(()=>{
    if(version!==revision)return
    $('testLink').href='preview.html'
    $('draftStatus').textContent='Link compression unavailable. Download the game source below and open it in Playtest.'
  })
  $('score').textContent='Example win · '+result.points+' points in '+game.rules.turns+' turns'
  $('moves').textContent=game.solution.map(choice=>game.buttons[choice-1]).join(' → ')+' ('+result.moves+')'
  $('binding').textContent=release.entry.binding
  $('code').textContent=release.entry.codeHash
  $('summary').hidden=false
  $('artifactHash').textContent=release.entry.artifactHash
  download('source',data)
  download('artifact',release.artifact)
  note(resumeOwner?'Saved launch found. Reconnect to check Staging without sending another transaction.':
    'Game compiled locally. Check the example moves before signing. Test PSY fees apply.')
}
async function importSource(read,restore=false,pair=false){
  const current=++revision
  loading=true
  clearSelection()
  if(!restore){
    try{sessionStorage.removeItem(cache);sessionStorage.removeItem(ownerKey)}catch{}
  }
  note('Checking game data…')
  try{
    const text=await read()
    if(current!==revision)return
    const data=readPackage(text)
    const prepared=await prepareRelease(data,{pair})
    if(current!==revision)return
    if(restore){
      const uid=Number(sessionStorage.getItem(ownerKey))
      if(uid&&progress(prepared,{uid}).deployment)resumeOwner={uid}
    }
    release=prepared
    showSource(data)
    try{sessionStorage.setItem(cache,text);sessionStorage.setItem(modeKey,pair?'pair':'score');if(!restore)sessionStorage.removeItem(ownerKey)}catch{}
  }catch(error){
    if(current===revision)note(error instanceof SyntaxError?'Invalid game data. Choose game.psy.json.':error.message,true)
  }finally{
    if(current===revision){loading=false;render()}
  }
}
$('mode').onchange=()=>{
  if(!release||busy||loading||stored.deployment)return
  const {game,html}=release.entry
  importSource(()=>JSON.stringify({game,html}),false,$('mode').value==='pair')
}
function decodeLink(hash){
  hash=hash.replace(/^#pair=/,'#game=')
  try{
    if(hash.length<=maxBytes*1.4&&/^#game=[A-Za-z0-9_-]+$/.test(hash)){
      const binary=atob(hash.slice(6).replace(/-/g,'+').replace(/_/g,'/'))
      return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(binary,c=>c.charCodeAt(0)))
    }
  }catch{}
  throw Error('Invalid launch link. Choose game.psy.json.')
}
// A new hash can arrive without a page load. A wallet confirmation or
// unresolved submission belongs to this tab's existing source throughout.
function keepCurrent(hash){
  const link=$('separate')
  link.href='launch.html'
  link.textContent='Open another launcher ↗'
  let message='This tab is keeping your current launch. Open another game in a separate tab.'
  if(hash){
    try{
      const {game}=readPackage(decodeLink(hash))
      link.href='launch.html'+hash
      link.textContent='Open '+game.title+' in a new tab ↗'
    }catch{message='Invalid new link. Your current launch is unchanged.'}
  }
  $('switchMessage').textContent=message
  $('switchNotice').hidden=false
}
function takeHash(){
  const hash=location.hash
  if(hash)history.replaceState(null,'',location.pathname)
  return hash
}
function receiveLink(hash){
  if(!hash)return
  if(busy||pending())return keepCurrent(hash)
  return importSource(()=>decodeLink(hash),false,hash.startsWith('#pair='))
}
function select(files){
  if(!files.length||self!==top||!window.isSecureContext)return
  if(busy||restoring||pending())return keepCurrent()
  const [file]=files
  importSource(async()=>{
    if(files.length!==1||file.size>maxBytes)throw Error('Choose one game.psy.json file up to 160 KiB.')
    return new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer())
  })
}
$('choose').onclick=()=>pending()?keepCurrent():$('file').click()
$('shareDraft').onclick=async()=>{
  const current=revision,field=$('draftUrl'),link=field.value
  if(!link||!release||finished)return
  try{
    await navigator.clipboard.writeText(link)
    if(current!==revision)return
    field.hidden=true
    $('draftStatus').textContent=link.length>2000?
      'Link copied. Include game.psy.json in case chat shortens it.':'Playtest link copied.'
  }catch{
    if(current!==revision)return
    field.hidden=false
    field.select()
    $('draftStatus').textContent='Copy the selected link to share this playtest.'
  }
}
$('file').onchange=e=>{select(e.target.files);e.target.value=''}
window.ondragover=e=>{e.preventDefault();$('package').classList.add('dragging')}
window.ondragleave=()=>$('package').classList.remove('dragging')
window.ondrop=e=>{e.preventDefault();window.ondragleave();select(e.dataTransfer.files)}
async function copyLink(link,message){
  if(!link||!finished)return
  const current=revision
  try{await navigator.clipboard.writeText(link)}
  catch{message='Copy this link · '+link}
  if(current===revision)note(message)
}
$('copyChallenge').onclick=()=>copyLink($('copyChallenge').dataset.link,'Challenge copied. Invite a friend to match the example win.')
$('copy').onclick=()=>copyLink(arcadeSite+$('play').hash,'Community link copied.')
async function check(wait=false,recoveryHash){
  const limit=Date.now()+150000
  render()
  note(release.pair?'Verifying your game contract and NFT on Psy Staging…':'Reading the contract and first round on Psy Staging…')
  do{
    try{
      const {entry,receipt}=await inspect(release,pilot,recoveryHash)
      verified=(receipt??entry).proof
      render()
      if(receipt){
        // Only inspect() can verify code, authorship and first-round history.
        // Losing local progress or clipboard support cannot undo a release.
        try{recordRelease({cid:verified.cid,uid:verified.uid,title:receipt.game.title})}catch{}
        try{sessionStorage.removeItem(ownerKey)}catch{}
        $('copyChallenge').hidden=true
        if(!release.pair)try{
          const hash=await makeChallenge('community-'+verified.cid,receipt,receipt.game.solution)
          $('copyChallenge').dataset.link=new URL(hash,arcadeSite).href
          $('copyChallenge').hidden=false
        }catch{} // A share-link failure cannot undo a confirmed first round.
        finished=true
        if(!$('switchNotice').hidden)$('switchMessage').textContent='Launch complete. You can open another game.'
        $('play').href=(release.pair?arcadeSite:'./')+'#community-'+verified.cid
        download('download',receipt)
        note(release.pair?'NFT and creator settlement verified on Psy Staging. Your game is live in Community.':'Contract and example win verified on Psy Staging. Share your game with players.')
        return
      }
      if(release.pair){
        note('Contract #'+verified.cid+' verified. Open the game with this account, approve one session and win twice. Community listing is automatic.')
        return
      }
      if(!stored.settlement){
        note('Approve settle_game on #'+verified.cid+' with inputs [0, '+verified.moves+'] for the '+verified.points+'-point example replay. Proving can take several minutes.')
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
// Returning from the game only reads the creator's state. It cannot deploy or sign.
window.addEventListener('focus',()=>{
  if(!busy&&!loading&&release?.pair&&pilot&&verified&&!finished&&stored.deployment)
    run(()=>check())
})
$('recover').onclick=()=>run(()=>{
  if(location.hash)return keepCurrent(takeHash())
  const value=$('hash').value.trim()
  if(!/^(?:0x)?[a-f0-9]{64}$/i.test(value))throw Error('Enter a valid deployment hash.')
  return check(false,value)
})
$('go').onclick=()=>{
  if(location.hash)return receiveLink(takeHash())
  const intent=action()
  run(async()=>{
    if(intent!==action())return check()
    if(intent===0){
      note('Select your Staging account in Psy Wallet.')
      const connected=await connectPilot()
      if(resumeOwner&&connected.uid!==resumeOwner.uid)throw Error('Select Staging user '+resumeOwner.uid+' to resume this launch.')
      if(release.pair){
        const info=await window.psy.request({method:'psy_getWalletBuildInfo'})
        if(info?.mode!=='staging'||info.version!=='0.4.50.2')throw Error('Use Psy Arcade Staging 0.4.50.2 for NFT sessions. Score only supports the standard wallet.')
      }
      pilot=connected
      try{sessionStorage.setItem(ownerKey,String(pilot.uid))}catch{}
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
  let incoming=takeHash()
  window.addEventListener('hashchange',()=>{
    const hash=takeHash()
    if(!hash)return
    // Wait for the restored package's actual pending record before deciding
    // whether another link may replace it. Keep just the newest link.
    if(restoring)incoming=hash
    else receiveLink(hash)
  })
  let saved,owner,pair
  try{pair=sessionStorage.getItem(modeKey)==='pair';saved=sessionStorage.getItem(cache);owner=sessionStorage.getItem(ownerKey)}catch{}
  if(saved&&(!incoming||owner)){
    restoring=true
    importSource(()=>saved,true,pair).then(()=>{
      restoring=false
      if(incoming)receiveLink(incoming)
    })
  }else receiveLink(incoming)
}

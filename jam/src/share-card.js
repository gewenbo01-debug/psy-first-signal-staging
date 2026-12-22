// A card is a snapshot. Its QR and share actions all point to the public
// route, where Arcade reads the pilot again or replays the choices.
import {parseChallenge} from './challenge.js'
import {readMatch,board,score as routeScore,matchResult} from './circuit.js'
import {progress} from './flight.js'
import {FLIGHT_ID} from './flight-config.js'
import {COURSES,COUNT as rings} from './game.js'
import {decode,score as rushScore,COUNT as gates} from './rush.js'

const arcade='https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'
const crewNames=['Psychonaut','Ghost','66']
const int=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max
function check(ok) {
  if(!ok)throw Error('This result has changed. Reopen the game or refresh the Passport.')
}

// Never embed somebody else's origin, query string, account address or
// current page fragment. Even localhost previews export a public permalink.
function challengeHash(link) {
  if(!link)return ''
  check(typeof link==='string'&&link.length<=2048)
  if(link.startsWith('#'))return link
  const url=new URL(link)
  const base=url.origin+url.pathname
  check(!url.username&&!url.password&&!url.search&&url.hash&&
    (base===arcade||typeof location!=='undefined'&&base===location.origin+location.pathname))
  return url.hash
}

function pilotCard(s){
  check(s&&s.cid===FLIGHT_ID&&s.season===1&&int(s.uid,1,2**21-1)&&int(s.cp,1,0xffffffff)&&
    int(s.lastCp,1,s.cp)&&int(s.round,1,98)&&int(s.crew,1,3)&&int(s.mask,1,7)&&
    int(s.trialCount,0,95)&&(!s.trialCount||s.mask===7))
  const {level,rank,xp}=progress(s.mask,s.trialCount)
  const wins=s.mask.toString(2).replaceAll('0','').length
  check(s.xp===xp&&s.level===level&&s.round<=wins+s.trialCount&&s.round>=s.trialCount)
  return {
    url:arcade+'#pilot/'+s.uid, verified:true, crew:crewNames[s.crew-1],
    label:'Verified on Psy Staging', title:'Pilot #'+s.uid, value:'Level '+level, suffix:rank,
    details:xp.toLocaleString('en-US')+' XP   ·   '+wins+'/3 stamps   ·   '+s.trialCount+(s.trialCount===1?' trial':' trials'),
    action:'View Passport', source:'Checkpoint '+s.cp,
    text:'Pilot #'+s.uid+' reached Level '+level+' on Psy Arcade with '+xp+' verified XP.',
    filename:'psy-pilot-'+s.uid+'-level-'+level+'.png'
  }
}

function circuitResult(match,points) {
  const {runs,seed,prior}=match
  const grids=runs.map((_,i)=>board(seed,i))
  check(points===runs.reduce((sum,r,i)=>sum+routeScore(grids[i],r),0))
  const max=grids.reduce((sum,g)=>sum+g.max,0)
  const result=prior&&matchResult(seed,runs,prior)
  const details=runs.length===3?
    result?'Boards won   '+result.wins+' – '+result.losses+(result.ties?'   ·   '+result.ties+' tied':''):'Best of three   ·   Board wins decide':
    result?'Rival   '+result.otherPoints+' pts   ·   '+(result.outcome==='tie'?'Tied':result.wins?'Won':'Lost'):
    points===max?'Perfect route':'Five moves   ·   Best route '+max
  return {details,max}
}

function classicCard(code,hits) {
  const course=COURSES.find(item=>item.code===code)
  check(course&&int(hits,0,rings))
  return {
    url:arcade,verified:false,crew:'Psychonaut',label:'Local result',title:'Sky Relay Classic',
    value:hits+' / '+rings,suffix:'rings',
    details:course.name+(hits===rings?'   ·   Perfect flight':''),
    action:'Fly Classic',source:'Choose '+course.name,
    text:'I hit '+hits+' of '+rings+' rings in Sky Relay Classic on Psy Arcade.',
    filename:'psy-classic-'+hits+'-rings.png',
    summary:'The link opens Sky Relay. The card excludes your wallet and signed replay.'
  }
}

function rushCard(hash) {
  // The canonical Rush decoder rejects extra fields, partial runs and study
  // invitations. Recompute points from the moves instead of trusting the UI.
  const {course,moves}=decode(hash)
  check(moves?.length===gates)
  const {points,hits,perfect,medal}=rushScore(course,moves)
  const value=points.toLocaleString('en-US')
  return {
    url:arcade+hash,verified:false,crew:'66',label:'Local result',title:'Sky Relay Rush',
    value,suffix:'points',
    details:hits+'/'+gates+' hits   ·   '+perfect+(perfect===1?' boost':' boosts')+(medal?'   ·   '+medal:''),
    action:'Race my ghost',source:course.day?course.day+' UTC':'Custom track',
    text:'I scored '+value+' points in Sky Relay Rush on Psy Arcade. Can you beat my ghost?',
    filename:'psy-rush-'+points+'-points.png',
    summary:'Friends can race your ghost on the same track. The link includes your 16 moves.'
  }
}

export function shareCardData(input) {
  check(input&&typeof input==='object')
  if(Object.hasOwn(input,'classic'))return classicCard(input.classic,input.score)
  if(Object.hasOwn(input,'rush'))return rushCard(input.rush)
  if(Object.hasOwn(input,'state'))return pilotCard(input.state)
  const {score,crew=1}=input
  check(int(score,0,999999))
  const hash=challengeHash(input.challenge)
  const match=readMatch(hash)
  const challenge=parseChallenge(hash)
  // mountDuel generates this hash from the actual five or twelve choices.
  // Challenge recipients independently run readDuel to validate and rescore.
  const duel=hash.length<=64&&(
    input.title==='Moon Mirror'&&/^#duel\/moon-mirror\/1\.[LR-]{12}(?:\.[LR-]{12})?\.[0-9a-f]{8}$/.test(hash)||
    input.title==='Pulse Lab'&&/^#duel\/pulse\/1\.(?:\d\d|--){5}(?:\.(?:\d\d|--){5})?\.[0-9a-f]{8}$/.test(hash))
  check(!hash||match||challenge||duel)
  const circuit=match&&circuitResult(match,score)
  const max=circuit?.max??input.max
  check(max==null||int(max,Math.max(score,1),999999))
  // No creator-controlled text in post text, URLs, filenames or HTML.
  const title=match?'Star Circuit':input.title
  check(typeof title==='string'&&title.trim()&&title.length<=96)
  const safeTitle=/[\x00-\x1f\x7f-\x9f<>\u202a-\u202e\u2066-\u2069@]|\w\.\w|:\/\//u.test(title)?'Arcade challenge':title.trim()
  const name=int(crew,1,3)?crewNames[crew-1]:crewNames.includes(crew)?crew:'Psychonaut'
  const value=score.toLocaleString('en-US')
  const details=circuit?.details??(max===score?'Perfect score':
    int(input.rival,0,999999)?'Rival   '+input.rival+' pts   ·   '+(score===input.rival?'Tied':score>input.rival?'Won':'Lost'):
    max?'Best possible   '+max.toLocaleString('en-US')+' pts':'Practice round')
  return {
    url:arcade+(hash||'#games'), verified:false, crew:name,
    label:'Local result', title:safeTitle, value, suffix:score===1?'point':'points',
    details,action:hash?'Play challenge':'Explore games',source:hash?'Public replay':'Psy Arcade',
    text:'I scored '+value+(score===1?' point':' points')+' on Psy Arcade.'+(hash?' Your turn!':''),
    filename:'psy-arcade-'+score+'-points.png'
  }
}

function loadAsset(path){
  const img=new Image()
  img.src='assets/'+path
  return img.decode().then(()=>img)
}

function box(ctx,x,y,w,h,r,fill){
  ctx.fillStyle=fill
  ctx.beginPath()
  ctx.roundRect(x,y,w,h,r)
  ctx.fill()
}

function spark(ctx,x,y,r,color){
  ctx.fillStyle=color
  ctx.beginPath()
  ctx.moveTo(x,y-r)
  ctx.quadraticCurveTo(x+r*.09,y-r*.12,x+r*.84,y)
  ctx.quadraticCurveTo(x+r*.09,y+r*.12,x,y+r)
  ctx.quadraticCurveTo(x-r*.09,y+r*.12,x-r*.84,y)
  ctx.quadraticCurveTo(x-r*.09,y-r*.12,x,y-r)
  ctx.fill()
}

function sky(ctx,crew){
  const backdrop=ctx.createLinearGradient(0,0,1180,670)
  backdrop.addColorStop(0,'#0c2562')
  backdrop.addColorStop(.51,'#1349bf')
  backdrop.addColorStop(1,crew==='Ghost'?'#923ee3':'#325af6')
  ctx.fillStyle=backdrop
  ctx.fillRect(0,0,1200,675)
  const glow=ctx.createRadialGradient(948,210,42,948,210,507)
  glow.addColorStop(0,crew==='Ghost'?'#efc0ff':'#85fff7')
  glow.addColorStop(.48,crew==='Ghost'?'#925cfd':'#31b6ff')
  glow.addColorStop(1,'#2161ff00')
  ctx.fillStyle=glow
  ctx.fillRect(0,0,1200,675)
  for(let i=1;i<160;i++){
    const x=83*i%1201,y=97*i*i%677
    if(x<640&&y<422)continue
    ctx.fillStyle=i%4===0?'#d1fcffb3':'#c8eaff77'
    ctx.beginPath()
    ctx.arc(x,y,i%7===0?2.4:1.2,0,Math.PI*2)
    ctx.fill()
  }
  for(const w of [413,459,575,699]){
    ctx.beginPath()
    ctx.ellipse(954,307,w,w*.49,-.91,0,Math.PI*2)
    ctx.strokeStyle=w===459?'#c1fdff94':'#b1eeff66'
    ctx.lineWidth=w===459?3:1.6
    ctx.stroke()
  }
  for(const [x,y,r] of [[695,143,23],[619,483,15],[743,611,25],[1132,556,18],[597,77,9]]){
    spark(ctx,x,y,r,'#c1fff9')
  }
}

function portrait(ctx,img,name) {
  ctx.save()
  ctx.translate(927,331)
  ctx.rotate(.105)
  ctx.shadowColor='#000e506b'
  ctx.shadowOffsetY=28
  ctx.shadowBlur=56
  box(ctx,-178,-247,356,494,32,'#fff')
  ctx.shadowColor='transparent'
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(-167,-236,334,405,23)
  ctx.clip()
  ctx.drawImage(img,-167,-236,334,405)
  ctx.restore()
  ctx.fillStyle='#0c2762'
  ctx.font='700 33px Space, Arial'
  ctx.textAlign='center'
  ctx.fillText(name,0,219)
  ctx.restore()
  spark(ctx,1123,110,55,'#287aff')
  spark(ctx,1123,110,43,'white')
  spark(ctx,1168,54,18,'#a5fff3')
}

// Integer backing-store coordinates preserve the quiet zone around every QR.
function drawQR(ctx,qr){
  const n=qr.getModuleCount()
  const unit=Math.floor(400/(n+8))
  const offset=Math.floor((400-unit*n)/2)
  ctx.save()
  ctx.setTransform(1,0,0,1,112,878)
  box(ctx,0,0,400,400,32,'white')
  ctx.fillStyle='#0a2050'
  for(let row=0;row<n;row++)for(let col=0;col<n;col++)
    if(qr.isDark(row,col))ctx.fillRect(offset+col*unit,offset+row*unit,unit,unit)
  ctx.restore()
}

function drawText(ctx,model,logo) {
  ctx.fillStyle='white'
  ctx.beginPath()
  ctx.moveTo(0,0)
  ctx.lineTo(369,0)
  ctx.lineTo(331,77)
  ctx.quadraticCurveTo(322,95,304,95)
  ctx.lineTo(0,95)
  ctx.fill()
  ctx.drawImage(logo,47,18,124,56)
  box(ctx,190,29,2,35,1,'#c7d8f4')
  ctx.font='700 32px Space, Arial'
  ctx.fillStyle='#09275f'
  ctx.fillText('Arcade',213,58)
  ctx.font='500 23px Plex, monospace'
  ctx.fillStyle='#b7f7ff'
  ctx.fillText(model.label,389,57)
  ctx.font='700 46px Space, Arial'
  ctx.fillStyle='#a5fff1'
  let title=model.title
  if(ctx.measureText(title).width>580)ctx.font='700 34px Space, Arial'
  if(ctx.measureText(title).width>580){
    const letters=Array.from(title)
    while(letters.length&&ctx.measureText(letters.join('')+'…').width>580)letters.pop()
    title=letters.join('')+'…'
  }
  ctx.fillText(title,57,180)
  ctx.fillStyle='white'
  ctx.font='italic 900 126px Archivo,Arial'
  const width=Math.min(model.suffix.length>=8?396:457,ctx.measureText(model.value).width)
  ctx.fillText(model.value,49,314,width)
  ctx.font=model.suffix.length>=8?'italic 900 46px Archivo,Arial':'italic 900 51px Archivo,Arial'
  ctx.fillStyle='#c4faf9'
  ctx.fillText(model.suffix,74+width,312,617-width)
  ctx.fillStyle='white'
  ctx.font='700 33px Space, Arial'
  ctx.fillText(model.details,57,387,580)
  ctx.fillStyle='#a7f9ed'
  ctx.font='500 22px Plex,monospace'
  ctx.fillText('SCAN TO OPEN',287,491)
  ctx.fillStyle='white'
  ctx.font='700 37px Space,Arial'
  ctx.fillText(model.action+' ↗',285,548,338)
  ctx.fillStyle='#e1f2ff'
  ctx.font='500 26px Space,Arial'
  ctx.fillText(model.source,287,596,330)
}

async function render(model,preview) {
  const [logo,portraitAsset,{default:qrCode}]=await Promise.all([
    loadAsset('psy-wordmark.svg'),loadAsset(model.crew.toLowerCase()+'.png'),import('qrcode-generator'),
    document.fonts.load('italic 900 126px Archivo'),document.fonts.load('700 46px Space'),document.fonts.load('500 25px Plex')
  ])
  const qr=qrCode(0,'M')
  qr.addData(model.url,'Byte')
  qr.make()
  const canvas=document.createElement('canvas')
  canvas.width=2400
  canvas.height=1350
  const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
  ctx.imageSmoothingQuality='high'
  ctx.scale(2,2)
  sky(ctx,model.crew)
  portrait(ctx,portraitAsset,model.crew)
  drawText(ctx,model,logo)
  drawQR(ctx,qr)
  // Chrome otherwise renders the full-size artwork with jagged edges in a
  // narrow dialog. Give the preview a separate, high-quality downsample.
  const width=preview.parentElement.clientWidth||670
  preview.width=Math.min(Math.ceil(width*window.devicePixelRatio),canvas.width)
  preview.height=Math.round(preview.width*9/16)
  const display=preview.getContext('2d',{alpha:false})
  display.imageSmoothingQuality='high'
  display.drawImage(canvas,0,0,preview.width,preview.height)
  preview.hidden=false
  preview.nextElementSibling.hidden=true
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error()),'image/png'))
}

function stopPropagation(event){event.stopPropagation()}
let activeDialog
export function openShareCard(input) {
  if(activeDialog?.open)return
  const modal=document.createElement('dialog')
  modal.id='psyShareCard'
  modal.setAttribute('aria-labelledby','pscTitle')
  modal.innerHTML=`
    <div class="pscHead"><h2 id="pscTitle">Share card</h2>
      <button type="button" id="pscClose" aria-label="Close share card" autofocus>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>
      </button></div>
    <div class="pscImage"><canvas hidden role="img"></canvas><span role="status">Preparing card…</span></div>
    <p id="pscSummary"></p>
    <div id="pscButtons">
      <button type="button" id="pscNative" hidden disabled>Share</button>
      <button type="button" id="pscDownload" disabled>Save PNG</button>
      <button type="button" id="pscCopy">Copy link</button>
      <button type="button" id="pscPost">Post link on X ↗</button>
      <button type="button" id="pscRetry" hidden>Retry image</button>
    </div>
    <input aria-label="Public card link" readonly hidden>
    <p id="pscStatus" role="status"></p>`
  const find=selector=>modal.querySelector(selector)
  const save=find('#pscDownload'),native=find('#pscNative'),retry=find('#pscRetry')
  const canvas=find('canvas'),loading=find('.pscImage span'),status=find('#pscStatus')
  const link=find('input')
  const close=()=>modal.close()
  const alive=new AbortController()
  const {signal}=alive
  document.body.append(modal)
  activeDialog=modal
  modal.addEventListener('keydown',stopPropagation)
  modal.addEventListener('close',()=>{
    alive.abort()
    modal.remove()
    if(activeDialog===modal)activeDialog=null
  },{once:true})
  modal.addEventListener('click',event=>{
    if(event.target!==modal)return
    const r=modal.getBoundingClientRect()
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close()
  })
  window.addEventListener('hashchange',close,{signal})
  find('#pscClose').onclick=close
  let model
  try{model=shareCardData(input)}
  catch{
    find('#pscButtons').remove()
    find('.pscImage').remove()
    find('#pscSummary').textContent='Card unavailable. Refresh your Passport or finish another round.'
    modal.showModal()
    return
  }
  find('#pscTitle').textContent=model.verified?'Passport card':'Score card'
  find('#pscSummary').textContent=model.summary??(model.verified?
    'Anyone with the link can see this pilot’s public Staging progress.':
    model.source==='Public replay'?'Friends can replay your moves. Local scores do not earn verified XP.':
      'This local score links to the game library.')
  canvas.setAttribute('aria-label',[model.label,model.title,model.value,model.suffix,model.details,model.crew].join(', '))
  const nativeShare=typeof navigator.share==='function'
  native.hidden=!nativeShare
  let png
  async function prepare() {
    retry.hidden=true
    loading.textContent='Preparing card…'
    try{
      const blob=await render(model,canvas)
      if(!modal.open)return
      png=blob
      save.disabled=native.disabled=false
    }catch{
      if(!modal.open)return
      canvas.hidden=true
      loading.hidden=false
      loading.textContent='Unable to load artwork. You can still share the link.'
      retry.hidden=false
    }
  }
  retry.onclick=prepare
  save.onclick=()=>{
    if(!png)return
    const url=URL.createObjectURL(png)
    const a=document.createElement('a')
    a.download=model.filename
    a.href=url
    modal.append(a)
    a.click()
    a.remove()
    setTimeout(()=>URL.revokeObjectURL(url),30000)
    status.textContent='Download requested for '+model.filename+'.'
  }
  link.value=model.url
  link.onclick=()=>link.select()
  find('#pscCopy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(model.url)
      status.textContent='Link copied.'
      link.hidden=true
    }catch{
      if(!modal.open)return
      status.textContent='Select and copy this link.'
      link.hidden=false
      link.focus()
      link.select()
    }
  }
  find('#pscPost').onclick=()=>{
    const intent=new URL('https://x.com/intent/post')
    intent.searchParams.set('text',model.text)
    intent.searchParams.set('url',model.url)
    window.open(intent.href,'_blank','noopener,noreferrer')
    status.textContent='To include the image, save the PNG and attach it to your post.'
  }
  native.onclick=async()=>{
    const share={title:'Psy Arcade',text:model.text,url:model.url}
    try{
      if(png&&typeof File==='function'&&navigator.canShare){
        const files=[new File([png],model.filename,{type:'image/png'})]
        if(navigator.canShare({...share,files}))share.files=files
      }
      await navigator.share(share)
      status.textContent=share.files?'Card shared.':'Link shared.'
    }catch(e){
      if(e.name!=='AbortError')status.textContent='Save the PNG or copy the link instead.'
    }
  }
  modal.showModal()
  prepare()
}

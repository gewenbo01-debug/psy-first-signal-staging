import {connectPilot,exclusive} from './chain.js'
import {sceneDocument} from './creator-player.js'
import {evaluate,validateGame} from './creator-rules.js'
import {account,fingerprintHex,parseOwner,publicGame,winningScore as checkedScore} from './aster-chain.js'
import {backgroundMode,prepareAuthorization,offersHosted,execute,end,sendWinsOnce,hostedAdmissionNotice} from './aster-wallet.js'
import {arcadeMode,openArcadeGame,pendingKey,playDeadline,validHostedGrant,validHandoff,refusedBeforeSubmission,hostedRenewalBlocked,rememberHostedGrant,canClearHostedSettlement,reservePendingIntent,requireActivePilot} from './arcade-session.js'
import moonGame from '../examples/moon-mirror/game.json'
import moonDeployment from '../moon-sd/deployment.json'
import moonScene from '../examples/moon-mirror/scene.html'
import asterDeployment from '../aster-sd/deployment.json'
import collection from '../aster-sd/collection.json'
import asterGame from '../examples/asters-return/game.json'
import asterScene from '../examples/asters-return/scene.html'

const $=id=>document.getElementById(id)
const query=new URLSearchParams(location.search)
const standalone=document.querySelector('meta[name=psy-game]')?.content==='release'
const route=standalone?'release':query.get('game')
const legacy=route===null
const receiptMode=query.has('owner')
const isBackground=mode=>mode===backgroundMode||mode===arcadeMode
const hide=(id,value)=>$(id).toggleAttribute('hidden',!!value)
function text(id,value){
  const node=typeof id==='string'?$(id):id
  if(node.textContent!==value)node.textContent=value
}
const duration=seconds=>Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')

async function release(){
  if(query.getAll('game').length>1||(standalone&&query.has('game')&&query.get('game')!=='release'))throw Error('Choose one game.')
  if(legacy)return {game:asterGame,html:asterScene,...asterDeployment}
  if(route==='moon-mirror')return {game:moonGame,html:moonScene,...(query.get('practice')==='1'?{}:moonDeployment)}
  if(route!=='release')throw Error('Unknown game.')
  // The release is bundled by the developer. No URI, provider endpoint or
  // arbitrary script can be selected by a query parameter.
  const res=await fetch('./arcade-release.json',{redirect:'error',credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(12000)})
  if(!res.ok||Number(res.headers.get('content-length'))>512000)throw Error('Game release unavailable.')
  const bytes=await res.text()
  if(bytes.length>512000)throw Error('Game release is too large.')
  const data=JSON.parse(bytes)
  if(!data?.fingerprint)throw Error('Missing the SD Key fingerprint.')
  return data
}

async function mount(){
const {game,html:scene,...deployment}=await release()
const {rules,buttons}=validateGame(game)
const {cid}=deployment
const live=Number.isSafeInteger(cid)&&cid>0&&Number.isSafeInteger(deployment.deployCp)&&deployment.deployCp>0
const arcade=live?await openArcadeGame({game,html:scene,...deployment}):null
const releaseMismatch=arcade?.reviewedRelease==='mismatch'
if(route==='release'&&!arcade)throw Error('Invalid deployment.')
if(receiptMode&&releaseMismatch)throw Error('This game does not match the reviewed deployment.')
if(legacy&&arcade?.binding!==collection.binding)throw Error('Game does not match the collection.')
const winningScore=arcade?.score??(n=>checkedScore(n,rules))
const playURL=legacy?publicGame:location.origin+location.pathname+'?game='+route
const target=rules.target
if(!legacy){
  const arcadeRoot=new URL('.',publicGame)
  for(const a of document.querySelectorAll('header a'))a.href=new URL(a.getAttribute('href'),arcadeRoot).href
  document.title=game.title+' · Psy Arcade'
  $('title').textContent=document.querySelector('.paper').textContent=game.title
  document.querySelector('.pitch').textContent=game.pitch
  $('scene').title=game.title+' scene'
  $('goal').textContent=target
  $('turns').textContent=rules.turns
  $('play').href=playURL
  $('round').textContent=route==='moon-mirror'?'Watch the arrow before choosing a bay.':'Choose an action each turn.'
  document.querySelector('.ticks').replaceChildren(...Array.from({length:rules.turns},()=>document.createElement('i')))
  $('controls').classList.toggle('three',buttons.length===3)
  const label=(tag,value)=>Object.assign(document.createElement(tag),{textContent:value})
  $('controls').replaceChildren(...buttons.map((name,i)=>{
    const key=String(i+1),button=document.createElement('button')
    button.id='move'+key
    button.setAttribute('aria-keyshortcuts',key)
    button.append(label('kbd',key),label('span',name))
    return button
  }))
  if(!live){
    document.querySelector('.badge .overline').textContent='Arcade demo'
    $('play').textContent='Play '+game.title+' on Staging →'
  }
}
if(!live&&receiptMode)throw Error('This practice game has no receipts.')
document.querySelector('.wins').hidden=!live||releaseMismatch
$('network').textContent=releaseMismatch?'Psy Arcade · Unreviewed release':live?'Psy Staging · #'+cid:'Psy Arcade'
$('play').hidden=live&&!receiptMode
const ticks=document.querySelectorAll('.ticks i'),wins=document.querySelectorAll('.wins strong')
const readOnly=receiptMode||releaseMismatch||!live
const waiting='Check Psy Wallet activity or recheck Staging. Do not submit again.'
const keepOpen=()=>pending?.transport==='hosted'?
  'Your NFT is pending. Reopen Psy Wallet to check your receipt.':
  pending?.transport==='relay'?
  'Keep Chrome open and Psy Wallet unlocked until the wallet says “Safe to quit Chrome”.':
  'Keep Chrome open and Psy Wallet unlocked. You can close this game.'
const checking='Keep Chrome open and check Psy Wallet. Do not submit again.'
const recovery='Check this account in Psy Wallet, then recheck Staging. Do not submit again.'
const invalidLocal='Cannot verify a pending request. Check Psy Wallet activity before continuing.'
const lock=()=>pendingKey(cid,owner)
const ttl=20*60*1000

let owner,pilot,provider,state,session,pending,accepted,hasHosted=false,busy=false,poll,until=0,expiry,handoffTimer,timedOut
let phase='intro',moves=[],result=evaluate(rules,moves),attempt
const playing=()=>phase==='playing'
// Local play and permission to spend are separate. Only the initiating document
// owns the draft. Reading another tab's pending marker never creates a session.
const provisional=()=>session&&session.transport!=='hosted'&&pending?.action==='grant'&&session.nonce===pending.nonce+1
const previousWallet=()=>hasHosted&&!!state?.delegate&&$('previousWallet').checked
// Hosted approval already confirmed the grant. A local snapshot can still
// refer to its predecessor until the next public chain read.
const matchesBackgroundGrant=next=>next.nonce+1===session.nonce||
  (session.transport==='hosted'&&next.active&&next.nonce===session.nonce&&
   next.delegate===session.delegate&&next.policyMatched)
// Background consent covers one handoff. The wallet verifies its grant before
// submitting. Legacy sessions still require a confirmed grant here as well.
const authorized=()=>session?.sessionId&&!session.dispatched&&!pending&&state&&!state.claimed&&session.playUntil>Date.now()&&
  (isBackground(session.background)?matchesBackgroundGrant(state):
    state.active&&state.nonce===session.nonce&&state.delegate===session.delegate&&state.delegateFingerprint===session.fingerprint)
const ready=()=>session&&session.runs.length<2&&(provisional()||authorized())
const backgroundPending=()=>pending?.action==='settle'&&isBackground(pending.background)
const delayed=()=>backgroundPending()&&(pending===timedOut||!Number.isSafeInteger(pending.startedAt)||
  pending.startedAt>Date.now()||Date.now()-pending.startedAt>=ttl)
// A stored intent, a wallet timeout or an observed grant is not an acceptance.
// This in-memory object is unique to the exact submitted owner, nonce
// and runs. Even a byte-identical marker read from storage cannot match it.
const canClose=()=>backgroundPending()&&!delayed()&&accepted?.request===pending&&accepted.owner===owner
// An account lookup must never block free practice. Only begin() captures
// a session for scoring, so a late approval cannot promote a practice round.
const canPlay=()=>!busy||!session||!!pending||session.runs.length===2

// Persist intent only. The handle returned by the extension stays in this tab's memory.
function marker(){
  const value=localStorage.getItem(lock())
  if(value===null)return null
  try{
    const m=value.length<320&&JSON.parse(value)
    if(Number.isInteger(m.nonce)&&m.nonce>=0&&m.nonce<=0xffffffff&&
      (m.action==='grant'||(m.action==='settle'&&m.nonce&&Array.isArray(m.runs)&&m.runs.length===2&&
        m.runs.every(n=>winningScore(n)>0))))return m
  }catch{}
  throw Error(invalidLocal)
}
function clearPending(){
  if(pending&&JSON.stringify(pending)===localStorage.getItem(lock()))localStorage.removeItem(lock())
  clearTimeout(handoffTimer)
  pending=null
  timedOut=accepted=null
}
function status(message='',error=false){
  text('status',message)
  $('status').toggleAttribute('data-error',error)
}

// A timer changes the guidance only. It cannot establish a failed submission
// or free the nonce. Reloading the page never starts another 20-minute wait.
function watchHandoff(){
  if(!backgroundPending()||delayed())return
  const request=pending
  handoffTimer=setTimeout(()=>{
    if(pending!==request)return
    timedOut=request
    accepted=null
    clearTimeout(poll)
    status(recovery,true)
    draw()
  },Math.max(0,request.startedAt+ttl-Date.now()))
}

const grantLabel=document.createElement('span'),clock=document.createElement('span')
clock.id='timeLeft'
$('grant').append(grantLabel,clock)
function updateClock(){
  if(clock.hidden||!session?.playUntil)return
  const secs=Math.max(0,Math.ceil((session.playUntil-Date.now())/1000))
  text(clock,' · '+duration(secs)+' left to play')
}

function draw(roundOnly=false){
  hide('connect',readOnly||pilot||playing())
  hide('start',playing())
  hide('controls',!playing())
  $('start').toggleAttribute('disabled',!canPlay())
  const practice=phase==='done'?'Practice again':'Free practice'
  // Guest rounds change only the game controls. Account and receipt reads
  // always do a full render, including any that finish during practice.
  if(roundOnly&&!owner&&!receiptMode)return text('start',practice)
  const claimed=state?.claimed,active=!!ready(),queued=backgroundPending()
  const scores=claimed?state.scores:(queued?pending.runs:session?.runs??[]).map(winningScore)
  const local=!!provisional()
  const background=isBackground(session?.background)
  const handedOff=canClose()
  const hosted=(session?.transport??pending?.transport)==='hosted'
  const preparing=hosted&&pending?.action==='grant'&&!!session
  const saved=handedOff&&hosted&&!!accepted?.jobId
  const hostedOffer=!!pilot&&hasHosted&&!previousWallet()
  const delayedJob=delayed()
  const settling=pending?.action==='settle'||(!claimed&&!local&&scores.length===2)
  const unsentWins=session?.runs.length===2&&!session.submitting&&authorized()
  const count=scores.length
  const label=local?'Local':'Session'
  hide('end',!active||local||playing())
  text('mode',playing()?(!active||attempt!==session?'Free practice':label+' · '+(count+1)+'/2'):
    active?label+' · '+count+'/2':claimed?'NFT verified':delayedJob?'Unconfirmed':saved?'Wins saved':pending?'Pending':'Free practice')
  $('reward').toggleAttribute('data-saved',saved||!!claimed)
  text('reward',releaseMismatch?'Practice only':claimed?'NFT confirmed':delayedJob?'Check Psy Wallet':saved?'Safe to quit Chrome':
    preparing?'Preparing your session':handedOff?(pending.background===arcadeMode?'Safe to close this tab':'Safe to close'):
    queued?(session?'Sending both wins':'Checking settlement'):unsentWins?'Both wins in this tab':settling?'Settling both wins':
    local?(count===2?'Two wins queued':count?'One win saved':'Play while we confirm'):pending?'Checking grant':
    active?(count?'One win to go':'Session ready'):receiptMode?'Public receipt':live?'Win twice to collect':'Practice only')
  wins.forEach((node,i)=>{
    text(node,scores[i]==null?'—':scores[i]+' pts')
    node.parentElement.classList.toggle('won',scores[i]!=null)
  })
  let renewalBlocked=false
  if(pilot&&state&&!claimed&&!active&&!pending){
    try{renewalBlocked=hostedRenewalBlocked(cid,owner,state,hasHosted)}catch{renewalBlocked=true}
  }
  const keepPlaying='Keep this game open until Psy Wallet accepts your wins.'
  text('help',renewalBlocked?'A paid grant may still be active. Check Psy Wallet and wait for verified expiry. Practice is free.':
    releaseMismatch?'This release does not match the reviewed contract. Practice only. Do not approve or pay.':
    claimed?state.total+' points · Non-transferable':
    receiptMode?state?'No NFT for owner '+owner+' at checkpoint '+state.cp+'.':'Checking the public receipt. No wallet required.':
    delayedJob?'NFT unconfirmed. Saved scores alone do not prove delivery. Keep this profile, check the same account in Psy Wallet and recheck Staging. Do not approve or submit again.':
    preparing?'First setup takes about 1–3 minutes. Approval costs a fee even if you leave. Practice does not count.':
    unsentWins?'Both wins are in this tab, not submitted. Restore the same wallet and check Staging to retry this session.':
    saved?'Both wins saved. Settlement continues after Chrome closes. Check the on-chain receipt to confirm your NFT.':
    hosted&&settling?(session?'Keep this game open until the service saves both wins.':
      'Delivery unconfirmed. Checking Staging for your NFT.'):
    hosted&&active?(playing()&&attempt!==session?'Finish this practice round, then start a new round for your NFT.':
      'Score at least '+target+' in each of two rounds. After your second win, wait for the service to save both scores.'):
    handedOff?'Psy Wallet will settle both wins and notify you when Twin Orbits arrives.':
    queued?(session?keepPlaying:'Settlement pending. Checking Staging for your NFT.'):
    background?(local?'Play now. Wins stay here until you approve in Psy Wallet.':count===2?keepPlaying:
      'Win twice within 9 minutes. Score at least '+target+' each time. Psy Wallet will settle both wins and notify you on arrival.'):
    local?(count===2?'Both wins saved in this tab. They submit after grant verification.':
      'Score '+target+' twice. Wins stay here until Psy Wallet and Staging confirm the grant.'):
    settling?'Keep this tab open and Psy Wallet unlocked until confirmation. You can practice or switch tabs.':
    pending?'Checking a previous request. Keep this tab open. Practice scores do not count.':
    active?'Reach '+target+' twice. Losses keep your first win. Your second win sends both replays automatically.':
    !live?'Free practice needs no wallet and earns no NFT.':
    hostedOffer?hostedAdmissionNotice:
    pilot?'Play on approval. Both winning replays go public automatically. Allow up to 2.000128 test PSY.':
    'Approve one SD Key session in Psy Wallet. Score at least '+target+' twice to mint automatically. Practice does not count.')
  hide('grant',!state)
  if(state)text(grantLabel,'Owner '+owner+
    (delayedJob?' · Receipt unconfirmed':saved?' · Job '+accepted.jobId.slice(0,10)+'…':
      preparing?' · Setup pending':background?' · '+(local?'Approval pending':'One session approved'):queued?' · Settlement pending':
      local?' · Grant pending':state.delegate?' · Delegate '+state.delegate+(claimed?' · Execution checkpoint '+state.execution:
      state.active?' · Grant through checkpoint '+state.deadline:state.deadline?' · Grant expired':' · Grant revoked'):' · No grant'))
  hide('timeLeft',!active||!background||local)
  if(clock.hidden)text(clock,'')
  else updateClock()
  hide('authorize',readOnly||!pilot||!state||claimed||pending||active||playing()||settling||renewalBlocked)
  text('authorize',hostedOffer?(state?.nonce?'Check access & prepare renewal':'Check access & prepare session'):
    state?.nonce?'Renew in Psy Wallet':'Authorize in Psy Wallet')
  hide('legacyChoice',$('authorize').hidden||!hasHosted||!state?.delegate)
  const hostedTerms=hosted||(!session&&!pending&&hostedOffer)
  hide('privateTerms',hostedTerms)
  hide('hostedTerms',!hostedTerms)
  hide('check',!owner||claimed||playing()||busy&&pending)
  hide('terms',readOnly||claimed)
  hide('receipt',!claimed)
  hide('print',!claimed)
  if(claimed){
    text('printToken','Contract #'+cid+' · '+state.tokenId)
    $('token').value=state.tokenId
    text('verified','Verified at checkpoint '+state.cp)
    $('receiptURL').value=playURL+(legacy?'?':'&')+'owner='+owner
  }
  text('start',active?'Play for win '+(count+1)+' of 2':delayedJob?'Free practice':
    settling||local||preparing?'Practice while you wait':practice)
  for(const id of ['previousWallet','connect','authorize','check','end'])$(id).toggleAttribute('disabled',busy)
}

function snapshot(){
  text('turn',String(moves.length))
  text('score',String(result.points))
  if(moves.length)ticks[moves.length-1].classList.toggle('filled',true)
  else ticks.forEach(tick=>tick.classList.toggle('filled',false))
  $('scene').contentWindow?.postMessage({type:'psy:state',phase,turn:moves.length,state:result.state,
    points:result.points,target:rules.target,turns:rules.turns,last:moves.at(-1)??null,won:phase==='done'&&result.win},'*')
}

async function run(work){
  if(busy)return
  clearTimeout(poll)
  busy=true
  draw()
  try{await work()}catch(error){
    if(!pending&&session?.runs.length===2&&session.dispatched)session=null
    status(error?.message||'Unable to verify the session. Check Psy Wallet.',true)
  }finally{
    busy=false
    draw()
    if(pending&&!delayed()&&Date.now()<until)poll=setTimeout(()=>run(refresh),4000)
  }
}

// Either the second win or wallet permission can arrive last. Only this
// transition may submit, including when a practice round is in progress.
async function settleWins(){
  if(!authorized()||session.runs.length!==2)return
  await sendWinsOnce(session,markDispatched=>send('settle',markDispatched))
}

async function refresh(read=arcade.read(owner)){
  const next=await read
  if(state&&next.cp<state.cp)throw Error('Staging returned an older checkpoint. Check again.')
  // A missing marker in another tab cannot rule out an in-flight wallet job.
  if(!receiptMode&&!backgroundPending()){
    pending=marker()
    watchHandoff()
  }
  const background=isBackground(session?.background)
  const changed=background
    ? !next.claimed&&!matchesBackgroundGrant(next)
    : session&&next.nonce===session.nonce&&(next.delegate!==session.delegate||next.delegateFingerprint!==session.fingerprint)
  if(changed){
    session=null
    throw Error(background?'The grant changed. Check Psy Wallet before continuing.':
      'The delegate or registered fingerprint changed. Check Psy Wallet.')
  }
  if(pending?.action==='settle'&&next.claimed&&
    (next.settled!==pending.nonce||pending.runs.some((n,i)=>n!==next.runs[i])))
    throw Error('Another settlement owns this receipt. Check Psy Wallet activity.')
  // A reader may see the grant before the authorizing tab receives its
  // handle. Only the original call, a verified receipt or expiry can free it.
  if(pending){
    const grant=pending.action==='grant',hosted=pending.transport==='hosted'
    if(next.claimed||grant&&next.nonce>pending.nonce){
      if(!grant||!hosted)clearPending()
      else if(next.claimed||!hostedRenewalBlocked(cid,owner,next,true))await exclusive(lock(),clearPending)
    }else if(canClearHostedSettlement(cid,owner,next,pending))await exclusive(lock(),clearPending)
  }
  const invalidate=background?!!pending:!pending&&(!next.active||session?.nonce!==next.nonce)
  if(next.claimed||invalidate)session=null
  state=next
  status(delayed()?recovery:canClose()?keepOpen():backgroundPending()?checking:pending?waiting:'',delayed())
  if(!pending&&session?.runs.length===2)await settleWins()
}
async function connect(){
  status('Connecting to Psy Wallet…')
  const wallet=window.psy,connected=await connectPilot()
  if(wallet!==window.psy||!account(connected.uid))throw Error('Reconnect a registered Psy Staging account.')
  // These independent reads share no authorization. Keep subsequent grant
  // checks fresh and ordered under the account lock.
  status('Checking your account and contract on Psy Staging…')
  const [offer,read]=await Promise.allSettled([offersHosted(wallet,cid,arcade),arcade.read(connected.uid)])
  if(wallet!==window.psy||offer.status!=='fulfilled')throw Error('Reconnect the same Staging account.')
  hasHosted=offer.value
  $('previousWallet').checked=false
  pilot=connected
  provider=wallet
  owner=connected.uid
  until=Date.now()+ttl
  if(read.status==='rejected')throw read.reason
  await refresh(read.value)
}

function remember(response,draft){
  const {delegate,sessionId,expiresAt}=response
  if(response.background!==draft.background||typeof sessionId!=='string'||!sessionId||
     !Number.isSafeInteger(expiresAt)||expiresAt<=Date.now())
    throw Error('The wallet returned an invalid or expired session.')
  if(draft.transport==='hosted'){
    if(!validHostedGrant(response,owner,draft.nonce,state.delegate))throw Error(waiting)
    draft.delegate=delegate
  }else if(response.transport==='hosted')throw Error(waiting)
  if(!draft.background){
    if(!account(delegate)||delegate===owner)throw Error('The wallet returned an invalid delegate.')
    Object.assign(draft,{delegate,fingerprint:fingerprintHex(response.fingerprint)})
  }
  if(session!==draft)throw Error('The local session changed. Check Psy Wallet.')
  // Preserve object identity so a flight in progress can finish normally.
  const playUntil=isBackground(draft.background)?playDeadline(expiresAt,draft.transport):expiresAt
  if(playUntil<=Date.now())throw Error(draft.transport==='hosted'?waiting:'Session blocked: Play time ended. Renew in Psy Wallet.')
  Object.assign(draft,{sessionId,expiresAt,playUntil})
  clearTimeout(expiry)
  function tick(){
    if(session!==draft||pending?.action==='settle')return
    const ms=playUntil-Date.now()
    if(ms>0){
      updateClock()
      expiry=setTimeout(tick,Math.min(ms,1000))
      return
    }
    session=null
    status('Play time ended. Renew in Psy Wallet to start two new rounds.',true)
    draw()
  }
  tick()
}

async function send(action,markDispatched){
  if(readOnly||!pilot||pending||!state||state.claimed)return
  const settle=action==='settle'
  if(settle&&typeof markDispatched!=='function')throw Error('Missing this session’s one-time handoff.')
  const nonce=settle?session?.nonce:state.nonce
  if(!settle){
    status('Checking your grant…')
    await refresh()
    if(pending||state.claimed||nonce!==state.nonce)return
  }
  if(settle&&(!authorized()||session.runs.length!==2))
    throw Error('The grant changed or expired. Renew before playing again.')
  try{
    await requireActivePilot(provider,pilot.address,owner)
  }catch{
    if(settle)throw Error('Both wins are still in this tab. Reconnect the same Psy Staging wallet account and check again.')
    pilot=session=state=null
    owner=null
    throw Error('Unlock Psy Wallet on Staging and reconnect.')
  }
  await exclusive(lock(),async()=>{
    // The provider can change while the browser acquires the cross-tab lock.
    // Never give a session handle to a replacement provider.
    await requireActivePilot(provider,pilot.address,owner)
    const auth=settle?session:await prepareAuthorization(pilot.address,owner,cid,nonce,arcade,legacy,previousWallet())
    if(!auth)throw Error('The session expired. Renew in Psy Wallet.')
    const {background,transport}=auth
    const hosted=transport==='hosted'
    if(!settle&&hosted&&!hasHosted){
      hasHosted=true
      throw Error(hostedAdmissionNotice)
    }
    if(!settle&&hasHosted&&!previousWallet()&&!hosted)
      throw Error('Hosted settlement is unavailable. Reconnect Psy Wallet before continuing.')
    pending=marker()
    if(pending)throw Error(waiting)
    if(settle&&(!authorized()||nonce!==session.nonce))throw Error('The session expired. Renew in Psy Wallet.')
    const runs=settle?session.runs.slice():undefined,started=Date.now()
    const request={action,nonce,background,transport,runs,startedAt:settle&&background?started:undefined}
    // Hosted approval spends immediately. Preserve the grant request on
    // reload or an uncertain response, just like a settlement handoff.
    if(!background||settle||hosted)reservePendingIntent(lock(),request)
    pending=request
    watchHandoff()
    if(!settle)session={nonce:nonce+1,runs:[],background,transport}
    const waitingFor=hosted?(settle?'Sending both wins. Wait for confirmation before closing.':
      'Keep this tab open for setup, wallet approval and grant confirmation.'):
      background?(settle?'Waiting for Psy Wallet to accept both wins.':'Review this one-use session in Psy Wallet.'):
      settle?'No second approval needed.':
      'Keep this tab open and Psy Wallet unlocked. You can switch tabs.'
    status(waitingFor)
    draw()
    const timer=setInterval(()=>{
      if(!delayed())status(waitingFor+' · '+duration(Math.floor((Date.now()-started)/1000)))
    },10000)
    try{
      if(settle){
        const reply=await execute(session.sessionId,owner,nonce,...runs,provider,markDispatched)
        if(background){
          if(provider!==window.psy||!validHandoff(reply,background,transport,owner,nonce))throw Error(checking)
          accepted={owner,request,jobId:hosted?reply.jobId:undefined}
          session=null
          clearTimeout(expiry)
          status(delayed()?recovery:keepOpen(),delayed())
        }
      }else {
        const draft=session
        const consent=await auth.request()
        if(provider!==window.psy||(hosted&&localStorage.getItem(lock())!==JSON.stringify(request)))throw Error(waiting)
        remember(consent,draft)
        if(background){
          if(hosted){
            rememberHostedGrant(cid,owner,draft.nonce,consent.delegate,state.cp)
            clearPending()
          }else pending=null
          status(hosted?'Grant confirmed. Start a new round to earn your NFT.':'Keep this game open until Psy Wallet accepts both wins.')
        }
      }
    }catch(error){
      if(settle&&session&&!session.dispatched){
        // The wrapper refused locally, before passing the handle to a wallet.
        clearPending()
        throw error
      }
      if(!settle||background)session=null
      if(background&&!settle&&!hosted)pending=null
      if(refusedBeforeSubmission(error)){
        clearPending()
        session=null
        const message=String(error?.error?.message||error?.error||error?.message||error)
        throw Error(/^Unsupported method: psy_|^Not Support$/i.test(message)?'Update Psy Wallet to a Staging build with SD Key sessions.':
          /^Session blocked:/i.test(message)?message:'Cancelled in Psy Wallet.')
      }
      throw Error(!background?waiting:settle?checking:hosted?waiting:'Unable to verify consent. Check Psy Wallet before continuing.')
    }finally{
      clearInterval(timer)
      until=Date.now()+ttl
    }
  })
  if(settle&&backgroundPending())return
  if(!settle&&isBackground(session?.background))return settleWins()
  status('Confirming on Psy Staging…')
  await refresh()
}

// Focus only once per visible transition. Moving focus synchronously just
// after changing hidden controls forces layout on every fast restart.
let focusFrame
function renderRound(){
  draw(true)
  cancelAnimationFrame(focusFrame)
  const source=document.activeElement,round=phase
  focusFrame=requestAnimationFrame(()=>{
    if(phase!==round||document.hidden)return
    if(document.activeElement===source||document.activeElement===document.body)
      $(playing()?'move1':'start').focus({preventScroll:true})
  })
}
function begin(){
  if(playing()||!canPlay())return
  attempt=ready()?session:null
  moves=[]
  phase='playing'
  result=evaluate(rules,moves)
  $('round').textContent=legacy?'Drift to fill both fuel cells before the wind.':route==='moon-mirror'?'Direct follows the moon. Mirror swaps sides.':'Reach '+target+' points in '+rules.turns+' turns.'
  snapshot()
  renderRound()
}
function choose(button){
  if(!playing()||document.hidden)return
  moves.push(button)
  if(moves.length<rules.turns){
    const [state,gain]=rules.table[result.state][button]
    result={state,points:result.points+gain}
    $('round').textContent=buttons[button-1]+' · +'+gain+' points'
    return snapshot()
  }
  // Only the canonical replay can award a win or supply the packed moves.
  phase='done'
  result=evaluate(rules,moves)
  const forReward=attempt&&attempt===session&&ready()
  $('round').textContent=(result.win?(forReward?'You won!':'Practice win'):'Try again')+' · '+result.points+' points'
  snapshot()
  attempt=null
  if(forReward){
    if(result.win){
      session.runs.push(result.moves)
      if(session.runs.length===2&&authorized()&&!busy)return void run(settleWins)
      if(session.runs.length===1&&!pending)status('First win saved in this tab. Keep Psy Wallet unlocked.')
    }else if(!pending)status(session.runs.length?'Your first win is kept in this tab for this session. Try again before it expires.':'Try again in this session.')
  }
  renderRound()
}

$('previousWallet').onchange=()=>{if(!busy)draw()}
$('connect').onclick=()=>{if(!readOnly&&!pilot)run(connect)}
$('authorize').onclick=()=>{if(!readOnly&&pilot&&state&&!pending&&!ready())run(()=>send('grant'))}
$('check').onclick=()=>{if(owner)run(refresh)}
$('end').onclick=()=>{if(!readOnly&&ready())run(async()=>{
  const ending=session
  await requireActivePilot(provider,pilot.address,owner)
  if(session!==ending||!ready())throw Error('The session changed. Check Psy Wallet.')
  const {sessionId,background,transport}=ending
  session=null
  clearTimeout(expiry)
  await end(sessionId,provider)
  status(transport==='hosted'?'Session ended. The paid grant remains until it expires or is revoked.':
    background?'Session ended. No replays were submitted.':
    'Browser session ended. The on-chain grant remains until it expires or is revoked.')
})}
$('start').onclick=begin
buttons.forEach((_,i)=>$('move'+(i+1)).onclick=()=>choose(i+1))
document.addEventListener('keydown',event=>{
  if(!playing()||event.ctrlKey||event.metaKey||event.altKey||event.isComposing)return
  const n={'ArrowLeft':1,'1':1,'ArrowRight':2,'2':2,'3':3}[event.key]
  if(event.repeat&&['Enter','Space'].includes(event.code))event.preventDefault()
  if(n&&n<=buttons.length){event.preventDefault();if(!event.repeat)choose(n)}
})
$('print').onclick=()=>{if(state?.claimed)window.print()}
$('copy').onclick=async()=>{
  if(!state?.claimed)return
  try{await navigator.clipboard.writeText($('receiptURL').value);status('Public receipt link copied.')}
  catch{$('receiptURL').hidden=false;$('receiptURL').select();status('Copy the selected public link.')}
}
$('scene').onload=snapshot
$('scene').srcdoc=sceneDocument(scene)
draw()
$('loading').hidden=true
document.querySelector('.stage').hidden=false
if(receiptMode){
  document.body.classList.add('readOnly')
  try{
    if(query.getAll('owner').length!==1)throw Error('Use one owner per receipt.')
    owner=parseOwner(query.get('owner'))
    run(refresh)
  }catch(error){$('help').textContent='Receipt unavailable.';status(error.message,true)}
}

}
mount().catch(()=>{
  $('loading').textContent='Game unavailable. Check the game release and deployment files.'
  $('loading').hidden=false
  document.querySelector('.stage').hidden=true
})

import {activeUid,connectPilot,exclusive} from './chain.js'
import {sceneDocument} from './creator-player.js'
import {evaluate,validateGame} from './creator-rules.js'
import {account,fingerprintHex,parseOwner,publicGame,winningScore as checkedScore} from './aster-chain.js'
import {backgroundMode,prepareAuthorization,offersHosted,execute,end} from './aster-wallet.js'
import {arcadeMode,openArcadeGame,pendingKey,playDeadline,validHostedGrant,validHandoff,refusedBeforeSubmission} from './arcade-session.js'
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
if(route==='release'&&!arcade)throw Error('Invalid deployment.')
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
  $('controls').replaceChildren(...buttons.map((label,i)=>{
    const b=document.createElement('button'),key=document.createElement('kbd'),span=document.createElement('span')
    b.id='move'+(i+1)
    b.setAttribute('aria-keyshortcuts',String(i+1))
    key.textContent=i+1
    span.textContent=label
    b.append(key,span)
    return b
  }))
  if(!live){
    document.querySelector('.badge .overline').textContent='Arcade demo'
    document.querySelector('.wins').hidden=true
    $('play').href=playURL
    $('play').textContent='Play '+game.title+' on Staging →'
  }
}
if(!live&&receiptMode)throw Error('This practice game has no receipts.')
const waiting='Waiting for confirmation. Check Psy Wallet activity or recheck Staging. Do not submit again.'
const keepOpen=()=>pending?.transport==='hosted'?
  'Your NFT is pending. Reopen Psy Wallet to check your receipt.':
  pending?.transport==='relay'?
  'Keep Chrome open and Psy Wallet unlocked until the wallet says “Safe to quit Chrome”.':
  'Keep Chrome open and Psy Wallet unlocked. You can close this game.'
const checking='Keep Chrome open and check Psy Wallet. Do not submit again.'
const recovery='Review this account’s activity in Psy Wallet, then check on-chain status here. Do not submit again.'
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
const authorized=()=>session?.sessionId&&!pending&&state&&!state.claimed&&session.playUntil>Date.now()&&
  (isBackground(session.background)?matchesBackgroundGrant(state):
    state.active&&state.nonce===session.nonce&&state.delegate===session.delegate&&state.delegateFingerprint===session.fingerprint)
const ready=()=>session&&session.runs.length<2&&(provisional()||authorized())
const backgroundPending=()=>pending?.action==='settle'&&isBackground(pending.background)
const delayed=()=>backgroundPending()&&(pending===timedOut||!Number.isSafeInteger(pending.startedAt)||
  pending.startedAt>Date.now()||Date.now()-pending.startedAt>=ttl)
// A stored intent, a wallet timeout or an observed grant is not an acceptance.
const canClose=()=>backgroundPending()&&!delayed()&&!!accepted&&accepted.owner===owner&&accepted.nonce===pending.nonce&&
  accepted.runs.every((run,i)=>pending.runs[i]===run)
const canPlay=()=>!busy||!!pending||session?.runs.length===2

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
  $('status').textContent=message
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

function updateClock(){
  const clock=$('timeLeft')
  if(!clock||!session?.playUntil)return
  const secs=Math.max(0,Math.ceil((session.playUntil-Date.now())/1000))
  clock.textContent=' · '+Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0')+' left to play'
}

function draw(){
  const claimed=state?.claimed,active=!!ready()
  const scores=claimed?state.scores:(backgroundPending()?pending.runs:session?.runs??[]).map(winningScore)
  const local=!!provisional()
  const background=isBackground(session?.background)
  const handedOff=canClose()
  const hosted=(session?.transport??pending?.transport)==='hosted'
  const preparing=hosted&&pending?.action==='grant'&&!!session
  const hostedReady=hosted&&active&&!!session?.sessionId
  const saved=handedOff&&hosted&&!!accepted?.jobId
  const hostedOffer=!!pilot&&hasHosted&&!previousWallet()
  const delayedJob=delayed()
  const settling=pending?.action==='settle'||(!claimed&&!local&&scores.length===2)
  const count=scores.length
  const label=local?'Local':'Session'
  $('end').hidden=!active||local||playing()
  $('network').textContent=live?'Psy Staging · #'+cid:'Psy Arcade'
  $('mode').textContent=playing()?(!active||attempt!==session?'Free practice':label+' · '+(count+1)+'/2'):
    active?label+' · '+count+'/2':claimed?'NFT verified':delayedJob?'Unconfirmed':saved?'Wins saved':pending?'Pending':'Free practice'
  $('reward').toggleAttribute('data-saved',saved||!!claimed)
  $('reward').textContent=claimed?'NFT confirmed':delayedJob?'Check Psy Wallet':saved?'Safe to quit Chrome':
    preparing?'Preparing your session':handedOff?(pending.background===arcadeMode?'Safe to close this tab':'Safe to close'):
    backgroundPending()?(session?'Sending both wins':'Checking settlement'):settling?'Settling both wins':
    local?(count===2?'Two wins queued':count?'One win saved':'Play while we confirm'):pending?'Checking grant':
    active?(count?'One win to go':'Session ready'):receiptMode?'Public receipt':live?'Win twice to collect':'Practice only'
  for(const [i,id] of ['first','second'].entries()){
    $(id).classList.toggle('won',scores[i]!=null)
    $(id).querySelector('strong').textContent=scores[i]!=null?scores[i]+' pts':'—'
  }
  $('help').textContent=claimed?state.total+' points · Non-transferable':
    receiptMode?state?'No NFT for owner '+owner+' at checkpoint '+state.cp+'.':'Checking the public receipt. No wallet required.':
    delayedJob?'We could not confirm your NFT. Your two scores are saved. No further transaction will be sent from this page.':
    preparing?'First setup can take 1–3 minutes before Psy Wallet opens. Approving starts a paid grant, even if you leave. Practice rounds are separate.':
    saved?'Both wins are saved. The settlement service will finish your transaction and mint Twin Orbits if the chain confirms it.':
    hosted&&settling?(session?'Keep this game open for a few seconds while the service saves both wins.':
      'This tab has no delivery confirmation. We’ll keep checking Staging for your NFT.'):
    hostedReady?(playing()&&attempt!==session?'Finish this practice round, then start a new round for your NFT.':
      'Score at least '+target+' in each of two rounds. After your second win, wait for the service to save both scores.'):
    handedOff?'Psy Wallet has both wins. It will settle them in the background and notify you when Twin Orbits arrives.':
    backgroundPending()?(session?'Keep this game open until Psy Wallet accepts your wins.':
      'Your settlement is pending. This page checks Staging for your NFT automatically.'):
    background?(local?'Play now. Wins stay in this tab until you approve the session in Psy Wallet.':
      count===2?'Keep this game open until Psy Wallet accepts your wins.':
      'Win twice within 9 minutes. Score at least '+target+' each time. Psy Wallet will settle both wins and notify you when your NFT arrives.'):
    local?(count===2?'Both wins are saved in this tab. They submit automatically once the grant is verified.':
      'Score '+target+' or more twice. Your wins stay in this tab until Psy Wallet and Staging confirm the grant.'):
    settling?'You can switch tabs or practice. Keep this tab open and Psy Wallet unlocked. Your NFT appears here after confirmation.':
    pending?'Checking a previous request. Keep this tab open. Practice scores do not count.':
    active?'Score '+target+' or more to win. A loss keeps your earlier win. Your second win automatically submits both replays.':
    !live?'Play for free without a wallet. Practice rounds do not count toward the NFT.':
    hostedOffer?'First setup takes about 1–3 minutes before the wallet prompt. Approval starts a grant costing up to 2.000128 test PSY, even if you leave before winning.':
    pilot?'Play as soon as you approve. Both winning replays go public automatically. Allow up to 2.000128 test PSY.':
    'Approve one SD Key session in Psy Wallet. Score '+target+' or more twice to mint automatically. Free practice is separate.'
  $('grant').hidden=!state
  if(state)$('grant').textContent='Owner '+owner+
    (delayedJob?' · Receipt unconfirmed':saved?' · Job '+accepted.jobId.slice(0,10)+'…':
      preparing?' · Setup pending':background?' · '+(local?'Approval pending':'One session approved'):backgroundPending()?' · Settlement pending':
      local?' · Grant pending':state.delegate?' · Delegate '+state.delegate+(claimed?' · Execution checkpoint '+state.execution:
      state.active?' · Grant through checkpoint '+state.deadline:state.deadline?' · Grant expired':' · Grant revoked'):' · No grant')
  if(active&&background&&!local&&session.playUntil){
    const clock=document.createElement('span')
    clock.id='timeLeft'
    $('grant').append(clock)
    updateClock()
  }
  $('connect').hidden=!live||receiptMode||!!pilot||playing()
  $('authorize').hidden=receiptMode||!pilot||!state||!!claimed||!!pending||active||playing()||settling
  $('authorize').textContent=hostedOffer?(state?.nonce?'Prepare renewal':'Prepare session'):
    state?.nonce?'Renew in Psy Wallet':'Authorize in Psy Wallet'
  $('legacyChoice').hidden=$('authorize').hidden||!hasHosted||!state?.delegate
  $('previousWallet').disabled=busy
  const hostedTerms=hosted||(!session&&!pending&&hostedOffer)
  $('privateTerms').hidden=hostedTerms
  $('hostedTerms').hidden=!hostedTerms
  $('check').hidden=!owner||!!claimed||playing()||busy&&!!pending
  $('play').hidden=live&&!receiptMode
  $('terms').hidden=!live||receiptMode||!!claimed
  $('receipt').hidden=$('print').hidden=!claimed
  if(claimed){
    $('printToken').textContent='Contract #'+cid+' · '+state.tokenId
    $('token').value=state.tokenId
    $('verified').textContent='Verified at checkpoint '+state.cp
    $('receiptURL').value=playURL+(legacy?'?':'&')+'owner='+owner
  }
  $('start').hidden=playing()
  $('start').textContent=active?'Play for win '+(count+1)+' of 2':delayedJob?'Free practice':
    settling||local||preparing?'Practice while you wait':phase==='done'?'Practice again':'Free practice'
  $('controls').hidden=!playing()
  $('start').disabled=!canPlay()
  for(const id of ['connect','authorize','check','end'])$(id).disabled=busy
}

function snapshot(){
  $('turn').textContent=moves.length
  $('score').textContent=result.points
  document.querySelectorAll('.ticks i').forEach((tick,i)=>tick.classList.toggle('filled',i<moves.length))
  $('scene').contentWindow?.postMessage({type:'psy:state',phase,turn:moves.length,state:result.state,
    points:result.points,target:rules.target,turns:rules.turns,last:moves.at(-1)??null,won:phase==='done'&&result.win},'*')
}

function schedule(){
  clearTimeout(poll)
  if(!busy&&pending&&!delayed()&&Date.now()<until)poll=setTimeout(()=>run(refresh),4000)
}
async function run(work){
  if(busy)return
  clearTimeout(poll)
  busy=true
  draw()
  try{await work()}catch(error){
    if(!pending&&session?.runs.length===2)session=null
    status(error?.message||'Unable to verify the session. Check Psy Wallet.',true)
  }finally{busy=false;draw();schedule()}
}

// Either the second win or wallet permission can arrive last. Only this
// transition may submit, including when a practice round is in progress.
async function settleWins(){
  if(!authorized()||session.runs.length!==2||session.submitting)return
  session.submitting=true
  await send('settle')
}

async function refresh(){
  const next=await arcade.read(owner)
  if(state&&next.cp<state.cp)throw Error('Staging returned an older checkpoint. Check again.')
  // A missing marker in another tab cannot rule out an in-flight wallet job.
  if(!receiptMode&&!backgroundPending()){
    pending=marker()
    watchHandoff()
  }
  const background=isBackground(session?.background)
  if(background&&!next.claimed&&!matchesBackgroundGrant(next)){
    session=null
    throw Error('The grant changed. Check Psy Wallet before continuing.')
  }
  if(!background&&session&&next.nonce===session.nonce&&
     (next.delegate!==session.delegate||next.delegateFingerprint!==session.fingerprint)){
    session=null
    throw Error('The delegate or registered fingerprint changed. Check Psy Wallet.')
  }
  if(pending?.action==='settle'&&next.claimed&&
    (next.settled!==pending.nonce||pending.runs.some((n,i)=>n!==next.runs[i])))
    throw Error('Another settlement owns this receipt. Check Psy Wallet activity.')
  if(pending&&(next.claimed||(pending.action==='grant'&&next.nonce>pending.nonce))){
    // Another tab may observe the grant before the wallet has returned its
    // session handle. Only remove this marker after the originating call ends.
    if(pending.transport==='hosted'&&pending.action==='grant')await exclusive(lock(),clearPending)
    else clearPending()
  }
  const invalidate=background?!!pending:!pending&&(!next.active||session?.nonce!==next.nonce)
  if(next.claimed||invalidate)session=null
  state=next
  status(delayed()?recovery:canClose()?keepOpen():backgroundPending()?checking:pending?waiting:'',delayed())
  if(!pending&&session?.runs.length===2)await settleWins()
}
async function connect(){
  status('Connecting to Psy Wallet…')
  const wallet=window.psy
  const connected=await connectPilot()
  if(wallet!==window.psy||!account(connected.uid))throw Error('Reconnect a registered Psy Staging account.')
  hasHosted=await offersHosted(wallet,cid)
  if(wallet!==window.psy)throw Error('Reconnect the same Staging account.')
  $('previousWallet').checked=false
  pilot=connected
  provider=wallet
  owner=connected.uid
  until=Date.now()+ttl
  status('Checking your account and contract on Psy Staging…')
  await refresh()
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
  if(playUntil<=Date.now())throw Error('Session blocked: Play time ended. Renew in Psy Wallet.')
  const saved=Object.assign(draft,{sessionId,expiresAt,playUntil})
  clearTimeout(expiry)
  function tick(){
    if(session!==saved||pending?.action==='settle')return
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

async function send(action){
  if(receiptMode||!pilot||pending||!state||state.claimed)return
  const settle=action==='settle'
  const nonce=settle?session?.nonce:state.nonce
  if(!settle){
    status('Checking your grant…')
    await refresh()
    if(pending||state.claimed||nonce!==state.nonce)return
  }
  if(settle&&(!authorized()||session.runs.length!==2))
    throw Error('The grant changed or expired. Renew before playing again.')
  try{
    if(provider!==window.psy||await activeUid(provider,pilot.address)!==owner)throw Error()
  }catch{
    pilot=session=state=null
    owner=null
    throw Error('Unlock Psy Wallet on Staging and reconnect.')
  }
  await exclusive(lock(),async()=>{
    // The provider can change while the browser acquires the cross-tab lock.
    // Never give a session handle to a replacement provider.
    if(provider!==window.psy)throw Error('Reconnect Psy Wallet on Staging.')
    const auth=settle?null:await prepareAuthorization(pilot.address,owner,cid,nonce,arcade,legacy,previousWallet())
    const background=settle?session?.background:auth.background
    const transport=settle?session?.transport:auth.transport
    const hosted=transport==='hosted'
    if(!settle&&hosted&&!hasHosted){
      hasHosted=true
      throw Error('Hosted settlement is available. Review the grant cost before starting.')
    }
    if(!settle&&hasHosted&&!previousWallet()&&!hosted)
      throw Error('Hosted settlement is unavailable. Reconnect Psy Wallet before continuing.')
    pending=marker()
    if(pending)throw Error(waiting)
    if(settle&&(!authorized()||nonce!==session.nonce))throw Error('The session expired. Renew in Psy Wallet.')
    const runs=settle?session.runs.slice():undefined
    const started=Date.now()
    const request={action,nonce,background,transport,...(settle?{runs}:{}),...(settle&&background?{startedAt:started}:{})}
    // Hosted approval spends immediately. Preserve the grant request on
    // reload or an uncertain response, just like a settlement handoff.
    if(!background||settle||hosted)localStorage.setItem(lock(),JSON.stringify(request))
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
      if(delayed())return
      const seconds=Math.floor((Date.now()-started)/1000)
      status(waitingFor+' · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'))
    },10000)
    try{
      if(settle){
        const reply=await execute(session.sessionId,owner,nonce,...runs)
        if(background){
          if(provider!==window.psy||!validHandoff(reply,background,transport,owner,nonce))throw Error(checking)
          accepted={owner,nonce,runs,...(hosted?{jobId:reply.jobId}:{})}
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
          if(hosted)clearPending()
          else pending=null
          status(hosted?'Grant confirmed. Start a new round to earn your NFT.':'Keep this game open until Psy Wallet accepts both wins.')
        }
      }
    }catch(error){
      if(!settle||background)session=null
      const message=String(error?.error?.message||error?.error||error?.message||error)
      const blocked=/^Session blocked:/i.test(message)
      const unsupported=/^Unsupported method: psy_|^Not Support$/i.test(message)
      if(background&&!settle&&!hosted)pending=null
      if(refusedBeforeSubmission(error)){
        clearPending()
        session=null
        throw Error(unsupported?'Update Psy Wallet to a Staging build with SD Key sessions.':blocked?message:'Cancelled in Psy Wallet.')
      }
      throw Error(hosted?(settle?checking:waiting):background?(settle?checking:'Unable to verify consent. Check Psy Wallet before continuing.'):waiting)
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

function begin(){
  if(playing()||!canPlay())return
  attempt=ready()?session:null
  moves=[]
  phase='playing'
  result=evaluate(rules,moves)
  $('round').textContent=legacy?'Drift to fill both fuel cells before the wind.':route==='moon-mirror'?'Direct follows the moon. Mirror swaps sides.':'Reach '+target+' points in '+rules.turns+' turns.'
  snapshot()
  draw()
  $('move1').focus({preventScroll:true})
}
function choose(button){
  if(!playing()||document.hidden)return
  const before=result.points
  moves.push(button)
  result=evaluate(rules,moves)
  const done=moves.length===rules.turns
  if(done)phase='done'
  const forReward=attempt&&attempt===session&&ready()
  $('round').textContent=done?(result.win?(forReward?'You won!':'Practice win'):'Try again')+' · '+result.points+' points':
    buttons[button-1]+' · +'+(result.points-before)+' points'
  snapshot()
  if(!done)return
  if(forReward){
    if(result.win){
      session.runs.push(result.moves)
      if(session.runs.length===2){
        attempt=null
        if(authorized()&&!busy)return void run(settleWins)
      }else if(!pending)status('First win saved in this tab. Keep Psy Wallet unlocked.')
    }else if(!pending)status(session.runs.length?'Your first win is safe. Try again.':'Try again in this session.')
  }
  attempt=null
  draw()
  $('start').focus({preventScroll:true})
}

$('previousWallet').onchange=()=>{if(!busy)draw()}
$('connect').onclick=()=>{if(!receiptMode&&!pilot&&live)run(connect)}
$('authorize').onclick=()=>{if(!receiptMode&&pilot&&state&&!pending&&!ready())run(()=>send('grant'))}
$('check').onclick=()=>{if(owner)run(refresh)}
$('end').onclick=()=>{if(!receiptMode&&ready())run(async()=>{
  const {sessionId,background,transport}=session
  session=null
  clearTimeout(expiry)
  await end(sessionId)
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

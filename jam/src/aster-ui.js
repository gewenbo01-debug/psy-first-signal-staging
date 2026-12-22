import {activeUid,connectPilot,exclusive,txHash} from './chain.js'
import {sceneDocument} from './creator-player.js'
import {bindingHash} from './browser-compiler.js'
import {evaluate,validateGame} from './creator-rules.js'
import {account,fingerprintHex,parseOwner,publicGame,readAster,winningScore} from './aster-chain.js'
import {authorize,execute,end} from './aster-wallet.js'
import deployment from '../aster-sd/deployment.json'
import collection from '../aster-sd/collection.json'
import game from '../examples/asters-return/game.json'
import scene from '../examples/asters-return/scene.html'

const $=id=>document.getElementById(id)
const {rules,buttons}=validateGame(game)
const {cid}=deployment
const live=Number.isSafeInteger(cid)&&cid>0&&Number.isSafeInteger(deployment.deployCp)&&deployment.deployCp>0
const query=new URLSearchParams(location.search)
const receiptMode=query.has('owner')
const waiting='Waiting for confirmation. Check Psy Wallet activity or recheck Staging. Do not submit again.'
const invalidLocal='Cannot verify a pending request. Check Psy Wallet activity before continuing.'
const lock=()=>['psy-aster','staging',cid,owner].join(':')
const ttl=20*60*1000

let owner,pilot,provider,state,session,pending,busy=false,poll,until=0,expiry
let phase='intro',moves=[],result=evaluate(rules,moves),attempt
const playing=()=>phase==='playing'
const ready=()=>session&&session.expiresAt>Date.now()&&state?.active&&state.delegate===session.delegate&&
  state.nonce===session.nonce&&session.runs.length<2&&!pending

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
  pending=null
}
function status(message='',error=false){
  $('status').textContent=message
  $('status').toggleAttribute('data-error',error)
}

function draw(){
  const claimed=state?.claimed,active=!!ready()
  const scores=claimed?state.scores:session?.runs.map(winningScore)??[]
  const settling=pending?.action==='settle'||(!claimed&&scores.length===2)
  const count=scores.length
  $('end').hidden=!active||playing()
  $('network').textContent='Psy Staging'+(live?' · #'+cid:'')
  $('mode').textContent=playing()?!attempt?'Free practice':'Session · '+(count+1)+'/2':
    active?'Session · '+count+'/2':claimed?'NFT verified':pending?'Pending':'Free practice'
  $('reward').textContent=claimed?'NFT confirmed':settling?'Settling both wins':pending?'Confirming grant':
    active?(count?'One win to go':'Session ready'):receiptMode?'Public receipt':'Win twice to collect'
  for(const [i,id] of ['first','second'].entries()){
    $(id).classList.toggle('won',scores[i]!=null)
    $(id).querySelector('strong').textContent=scores[i]!=null?scores[i]+' pts':'—'
  }
  $('help').textContent=claimed?state.total+' points · Non-transferable':
    receiptMode?state?'No NFT for owner '+owner+' at checkpoint '+state.cp+'.':'Checking the public receipt. No wallet required.':
    pending?'Keep the same tab open and Psy Wallet unlocked. Confirmation can take several minutes.':
    active?'Score 30 or more to win. A loss keeps your earlier win. Your second win automatically submits both replays.':
    !live?'Psy Staging deployment is pending. Play for free now.':
    pilot?'One approval enables automatic settlement. Allow up to 2.000128 test PSY. Both replays go public. Stay in this tab.':
    'Approve one SD Key session in Psy Wallet. Score 30 or more twice to mint automatically. Free practice is separate.'
  $('grant').hidden=!state
  if(state)$('grant').textContent='Owner '+owner+
    (state.delegate?' · Delegate '+state.delegate+(claimed?' · Mint checkpoint '+state.execution:
      state.active?' · Grant through checkpoint '+state.deadline:state.deadline?' · Grant expired':' · Grant revoked'):' · No grant')
  $('connect').hidden=!live||receiptMode||!!pilot||playing()
  $('authorize').hidden=receiptMode||!pilot||!state||!!claimed||!!pending||active||playing()||settling
  $('authorize').textContent=state?.nonce?'Renew in Psy Wallet':'Authorize in Psy Wallet'
  $('check').hidden=!owner||!!claimed||playing()
  $('play').hidden=!receiptMode
  $('terms').hidden=receiptMode||!!claimed
  $('receipt').hidden=$('print').hidden=!claimed
  if(claimed){
    $('printToken').textContent='Contract #'+cid+' · '+state.tokenId
    $('token').value=state.tokenId
    $('verified').textContent='Verified at checkpoint '+state.cp
    $('receiptURL').value=publicGame+'?owner='+owner
  }
  $('start').hidden=playing()
  $('start').textContent=active?'Play for win '+(count+1)+' of 2':phase==='done'?'Practice again':'Free practice'
  $('controls').hidden=!playing()
  for(const id of ['connect','authorize','check','start','end'])$(id).disabled=busy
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
  if(!busy&&!playing()&&pending&&Date.now()<until)poll=setTimeout(()=>run(refresh),4000)
}
async function run(work){
  if(playing()||busy)return
  clearTimeout(poll)
  busy=true
  draw()
  try{await work()}catch(error){
    if(!pending&&session?.runs.length===2)session=null
    status(error?.message||'Unable to verify the session. Check Psy Wallet.',true)
  }finally{busy=false;draw();schedule()}
}

async function refresh(){
  const next=await readAster(deployment,owner)
  if(state&&next.cp<state.cp)throw Error('Staging returned an older checkpoint. Check again.')
  if(!receiptMode)pending=marker()
  if(session&&next.nonce===session.nonce&&
     (next.delegate!==session.delegate||next.delegateFingerprint!==session.fingerprint)){
    session=null
    throw Error('The delegate or registered fingerprint changed. Check Psy Wallet.')
  }
  if(pending?.action==='settle'&&next.claimed&&
    (next.settled!==pending.nonce||pending.runs.some((n,i)=>n!==next.runs[i])))
    throw Error('Another settlement owns this receipt. Check Psy Wallet activity.')
  if(pending&&(next.claimed||(pending.action==='grant'&&next.nonce>pending.nonce)))clearPending()
  if(next.claimed||(!pending&&(!next.active||session?.nonce!==next.nonce)))session=null
  state=next
  status(pending?waiting:'')
}
async function connect(){
  status('Connecting to Psy Wallet…')
  const wallet=window.psy
  const connected=await connectPilot()
  if(wallet!==window.psy||!account(connected.uid))throw Error('Reconnect a registered Psy Staging account.')
  if(await bindingHash(game,scene)!==collection.binding)throw Error('Aster’s Return does not match the collection. Do not sign.')
  pilot=connected
  provider=wallet
  owner=connected.uid
  until=Date.now()+ttl
  status('Checking your account and contract on Psy Staging…')
  await refresh()
}

function remember(response,nonce){
  const {delegate,sessionId,expiresAt}=response
  if(!account(delegate)||delegate===owner||typeof sessionId!=='string'||!sessionId||
     !Number.isSafeInteger(expiresAt)||expiresAt<=Date.now())
    throw Error('The wallet returned an invalid or expired grant.')
  const fingerprint=fingerprintHex(response.fingerprint)
  const saved={delegate,sessionId,expiresAt,nonce,fingerprint,runs:[]}
  session=saved
  clearTimeout(expiry)
  expiry=setTimeout(()=>{
    if(session!==saved||pending?.action==='settle')return
    session=null
    status('Session expired. Renew to start two new rounds.',true)
    draw()
  },Math.max(0,expiresAt-Date.now()))
}

async function send(action){
  if(receiptMode||!pilot||pending||!state||state.claimed)return
  const settle=action==='settle'
  const nonce=state.nonce
  if(!settle){
    status('Checking your grant…')
    await refresh()
    if(pending||state.claimed||nonce!==state.nonce)return
  }
  if(settle&&(!session||session.runs.length!==2||session.expiresAt<=Date.now()||
    session.nonce!==nonce||session.delegate!==state.delegate||!state.active))
    throw Error('The grant changed or expired. Renew before playing again.')
  try{
    if(provider!==window.psy||await activeUid(provider,pilot.address)!==owner)throw Error()
  }catch{
    pilot=session=state=null
    owner=null
    throw Error('Unlock Psy Wallet on Staging and reconnect.')
  }
  await exclusive(lock(),async()=>{
    pending=marker()
    if(pending)throw Error(waiting)
    const runs=settle?session.runs.slice():undefined
    const request={action,nonce,...(settle?{runs}:{})}
    localStorage.setItem(lock(),JSON.stringify(request))
    pending=request
    const started=Date.now()
    const waitingFor=settle?'Your SD Key is settling both wins. No second approval is needed.':
      'Approve once in Psy Wallet, then wait for registration and the on-chain grant.'
    status(waitingFor)
    draw()
    const timer=setInterval(()=>{
      const seconds=Math.floor((Date.now()-started)/1000)
      status(waitingFor+' · '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'))
    },10000)
    try{
      if(settle)await execute(session.sessionId,owner,nonce,...runs)
      else remember(await authorize(pilot.address,owner,cid,nonce),nonce+1)
    }catch(error){
      const message=String(error?.error?.message||error?.error||error?.message||error)
      const blocked=/^Session blocked:/i.test(message)
      const unsupported=/^Unsupported method: psy_|^Not Support$/i.test(message)
      if(!txHash(error)&&(blocked||unsupported||error?.code===4001||/^user rejected$/i.test(message))){
        clearPending()
        session=null
        throw Error(unsupported?'Update Psy Wallet to a Staging build with SD Key sessions.':blocked?message:'Cancelled in Psy Wallet.')
      }
      throw Error(waiting)
    }finally{
      clearInterval(timer)
      until=Date.now()+ttl
    }
  })
  status('Confirming on Psy Staging…')
  await refresh()
}

function begin(){
  if(playing()||busy)return
  clearTimeout(poll)
  attempt=ready()?session:null
  moves=[]
  phase='playing'
  result=evaluate(rules,moves)
  $('round').textContent='Drift to fill both fuel cells before the wind.'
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
  $('round').textContent=done?(result.win?'You won!':'Try again')+' · '+result.points+' points':
    buttons[button-1]+' · +'+(result.points-before)+' points'
  snapshot()
  if(!done)return
  if(attempt&&attempt===session&&ready()){
    if(result.win){
      session.runs.push(result.moves)
      if(session.runs.length===2)return void run(()=>send('settle'))
      status('First win saved in this tab. Keep Psy Wallet unlocked.')
    }else status(session.runs.length?'Your first win is safe. Try again.':'Try again in this session.')
  }
  attempt=null
  draw()
  schedule()
  $('start').focus({preventScroll:true})
}

$('connect').onclick=()=>{if(!receiptMode&&!pilot&&live)run(connect)}
$('authorize').onclick=()=>{if(!receiptMode&&pilot&&state&&!pending&&!ready())run(()=>send('grant'))}
$('check').onclick=()=>{if(owner)run(refresh)}
$('end').onclick=()=>{if(!receiptMode&&ready())run(async()=>{
  const id=session.sessionId
  session=null
  clearTimeout(expiry)
  await end(id)
  status('Browser session ended. The on-chain grant remains until it expires or is revoked.')
})}
$('start').onclick=begin
$('move1').onclick=()=>choose(1)
$('move2').onclick=()=>choose(2)
document.addEventListener('keydown',event=>{
  if(!playing()||event.ctrlKey||event.metaKey||event.altKey||event.isComposing)return
  const n={'ArrowLeft':1,'1':1,'ArrowRight':2,'2':2}[event.key]
  if(event.repeat&&['Enter','Space'].includes(event.code))event.preventDefault()
  if(n){event.preventDefault();if(!event.repeat)choose(n)}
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
if(receiptMode){
  document.body.classList.add('readOnly')
  try{
    if(query.getAll('owner').length!==1)throw Error('Use one owner per receipt.')
    owner=parseOwner(query.get('owner'))
    run(refresh)
  }catch(error){$('help').textContent='Receipt unavailable.';status(error.message,true)}
}

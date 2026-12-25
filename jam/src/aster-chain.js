// Public, checkpoint-consistent reads for delegated Arcade releases. No wallet calls.
// The delegate ID always comes from the owner's grant, never a receipt URL.
import {arcadeSnapshot, contractAt} from './chain.js'
import {registrationAt} from './moon-scope.js'
import {assetMetadata, assetToken} from './game-assets.js'
import {hashOutToHex} from './poseidon.js'
import {replay} from './creator-rules.js'
import game from '../examples/asters-return/game.json' with {type:'json'}
import plan from '../aster-sd/plan.json' with {type:'json'}

const max=0xffffffff
const word=n=>Number.isSafeInteger(n)&&n>=0&&n<=max
export const account=n=>word(n)&&n>0&&n<2**21
export const publicGame='https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/aster.html'
export function parseOwner(value) {
  if(!/^[1-9]\d{0,6}$/.test(value)||!account(Number(value)))throw Error('Invalid Staging account ID.')
  return Number(value)
}
const methods=[['authorize_moon',3901050046,2],['revoke_moon',2984929841,1],['settle_moon_pass',3969826962,4]]

function check(ok,message='Inconsistent Arcade records on Psy Staging.') {
  if(!ok)throw Error(message)
}

export async function verifyAsterCode(code,release=plan){
  function pin(ok){check(ok,'The Staging contract does not match this game. Do not sign.')}
  pin(code?.state_tree_height===4&&code.map_layout_opening==null&&Array.isArray(code.functions)&&code.functions.length===3)
  await Promise.all(methods.map(async ([name,id,inputs])=>{
    const fn=code.functions.find(row=>row?.method_id===id)
    pin(release.methods[name]===id&&fn?.num_inputs===inputs&&fn.num_outputs===0&&fn.vm_type===1&&
      Array.isArray(fn.code)&&fn.code.length>0&&fn.code.length<=1048576&&fn.code.every(n=>Number.isInteger(n)&&n>=0&&n<=255))
    const bytes=await crypto.subtle.digest('SHA-256',Uint8Array.from(fn.code))
    pin(Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('')===release.codeSha256[name])
  }))
}

export function winningScore(moves,rules=game.rules){
  const result=replay(rules,moves)
  for(let i=0;i<rules.turns;i++)check(((moves>>>(2*i))&3)!==0)
  check(result.win)
  return result.points
}

function quad(row,valid){return Array.isArray(row)&&row.length===4&&[0,1,2,3].every(i=>valid(row[i]))}
const same=(row,hash)=>quad(row,n=>typeof n==='string')&&hash.every((n,i)=>row[i]===String(n))
const empty=row=>row.every(n=>n===0)

export function decodeAster({cid,deployCp,owner,cp,grant,records},release=plan,rules=game.rules){
  check(word(cid)&&cid>0&&word(deployCp)&&deployCp>0&&account(owner)&&word(cp)&&cp>=deployCp&&quad(grant,word))
  const [nonce,delegate,deadline,start]=grant
  const base={cid,owner,cp,nonce,delegate,deadline,start,claimed:false,active:false,tokenId:'',runs:[],scores:[],total:0}
  if(!nonce){
    check(empty(grant)&&records===undefined)
    return base
  }
  check(account(delegate)&&delegate!==owner&&start>=deployCp&&start<=cp&&start<=max-360&&
    (deadline===0||deadline===start+360)&&quad(records,Array.isArray))
  const [mint,plays,token,metadata]=records
  check(quad(mint,word)&&quad(plays,word))
  const [recipient,settled,execution,total]=mint
  if(!recipient){
    check(empty(mint)&&empty(plays)&&quad(token,n=>n==='0')&&quad(metadata,n=>n==='0'))
    // Keep one checkpoint of headroom before offering a new game.
    return {...base,active:cp<deadline}
  }
  check(recipient===owner&&settled>0&&settled<=nonce&&execution>=deployCp&&execution<=cp)
  // Renewals or revocations cannot invalidate a previous immutable mint.
  check(settled===nonce ? execution>=start&&execution<=start+360 : execution<=start)
  const runs=plays.slice(0,2),scores=plays.slice(2)
  check(runs.every((n,i)=>winningScore(n,rules)===scores[i])&&total===scores[0]+scores[1])
  check(same(token,assetToken(cid,owner))&&same(metadata,assetMetadata(release.metadataSha256)))
  return {...base,claimed:true,execution,settled,runs,scores,total,tokenId:hashOutToHex(token.map(BigInt))}
}

export function fingerprintHex(input){
  check(typeof input==='string'&&/^(?:0x)?[0-9a-f]{64}$/i.test(input)&&!/^0+$/.test(input.slice(-64)),
    'Invalid SD Key policy fingerprint.')
  return input.slice(-64).toLowerCase()
}

export async function readAster({cid,deployCp,fingerprint},owner,expectedFingerprint,release=plan,rules=game.rules){
  check(word(cid)&&cid>0&&word(deployCp)&&deployCp>0,'Deployment not confirmed. Free practice is available.')
  check(account(owner),'Use a registered Staging account.')
  const snapshot=await arcadeSnapshot(cid,owner)
  const {cp}=snapshot
  check(cp>=deployCp)
  const verify=registrationAt(cp)
  async function readGrant() {
    const [grant]=await snapshot.grant()
    const delegate=grant[1]
    if(!delegate)return {grant}
    check(account(delegate)&&owner!==delegate)
    const [scope,records]=await Promise.all([verify(delegate),snapshot.records(delegate)])
    return {grant,scope,records}
  }
  const [{grant,scope,records}]=await Promise.all([
    readGrant(),verify(owner),
    contractAt(cp,cid).then(code=>verifyAsterCode(code,release)),
  ])
  const delegate=grant[1]
  const state=decodeAster({cid,owner,deployCp,cp,grant,records},release,rules)
  // Registration verifies the public key. Only a separately obtained expected
  // fingerprint identifies the policy. Never treat an observed hash as a pin.
  if(delegate&&fingerprint) {
    check(scope?.fingerprint===fingerprintHex(fingerprint),'Unexpected SD Key policy. Stop and check the registration.')
    expectedFingerprint??=fingerprint
  }
  if(expectedFingerprint!=null)check(scope?.fingerprint===fingerprintHex(expectedFingerprint),
    'The registered delegate has a different policy. Do not submit.')
  return {...state,delegateFingerprint:scope?.fingerprint??null,policyMatched:expectedFingerprint!=null}
}

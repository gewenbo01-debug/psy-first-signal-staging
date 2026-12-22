import {twoToOne,hashOutToHex} from './poseidon.js'
import {moonScore} from './moon-chain.js'

const maxWord=0xffffffff
const word=n=>Number.isInteger(n)&&n>=0&&n<=maxWord
const uid=n=>word(n)&&n>0&&n<2**21
const quad=(row,valid)=>Array.isArray(row)&&row.length===4&&
  [0,1,2,3].every(i=>Object.hasOwn(row,i)&&valid(row[i]))
const matches=(row,hash)=>hash.every((n,i)=>row[i]===n)
const hash=(a,b)=>twoToOne(a.map(BigInt),b.map(BigInt))
function check(ok,message='Inconsistent Moon Pass records. Check the latest Staging status.'){
  if(!ok)throw Error(message)
}

// These helpers return four bigints in contract slot order. Only the display
// string uses reversed limb order, via the SDK's hashOutToHex.
export function assetToken(cid,owner,edition=1){
  check(word(cid)&&cid>0&&uid(owner)&&word(edition)&&edition>0,'Invalid asset identity.')
  return hash([cid,edition,0,0],[owner,0,0,0])
}

export function assetMetadata(sha256Hex){
  check(typeof sha256Hex==='string'&&/^[a-f0-9]{64}$/i.test(sha256Hex),'Invalid collection digest.')
  const words=sha256Hex.match(/.{8}/g).map(hex=>parseInt(hex,16))
  return hash(words.slice(0,4),words.slice(4))
}

// SHA-256 of the exact published moon-pass/collection.json bytes.
export const moonPassDigest='c73eb9469f18dd54533ba9bc98a932c19b6c82c428cb5888bca66bc6b7b1c272'
const grantWindow=360

// Callers must pin the contract code and read all five leaves from one
// confirmed checkpoint. This synchronous decoder does not authenticate RPCs.
export function verifyMoonPass({cid,owner,delegate,cp,grant,records},{ownerOnly=false}={}){
  check(word(cid)&&cid>0&&word(cp)&&cp>0,'Invalid collection or checkpoint.')
  // The release reader selects the contract mode after checking its bytecode.
  // Never infer the mode from a shared link or from the stored grant itself.
  check(typeof ownerOnly==='boolean'&&uid(owner)&&uid(delegate)&&(ownerOnly?owner===delegate:owner!==delegate),
    ownerOnly?'Use the registered Moon Pass owner.':'Use two distinct Psy Staging accounts.')
  check(quad(grant,word)&&quad(records,Array.isArray))
  const [mint,replays,token,metadata]=records
  const field=n=>typeof n==='bigint'&&n>=0n&&n<0xffffffff00000001n
  check(quad(mint,word)&&quad(replays,word)&&quad(token,field)&&quad(metadata,field))

  const [nonce,paired,deadline,start]=grant
  if(nonce===0)check(grant.every(n=>n===0))
  else{
    check(paired===delegate,'This owner is paired with a different Moon Pass session wallet.')
    check(start>0&&start<=cp&&start<=maxWord-grantWindow&&
      (deadline===0||deadline===start+grantWindow))
  }
  const [recipient,settled,mintedAt,total]=mint
  const claimed=recipient!==0
  const active=deadline>=cp&&!(ownerOnly&&claimed)
  let tokenId=''
  if(!claimed){
    check(mint.every(n=>n===0)&&replays.every(n=>n===0)&&
      token.every(n=>n===0n)&&metadata.every(n=>n===0n))
  }else{
    check(recipient===owner,'This session wallet has already minted a Moon Pass for another owner.')
    check(settled>0&&settled<=nonce&&mintedAt>0&&mintedAt<=cp)
    // The owner-only contract freezes the grant at settlement.
    if(ownerOnly)check(settled===nonce&&deadline>0)
    // A revoked grant retains its start. A later renewal replaces the whole
    // grant, but the immutable mint must precede or coincide with that renewal.
    check(settled===nonce ? mintedAt>=start&&mintedAt<=start+grantWindow : mintedAt<=start)
    const [left,right,leftPoints,rightPoints]=replays
    const a=moonScore(left), b=moonScore(right)
    check(a.win&&b.win&&a.points===leftPoints&&b.points===rightPoints&&total===a.points+b.points)
    check(matches(token,assetToken(cid,owner))&&matches(metadata,assetMetadata(moonPassDigest)))
    tokenId=hashOutToHex(token)
  }
  return {owner,delegate,cid,cp,nonce,deadline,active,claimed,tokenId,total}
}

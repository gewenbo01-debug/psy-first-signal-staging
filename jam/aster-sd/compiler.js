// Wallet-independent, deterministic compiler for a two-account Staging release.
import {bindingHash} from '../src/browser-compiler.js'
import {validateEntry} from '../src/creator-rules.js'
import {finishPair} from '../src/pair-compiler.js'
import {delegatedTemplate} from './template.js'

export async function compileDelegated(game,html){
  const snapshot=structuredClone(game)
  validateEntry({game:snapshot,html,proof:null},true)
  // A title must be renderable verbatim in both the approval and the receipt.
  if(/[\p{Bidi_Control}\p{Zl}\p{Zp}]/u.test(snapshot.title))throw Error('Unsupported wallet title.')
  if(!html.trim())throw Error('Missing game scene.')
  const binding=await bindingHash(snapshot,html)
  const {rules}=snapshot
  const collection=JSON.stringify({
    name:snapshot.title+' · Twin Orbits',
    description:'A non-transferable Psy Staging collectible for two wins verified in one delegated settlement. No Passport credit or payout.',
    image:'https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/assets/ghost.png',
    network:'Psy Staging',game:snapshot.id,binding,edition:1,transferable:false,maxPerOwner:1,
    wins:2,turns:rules.turns,target:rules.target
  },null,2)+'\n'
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(collection))
  const metadataHash=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')
  const result=await finishPair(delegatedTemplate(),rules,binding,metadataHash,true)
  return {...result,collection}
}

// Public reference run only. Amounts are in native base units.
// Use the indexed UserEndcap content hash, which can differ from the CLI hash.
import {assetMetadata, assetToken, moonPassDigest} from '../src/game-assets.js'
import {hashOutToHex} from '../src/poseidon.js'
import {moonScore} from '../src/moon-chain.js'

export const grantTx='1e461fc432d76a13e41a4b48e11433c0e67889980fd26cd3b6691fe68ac00105'
export const settlementTx='14d78886ee2b39a91444827d76234d70636cc610bbf7054ad58c7a97303672dc'

function checkBatch(row,hash,uid,cp,fee,first,values){
  const slots=row?.slot_updates?.filter(s=>s.contract_id===1657)
  if(row?.content_hash!==hash || row.tx_type!=='UserEndcap' || row.status!=='included' ||
     row.owner_user_id!==uid || row.result?.user_id!==uid || row.included_checkpoint_id!==cp ||
     row.result.fees_collected!==fee || slots?.length!==values.length ||
     !values.every((value,i)=>slots.some(s=>s.slot_index===first+i && s.old_value==='0' && s.new_value===String(value))))
    throw Error('Moon Pass batch receipt mismatch at checkpoint '+cp+'.')
  return {contentHash:hash,includedAt:cp,feeNano:fee}
}

export function verifyRun(grant,mint,state){
  const runs=[10856025,10856793]
  const scores=runs.map(word=>moonScore(word).points)
  const total=scores[0]+scores[1]
  const token=assetToken(1657,994800)
  // A later expiry or revocation does not remove a confirmed collectible.
  if(state.cid!==1657 || state.owner!==994800 || state.delegate!==1317800 ||
     !Number.isSafeInteger(state.cp) || state.cp<474496 || state.claimed!==true ||
     state.tokenId!==hashOutToHex(token) || state.total!==total)
    throw Error('The public Moon Pass no longer matches the reference mint.')
  return {
    grant:checkBatch(grant,grantTx,994800,474467,1000004000,0,[1,1317800,474815,474455]),
    settlement:checkBatch(mint,settlementTx,1317800,474496,1000006000,4,
      [994800,1,474485,total,...runs,...scores,...token,...assetMetadata(moonPassDigest)]),
    runs,scores
  }
}

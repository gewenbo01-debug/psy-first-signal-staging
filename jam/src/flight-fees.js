import {stagingRead} from './staging-read.js'
// Public, read-only Psy Staging data. A wallet's UTXOs, pending transfers and
// unconfirmed approvals are outside the account balance at this checkpoint.
const coordinator = 'https://coordinator-stg.psy-protocol.xyz'
const realms = ['https://realm0-stg.psy-protocol.xyz','https://realm1-stg.psy-protocol.xyz']
const unit = 1_000_000_000n
export const faucetUrl = 'https://app-stg.psy-protocol.xyz/wallet/start'
// Base guta_fee only. The final fee also depends on modified state slots.
export const flightFeeFloor = 1_000_000_000n

export function formatTestPsy(amount) {
  if (typeof amount !== 'bigint' || amount < 0n) throw Error('Invalid test PSY amount.')
  const fraction = String(amount % unit).padStart(9,'0').replace(/0+$/,'')
  return String(amount / unit) + (fraction ? '.' + fraction : '')
}

async function rpc(host, method, params, signal) {
  const response = await stagingRead(host,{
    method:'POST', headers:{'Content-Type':'application/json'},
    credentials:'omit', redirect:'error', cache:'no-store', signal,
    body:JSON.stringify({jsonrpc:'2.0',id:1,method:'psy_'+method,params})
  })
  if (!response.ok) throw Error('Staging read failed.')
  const reply = await response.json()
  if (reply?.jsonrpc !== '2.0' || reply.id !== 1 || reply.error != null || reply.result == null)
    throw Error('Invalid Staging response.')
  return reply.result
}

export async function readFlightBalance(uid, cp) {
  if (!Number.isSafeInteger(uid) || uid <= 0 || uid >= 2**21 ||
      !Number.isSafeInteger(cp) || cp <= 0 || cp > 0xffffffff)
    throw Error('Invalid pilot or checkpoint.')
  try {
    const timeout = AbortSignal.timeout(10000)
    const [latest,...membership] = await Promise.all([
      rpc(coordinator,'get_latest_checkpoint_id',[],timeout),
      ...realms.map(host=>rpc(host,'check_user_id_in_realm',[uid],timeout))
    ])
    if (!Number.isSafeInteger(latest) || latest < cp || latest > 0xffffffff ||
        !membership.every(v=>typeof v==='boolean') || membership[0]===membership[1])
      throw Error('Unconfirmed account or checkpoint.')
    const realm = realms[membership.indexOf(true)]
    const leaf = await rpc(realm,'get_user_contract_state_tree_leaf_hash',[cp,uid,0,0],timeout)
    if (typeof leaf !== 'string' || !/^[0-9a-f]{64}$/i.test(leaf)) throw Error('Invalid balance leaf.')
    // Psy returns four field elements in display order. Slot 0 is the last
    // 16 hex digits. Keep it as a bigint, including above Number.MAX_SAFE_INTEGER.
    const words = leaf.match(/.{16}/g).map(hex=>BigInt('0x'+hex))
    if (words.some(w=>w>=0xffffffff00000001n)) throw Error('Invalid balance word.')
    return words[3]
  } catch {
    // Preserve the distinction between unavailable funds data and a real 0.
    throw Error('Test PSY balance unavailable. Check Psy Wallet.')
  }
}

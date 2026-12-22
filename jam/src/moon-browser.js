import {contractAt, readLeaves} from './chain.js'
import {verifyMoonPass} from './game-assets.js'
import {verifiedRegistration} from './moon-scope.js'

export const BROWSER_CID = 1663

// Computed from the three method payloads in moon-browser/build/contract_code.bin.
const methods = [
  [2744182197, 1, 'e1f96e8e6333268720a9693c8b61db8afc437959a6ab54f0d03913cb7e733bef'],
  [2984929841, 1, '61763030649de1cbc364dc37cdab8d8ff4f38c1838b8cb18adc027ac6420872b'],
  [2022326337, 3, '59fec862cb70b38462fd3b5c0ef3c1eed1c3be24df7571bafea9d8b5cb5ccb65'],
]

function requireRelease() {
  if (!Number.isSafeInteger(BROWSER_CID) || BROWSER_CID <= 0 || BROWSER_CID > 0xffffffff)
    throw Error('Moon Pass is waiting for its Psy Staging deployment.')
}

export async function verifyBrowserCode(cp) {
  requireRelease()
  if (!Number.isSafeInteger(cp) || cp <= 0 || cp > 0xffffffff)
    throw Error('Invalid Moon Pass checkpoint.')
  const code = await contractAt(cp, BROWSER_CID)
  const mismatch = () => { throw Error('Moon Pass code mismatch. Do not sign.') }
  if (code?.state_tree_height !== 4 || code.map_layout_opening != null || !Array.isArray(code.functions) ||
      code.functions.length !== methods.length) mismatch()
  for (const [id, inputs, expected] of methods) {
    const fn = code.functions.find(item => item?.method_id === id)
    if (fn?.num_inputs !== inputs || fn.num_outputs !== 0 || fn.vm_type !== 1 ||
        !Array.isArray(fn.code) || !fn.code.every(n => Number.isInteger(n) && n >= 0 && n <= 255))
      mismatch()
    const bytes = await crypto.subtle.digest('SHA-256', Uint8Array.from(fn.code))
    if (Array.from(new Uint8Array(bytes), v => v.toString(16).padStart(2, '0')).join('') !== expected)
      mismatch()
  }
}

// All five leaves belong to the connected owner. Only the token and metadata
// leaves contain full field elements, so keep them lossless through decoding.
export async function refreshBrowser(owner) {
  requireRelease()
  if (!Number.isSafeInteger(owner) || owner <= 0 || owner >= 2 ** 21)
    throw Error('Use a registered Moon Pass owner on Psy Staging.')
  const cid = BROWSER_CID
  const {cp, leaves} = await readLeaves(cid, owner, 5, 3)
  await Promise.all([verifyBrowserCode(cp), verifiedRegistration({delegate: owner, cp})])
  const [grant, mint, replays, token, metadata] = leaves
  const records = [mint, replays, token.map(BigInt), metadata.map(BigInt)]
  const {nonce, deadline, active, claimed, tokenId, total} = verifyMoonPass(
    {owner, cid, delegate: owner, cp, grant, records}, {ownerOnly: true})
  return {owner, cid, cp, nonce, deadline, active, claimed, tokenId, total,
    runs: replays.slice(0, 2), scores: replays.slice(2)}
}

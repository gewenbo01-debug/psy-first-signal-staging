#!/usr/bin/env node
// Read-only. The deployment ID and code hashes come from the reviewed build.
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {BROWSER_CID, refreshBrowser, verifyBrowserCode} from '../src/moon-browser.js'
import {moonPassDigest} from '../src/game-assets.js'

const file = name => readFileSync(new URL('../moon-browser/' + name, import.meta.url))
const sha = name => createHash('sha256').update(file(name)).digest('hex')
const digest = '5bcb4ac7532d88f05696596ee2d91567eae321297a548cd81a0d82ab81a79101'
try {
  if (sha('build/compilation_artifact.json') !== digest || sha('collection.json') !== moonPassDigest)
    throw Error('Browser artifact or collection digest mismatch.')
  const args = process.argv.slice(2)
  if (!args.length) console.log('Verified MoonBrowser artifact and collection bytes offline.')
  else {
    if (args.length !== 2 || args[0] !== '--staging' || !/^[1-9]\d{0,6}$/.test(args[1]) || +args[1] >= 2**21)
      throw Error('Use --staging OWNER_UID for a public read.')
    const release = JSON.parse(file('deployment.json'))
    if (!BROWSER_CID || release.cid !== BROWSER_CID || release.artifactSha256 !== digest ||
        release.network !== 'Psy Staging' || !/^[a-f0-9]{64}$/.test(release.tx))
      throw Error('Expected the published browser deployment.')
    const r = await fetch('https://services-stg.psy-protocol.xyz/api/v1/transaction/hash/' + release.tx,
      {signal:AbortSignal.timeout(20000), redirect:'error'})
    const {data} = await r.json()
    if (!r.ok || data?.status !== 'included' || data.tx_type !== 'DeployContract' ||
        data.content_hash !== release.tx || data.included_checkpoint_id !== release.checkpoint ||
        data.owner_user_id !== release.owner || data.result?.contract_id !== BROWSER_CID)
      throw Error('Psy Staging deployment mismatch.')
    await verifyBrowserCode(release.checkpoint)
    const state = await refreshBrowser(Number(args[1]))
    console.log(JSON.stringify({network:release.network, deployment:release.tx,
      includedAt:release.checkpoint, ...state},null,2))
  }
} catch (error) {
  console.error(error.message)
  process.exitCode=1
}

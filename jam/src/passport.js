// Local cosmetics only. An Arcade replay is public and proves no identity.
// No wallet, entitlement or settlement decision uses this browser data.
import {createProfile} from './profile.js'
import {readMatch} from './circuit.js'

const base = 'psy-arcade:passport:v1:'
const winKey = base+'win:'
const releaseKey = base+'release:'
const remixKey = base+'remix:'
const contract = n => Number.isSafeInteger(n) && n > 0 && n <= 0xffffffff
const pilot = n => Number.isSafeInteger(n) && n > 0 && n < 2**21
const score = n => Number.isSafeInteger(n) && n >= 0 && n <= 14985
const validTitle = s => typeof s === 'string' && s.length <= 56 && s === s.trim() && [...s].length >= 2 &&
  [...s].length <= 28 && !/[\x00-\x1f\x7f-\x9f<>\u202a-\u202e\u2066-\u2069]/u.test(s)

// The caller has already replayed a valid invite. Ignore the previous
// opponent, checksum and board choices when they don't change the challenge.
function winId(gameId,hash) {
  if (typeof hash !== 'string' || hash.length > 96) return null
  if (gameId === 'star-circuit') {
    const match = readMatch(hash)
    return match ? gameId+':'+match.seed : null
  }
  const replay = /^#(?:challenge|duel)\/([a-z][a-z0-9-]{0,30})\/1\.([a-z0-9LR-]{1,12})(?:\.[a-z0-9LR-]{1,12})?\.(?:[0-9a-f]{8}|[0-9a-f]{32})$/.exec(hash)
  return replay && replay[1] === gameId ? gameId+':'+replay[2] : null
}

// A separate key per milestone keeps independent wins in different tabs.
// Replays can update a score without granting the same XP twice.
export function recordChallenge(result, profile = createProfile()) {
  if (!score(result?.points) || !score(result.rival) || result.points <= result.rival) return false
  const id = winId(result.gameId,result.hash)
  if (!id || profile.read(winKey+id) === '1' && profile.persisted()) return false
  return profile.write(winKey+id,'1')
}

export function recordDaily(result, now = Date.now(), profile = createProfile()) {
  return profile.recordDaily(result,now)
}

function stored(profile,key) {
  const value = profile.read(key)
  if (!value || value.length > 512) return null
  try { return JSON.parse(value) } catch { return null }
}

function releaseAt(profile,cid) {
  if (!contract(cid)) return null
  const item = stored(profile,releaseKey+cid)
  return pilot(item?.uid) && validTitle(item.title) ? {cid,uid:item.uid,title:item.title} : null
}

// Only the launcher calls this after checking the creator's deployed code
// and first winning round. A preview or a public game visit earns no badge.
export function recordRelease(release, profile = createProfile()) {
  if (!contract(release?.cid) || !pilot(release.uid) || !validTitle(release.title)) return false
  const {cid,uid,title} = release
  return profile.write(releaseKey+cid,JSON.stringify({uid,title}))
}

function validCredit(item) {
  return contract(item?.parentCid) && contract(item.cid) && item.cid > item.parentCid &&
    pilot(item.parentUid) && pilot(item.uid) && item.parentUid !== item.uid
}

// Call only after the game host has verified both releases and source credit.
export function recordRemix(item, profile = createProfile()) {
  if (!validCredit(item) || releaseAt(profile,item.parentCid)?.uid !== item.parentUid) return false
  const {parentCid,parentUid,cid,uid} = item
  return profile.write(remixKey+cid,JSON.stringify({parentCid,parentUid,uid}))
}

export function readPassport(now = Date.now(), profile = createProfile()) {
  const completedIds = profile.completedIds()
  const games = completedIds.length
  const daily = profile.circuitProgress(now)
  const releases = [], credits = []
  let wins = 0
  for (const key of profile.keys(base)) {
    if (key.startsWith(winKey)) {
      if (/^[a-z][a-z0-9-]{0,30}:[a-z0-9LR-]{1,12}$/.test(key.slice(winKey.length)) &&
          profile.read(key) === '1') wins++
    } else if (key.startsWith(releaseKey)) {
      const cid = Number(key.slice(releaseKey.length))
      const item = releaseAt(profile,cid)
      if (item && key === releaseKey+cid) releases.push(item)
    } else if (key.startsWith(remixKey)) {
      const cid = Number(key.slice(remixKey.length))
      const item = {...stored(profile,key),cid}
      if (key === remixKey+cid && validCredit(item)) credits.push(item)
    }
  }
  releases.sort((a,b) => b.cid - a.cid)
  const authors = new Map(releases.map(({cid,uid}) => [cid,uid]))
  const remixes = credits.filter(item => authors.get(item.parentCid) === item.parentUid).length
  const xp = games*10 + wins*20 + daily.dailyDays*15 + releases.length*50 + remixes*25
  const badges = {pilot:games>0,challenger:wins>0,creator:releases.length>0,remixed:remixes>0,regular:daily.bestStreak>=3}
  return {games,completedIds,xp,level:1+Math.floor(xp/100),levelXP:xp%100,nextLevelXP:100,
    wins,...daily,releases,remixes,badges,saved:profile.persisted()}
}

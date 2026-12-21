// Share the decisions that produced a run, never the player's identity or a
// claimed total. As in Rush, this checksum catches copy errors. Anyone can
// construct a replay. It provides no proof of human play, timing or eligibility.
function checksum(body) {
  let h = 0x811c9dc5
  for (let i = 0; i < body.length; i++) h = Math.imul(h ^ body.charCodeAt(i), 0x01000193)
  return (h >>> 0).toString(16).padStart(8, '0')
}

function check(ok) {
  if (!ok) throw Error('Invalid challenge replay.')
}

function encode(id, choices) {
  check(Array.isArray(choices))
  if (id === 'pulse') {
    check(choices.length === 5)
    return Array.from(choices, tick => {
      if (tick === null) return '--'
      // At 100% the sweep has expired and the game records a miss.
      check(Number.isInteger(tick) && tick >= 0 && tick < 100)
      return String(tick).padStart(2, '0')
    }).join('')
  }
  check(id === 'moon-mirror' && choices.length === 12)
  return Array.from(choices, side => {
    check(side === 'L' || side === 'R' || side === null)
    return side ?? '-'
  }).join('')
}

function decode(id, value) {
  if (id === 'pulse') {
    check(/^(?:\d\d|--){5}$/.test(value))
    return value.match(/../g).map(tick => tick === '--' ? null : Number(tick))
  }
  check(id === 'moon-mirror' && /^[LR-]{12}$/.test(value))
  return Array.from(value, side => side === '-' ? null : side)
}

// Keep only the immediate parent. The link stays short even after many replies.
export function makeDuel(id, choices, parent = null) {
  const body = '#duel/' + id + '/1.' + encode(id, choices) + (parent ? '.' + encode(id, parent) : '')
  return body + '.' + checksum(body)
}

export function readDuel(id, hash, score) {
  check(typeof hash === 'string' && hash.length <= 64)
  const [prefix, current, prior, suffix] = hash.split('.')
  check(prefix === '#duel/' + id + '/1')
  const choices = decode(id, current)
  const parent = suffix === undefined ? null : decode(id, prior)
  check(makeDuel(id, choices, parent) === hash)
  return {choices, points: score(choices), previous: parent && score(parent)}
}

export function duelResult(points, target) {
  const result = points > target ? 'Challenge won' : points < target ? 'Challenge lost' : 'Challenge tied'
  return result + ' · You ' + points + ' vs friend ' + target
}

export function mountDuel(slot, {id, hash, max, score, signal}) {
  slot.className = 'duel'
  slot.innerHTML = `
    <style>
      #miniGame .duel{display:grid;gap:8px;margin-top:10px;text-align:center;color:#a9fff1}
      #miniGame .duel strong{display:block;border-radius:9px;background:#0a194b8c;padding:9px;
        font:700 clamp(14px,4cqw,17px)/1.35 Space,Arial,sans-serif;text-wrap:balance}
      #miniGame .duel button{color:#9dfff5;min-height:44px;border:1px solid #77efe8a8;border-radius:12px;
        font:700 16px/1.2 Space,Arial,sans-serif;padding:8px 12px}
      #miniGame .duel button:hover{border-color:#9dfff5;background:#87f4eb1c}
      #miniGame .duel input{display:block;min-width:0;width:100%;min-height:42px;text-overflow:ellipsis;
        color:white;border:1px solid #ffffff70;border-radius:9px;background:#101445;padding:8px;font:500 13px var(--mono)}
      #miniGame .duel :focus-visible{outline:3px solid white;outline-offset:3px}
      #miniGame .duel span{font:500 14px/1.4 Space,Arial,sans-serif;color:#e2f5ff}
    </style>
    <strong aria-live="polite" hidden></strong>
    <button type="button" hidden>Challenge a friend</button>
    <input aria-label="Challenge link" readonly hidden>
    <span role="status" hidden></span>`
  const summary = slot.querySelector('strong'), button = slot.querySelector('button')
  const url = slot.querySelector('input'), note = slot.querySelector('span')
  let friend = null
  if (hash) {
    try {
      friend = readDuel(id, hash, score)
      button.textContent = 'Challenge back'
    } catch {
      summary.textContent = 'This challenge link is invalid. You can still play solo.'
    }
  }
  function reset() {
    button.hidden = note.hidden = url.hidden = true
    url.value = ''
    slot.hidden = summary.hidden = !hash
    if (friend) {
      const verb = friend.points === max ? 'Match' : 'Beat'
      const goal = verb + ' ' + friend.points + ' points'
      summary.textContent = friend.previous === null ? 'Friend challenge · ' + goal :
        'Rematch · ' + goal + ' · Prior score ' + friend.previous
    }
  }
  function finish(choices) {
    const link = makeDuel(id, choices, friend?.choices)
    url.value = location.origin + location.pathname + link
    slot.hidden = button.hidden = false
    if (friend) summary.textContent = duelResult(score(choices), friend.points)
  }
  reset()
  url.addEventListener('click', () => url.select(), {signal})
  button.addEventListener('click', async () => {
    const link = url.value
    if (!link) return
    url.hidden = false
    try {
      await navigator.clipboard.writeText(link)
      if (signal.aborted || url.value !== link) return
      note.textContent = 'Link copied. Send it to a friend.'
    } catch {
      if (signal.aborted || url.value !== link) return
      url.focus({preventScroll:true})
      url.select()
      note.textContent = 'Copy the selected link to share.'
    }
    note.hidden = false
    note.scrollIntoView({block:'nearest'})
  }, {signal})
  return {reset,finish}
}

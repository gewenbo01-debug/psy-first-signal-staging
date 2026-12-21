import { extensions } from './extensions.js'
// A mini-game is a reviewed local module. Nothing in a URL can import code.
import { mountPulse } from './pulse.js'

export const games = [
  {
    id: 'pulse', title: 'Pulse Lab', genre: 'Timing', crew: '66',
    pitch: 'Time five taps. Chase a perfect 500.', max: 500, mount: mountPulse
  },
  ...extensions,
]

export const flights = [
  ['dock', 'Docking Window', 'Timing', 'Catch three moving clamps.'],
  ['maze', 'Moonwalk', 'Puzzle', 'Steer a rover through the rocks.'],
  ['lander', 'Soft Landing', 'Strategy', 'Spend your fuel on a gentle landing.'],
  ['hanoi', 'Orbital Crane', 'Strategy', 'Rebuild the stack on the far pad.'],
  ['cargo', 'Cargo Manifest', 'Puzzle', 'Match the cargo to the weight limit.'],
  ['power', 'Power Grid', 'Puzzle', 'Light five connected modules.'],
  ['pixels', 'Pixel Telescope', 'Puzzle', 'Decode the hidden star map.'],
  ['pairs', 'Crew Quarters', 'Memory', 'Reunite three pairs of astronauts.'],
  ['echo', 'Echo Array', 'Memory', 'Repeat the beacon sequence.'],
  ['relay', 'Last Relay', 'Strategy', 'Outplay Ghost for the final cell.'],
].map(([id,title,genre,pitch],i) => ({id,title,genre,pitch,crew:i < 4 ? 'Psychonaut' : i < 7 ? '66' : 'Ghost'}))

export const catalog = [...games,...flights]
export const crew = { Psychonaut: 'psychonaut', '66': '66', Ghost: 'ghost' }
export function validateCatalog(entries) {
  const used = new Set(['daily','match','tiebreaker','passport','star-circuit','games','studio','hangar','rush','playtest','mint','two-pilots','relay-link','home','flight'])
  for (const item of entries) {
    if (typeof item.id !== 'string' || !/^[a-z][a-z0-9-]{0,30}$/.test(item.id) ||
        used.has(item.id) || !Object.hasOwn(crew,item.crew) ||
        ![item.title,item.genre,item.pitch].every(s => typeof s === 'string' && s.trim())) {
      throw Error('Invalid or duplicate arcade entry ' + item.id)
    }
    if (!flights.includes(item) && (typeof item.mount !== 'function' ||
        !Number.isSafeInteger(item.max) || item.max < 1)) throw Error('Missing game rules for ' + item.id)
    used.add(item.id)
  }
  return entries
}
validateCatalog(catalog)

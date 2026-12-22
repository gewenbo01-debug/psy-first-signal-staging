// Bounded, deterministic rules shared by the host, preview and release checks.
// The scene never communicates moves, balances, contract IDs or claimed scores.
const uint=(n,lo,hi)=>Number.isSafeInteger(n)&&n>=lo&&n<=hi
const text=(s,min,max)=>typeof s==='string'&&s===s.trim()&&[...s].length>=min&&[...s].length<=max&&!/[\x00-\x1f\x7f-\x9f<>\u202a-\u202e\u2066-\u2069]/u.test(s)
const keys=(o,names)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join(',')===names.split(' ').sort().join(',')
function check(ok,why) {if(!ok)throw Error(why)}
export function validId(id) {
  return typeof id==='string' && id.length>=3 && id.length<=30 && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id)
}
function labels(g) {
  return validId(g.id)&&text(g.title,2,28)&&text(g.pitch,8,76)&&
    ['Strategy','Puzzle','Memory','Timing','Adventure'].includes(g.genre)&&
    ['66','Ghost','Psychonaut'].includes(g.crew)
}
export function validateListing(l) {
  check(keys(l,'id title pitch genre crew max sha256')&&labels(l)&&uint(l.max,1,14985)&&hex(l.sha256),'Invalid listing.')
  return l
}
export function evaluate(rules,choices) {
  check(Array.isArray(choices)&&choices.length<=rules.turns,'Invalid number of moves.')
  let state=rules.start,points=0,moves=0
  for(let i=0;i<choices.length;i++){
    const choice=choices[i]
    check(uint(choice,0,rules.actions),'Invalid choice.')
    const [next,gain]=rules.table[state][choice]
    state=next
    points+=gain
    moves+=choice*4**i
  }
  return {state,points,win:choices.length===rules.turns&&points>=rules.target,moves}
}
export function replay(rules,moves) {
  check(uint(moves,0,4**rules.turns-1),'Invalid packed replay.')
  return evaluate(rules,Array.from({length:rules.turns},(_,i)=>(moves>>>(i*2))&3))
}
export function validateGame(g) {
  check(keys(g,'id title pitch genre crew buttons rules solution')&&labels(g),'Invalid game metadata.')
  const r=g.rules
  check(keys(r,'turns actions start target table')&&uint(r.turns,2,15)&&uint(r.actions,2,3)&&uint(r.target,1,999*r.turns),'Invalid rule parameters.')
  check(Array.isArray(g.buttons)&&g.buttons.length===r.actions&&new Set(g.buttons).size===r.actions&&g.buttons.every(s=>text(s,1,14)),'Invalid button labels.')
  const t=r.table
  check(Array.isArray(t)&&uint(t.length,1,32)&&uint(r.start,0,t.length-1),'Invalid table size or start state.')
  for(const row of t){
    check(Array.isArray(row)&&row.length===r.actions+1,'Invalid table width.')
    for(const [i,edge] of row.entries())check(Array.isArray(edge)&&edge.length===2&&uint(edge[0],0,t.length-1)&&uint(edge[1],0,i?999:0),'Invalid transition.')
  }
  check(Array.isArray(g.solution)&&g.solution.length===r.turns&&g.solution.every(c=>uint(c,1,r.actions))&&evaluate(r,g.solution).win,'No valid winning path.')
  return g
}
const hex=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s)
export const pairMethodId=1123957345

// A V3 author mint permits guest play and social links only. Keep it out
// of validateEntry(), which is also used by the single-round wallet flow.
export function validateSocialEntry(entry) {
  const p=entry?.proof
  if(p?.methodId!==pairMethodId)return validateEntry(entry)
  check(keys(entry,'game html proof'),'Invalid package.')
  validateEntry({...entry,proof:null},true)
  check(entry.html.trim()&&keys(p,'cid uid deployCp cp execution binding codeHash artifactHash methodId tokenId')&&
    [p.binding,p.codeHash,p.artifactHash].every(hex)&&typeof p.tokenId==='string'&&/^0x[0-9a-f]{64}$/.test(p.tokenId)&&
    uint(p.cid,1,4294967295)&&uint(p.uid,1,2097151)&&uint(p.cp,1,4294967295)&&
    uint(p.deployCp,1,p.cp-1)&&uint(p.execution,p.deployCp,p.cp),'Invalid Staging game mint.')
  return entry
}

export function validateEntry(entry,preview=false) {
  check(keys(entry,'game html proof'),'Invalid package.')
  const g=validateGame(entry.game)
  check(typeof entry.html==='string'&&new TextEncoder().encode(entry.html).length<=49152,'Invalid scene.')
  const p=entry.proof
  if(preview&&p===null)return entry
  const s=evaluate(g.rules,g.solution)
  const common='cid uid deployCp cp execution moves state points win codeHash methodId'
  const bound=hex(p?.binding)
  const publicRead=bound&&keys(p,common+' binding')
  const receipt=keys(p,common+' deployHash txHash artifactHash'+(bound?' binding':''))&&
    [p.deployHash,p.txHash,p.artifactHash].every(hex)
  check((publicRead||receipt)&&hex(p?.codeHash)&&
    uint(p.cid,1,4294967295)&&uint(p.uid,1,2097151)&&p.methodId===397247112&&
    uint(p.cp,1,4294967295)&&uint(p.deployCp,1,p.cp-1)&&uint(p.execution,p.deployCp,p.cp)&&
    ['moves','state','points','win'].every(k=>s[k]===p[k]),'Invalid Staging game receipt.')
  return entry
}

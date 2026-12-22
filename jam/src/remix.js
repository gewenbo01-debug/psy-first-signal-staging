// Remix only verified releases. The host must verify the parent's public
// package and round before passing it here. No scene code runs in this module.
import {validateEntry,validateSocialEntry} from './creator-rules.js'

export const remixPresets=Object.freeze([
  {id:'sprint',label:'Sprint',prompt:'Make it shorter with a bright coral sky.'},
  {id:'precision',label:'Precision',prompt:'Make it harder with a perfect route and violet light.'},
  {id:'marathon',label:'Marathon',prompt:'Give me a longer run under an emerald sky.'}
].map(Object.freeze))

export function recommendPreset(text){
  if(typeof text!=='string')return null
  if(/\b(sprint|short(er)?|quick(er)?|fast(er)?|easy|easier|brief|coral|sunset|fewer)\b/i.test(text))return 'sprint'
  if(/\b(marathon|long(er)?|extend(ed)?|endurance|emerald|green|more (time|turns|moves))\b/i.test(text))return 'marathon'
  if(/\b(precision|precise|hard(er)?|tricky|tight(er)?|tough(er)?|perfect|expert|violet|purple|difficult|challenging)\b/i.test(text))return 'precision'
  return null
}

export const remixOptIn='<!--psy-remix:allow-->\n'
const header=/^<!--psy-remix:allow-->\n<!--psy-remix:v1:([1-9]\d{0,9}):([1-9]\d{0,6}):([a-f0-9]{64}):(sprint|precision|marathon)-->\n/
const roots=[
  ['starweave',1584,'617d242dc668c7019a4d60bbe483490a473de6768f6abf9a341960d86d71de76'],
  ['duskseed',1583,'7f1c7d35c158b05d27b33bddf74d576fdbf48e7f71e8bdbfe7e7e28b5beefcb3'],
  ['tango-tow',1582,'79e85081fe38c6e76c2f110942a1e25a34a37bc2bcc7cfdeadf67f8c927e5912']
]

// A lineage tag is the child's attribution claim. Its parent still has to
// match the stated contract, user and binding (code hash for legacy Tango).
export function remixParent(html){
  if(typeof html!=='string')return null
  const m=header.exec(html)
  if(!m||Number(m[1])>0xffffffff||Number(m[2])>=2**21)return null
  return {cid:Number(m[1]),uid:Number(m[2]),digest:m[3],preset:m[4]}
}

function original({game,proof}){
  return proof.uid===994800&&roots.some(([id,cid,digest])=>
    id===game.id&&cid===proof.cid&&digest===(proof.binding??proof.codeHash))
}
export function canRemix(entry){
  try{
    validateSocialEntry(entry)
    return original(entry)||!!(entry.proof.binding&&entry.html.startsWith(remixOptIn)&&
      entry.html.slice(remixOptIn.length).trim())
  }catch{return false}
}

// Highest-scoring playable route by dynamic programming. Never enumerate
// 3^15 move strings. Only one best path per reachable state is necessary.
function solve(rules,best=true){
  let paths=new Map([[rules.start,{score:0,moves:[]}]])
  for(let i=0;i<rules.turns;i++){
    const next=new Map()
    for(const [state,{score,moves}] of paths){
      for(let move=1;move<=rules.actions;move++){
        const [to,gain]=rules.table[state][move]
        if(!next.has(to)||(best?next.get(to).score<score+gain:next.get(to).score>score+gain))
          next.set(to,{score:score+gain,moves:[...moves,move]})
      }
    }
    paths=next
  }
  return [...paths.values()].sort((a,b)=>best?b.score-a.score:a.score-b.score)[0]
}

// Edit known example scenes as inert strings. Do not interpolate the
// creator's title, prompt, button names, or any other user text into script.
function section(html,start,end,replacement){
  const a=html.indexOf(start)
  const b=html.indexOf(end,a+start.length)
  if(a<0||b<0)throw Error('This scene needs a custom remix.')
  return html.slice(0,a)+replacement+html.slice(b)
}

// Keep the original animated constellation, but redesign the spool economy.
// The same values drive the in-scene hints and the contract's transition table.
function stars(game,html,preset,repeat){
  const {rules}=game
  const standard={
    sprint:[4,1,3,[3,5,0,3,5,8],'Light 13 stars in 4 moves. Your first weave gives you a head start.'],
    precision:[7,0,2,[4,5,0,2,4,7],'Light 13 stars in 7 moves. A full spool spills if you gather again.'],
    marathon:[10,0,2,[3,5,0,1,2,4],'Light 13 stars in 10 moves. A full large spool earns 4 stars.']
  }[preset]
  // Remixing a remix with the same style still changes the puzzle.
  const alternate=repeat&&rules.turns===standard[0]
  const [turns,start,bonus,rewards,pitch]=alternate?{
    sprint:[3,1,4,[3,5,0,3,5,8],'Light 13 stars in 3 moves. Weave once to unlock two free lights.'],
    precision:[8,0,2,[1,4,0,2,4,7],'Light 13 stars in 8 moves. Overfilling your spool spills every light.'],
    marathon:[11,0,2,[3,5,0,1,2,4],'Light 13 stars in 11 moves. Three full weaves wake the whale.']
  }[preset]:standard
  const spill=preset==='precision'
  const gather=[1,spill?0:1,3,4,5,spill?2:5]
  rules.turns=turns
  rules.start=start
  rules.target=13
  rules.table=gather.map((next,state)=>[[state,0],[next,0],[state<2?bonus:2,rewards[state]]])
  game.pitch=pitch
  const tips=`  const gain=${JSON.stringify(rewards)}[s.state];
  let msg=gain?'Weave '+gain+(gain===1?' star':' stars'):'Gather starlight';
  if(s.turn===s.turns)msg=s.won?'The whale awakes!':${spill&&!alternate?"'Try weaving first'":"'Weave when full'"};
  else if(!s.turn && replay)msg=${preset==='marathon'||spill&&alternate?"'Gather first!'":"'Try weaving first'"};
  else if(count===cap)msg=${spill?"'Full! Avoid spills'":"'Full! Weave '+gain+' stars'"};
`
  const startTip=html.includes('  let msg=count')?'  let msg=count':'  const gain=['
  return section(html,startTip,"  el('tip').textContent=msg;",tips)
    .replace(/render\(\{turn:0,state:\d+,points:0,last:null\}\)/,`render({turn:0,state:${start},points:0,last:null})`)
}

function meadow(game,html,preset,repeat){
  const [turns,initial,rays]={
    sprint:[6,2,[2,1,1]],precision:[8,3,[2,2,1]],marathon:[12,0,[1,1,2]]
  }[preset]
  const start=repeat&&game.rules.start===initial?(initial+1)%5:initial
  const flies=[0,1,3,6,10]
  const table=rays.flatMap((sun,i)=>flies.map((score,heat)=>{
    const next=(i+1)%3*5
    const warmed=heat+sun
    return [[next+heat,0],[next+(warmed>4?0:warmed),0],[next,score]]
  }))
  const target=solve({turns,actions:2,start,table}).score
  game.rules={turns,actions:2,start,target,table}
  game.pitch=`Free ${target} fireflies in ${turns} moves. More than 4 heat burns the bud.`
  return html.replace(/const rays=\[\d,\d,\d\]/,'const rays='+JSON.stringify(rays))
    .replace(/paint\(\{state:\d+,turn:0,turns:\d+,points:0\}\)/,`paint({state:${start},turn:0,turns:${turns},points:0})`)
    .replace('Try a bloom before the first double sun.','Check the next sun before you soak.')
}

// Rebuild both the ice field and every reachable pair of crate positions.
// Wall, rock, or other crate stops a slide. A dock catches a moving crate.
function tow(game,html,preset,repeat){
  const [turns,...board]={
    sprint:[5,[29,31],[0,7,11,19,24,26,28],[2,5]],
    precision:[9,[28,33],[3,12,13,25,27,32,34],[1,6]],
    marathon:[12,[29,32],[3,7,9,14,19,20,22],[2,5]]
  }[preset]
  const mirror=repeat&&html.includes('const cells=['+JSON.stringify(board[0]))
  const [start,rock,docks]=mirror?board.map(list=>list.map(p=>p+6-2*(p%7))):board
  const cells=[start],table=[]
  for(const [index,pair] of cells.entries()){
    const active=pair.findIndex(p=>!docks.includes(p))
    const push=offset=>{
      if(active<0)return [index,0]
      const next=[...pair]
      for(;;){
        const p=next[active],q=p+offset
        if(q<0||q>=35||Math.abs(q%7-p%7)>1||rock.includes(q)||q===pair[1-active])break
        next[active]=q
        if(docks.includes(q))break
      }
      let to=cells.findIndex(([a,b])=>a===next[0]&&b===next[1])
      if(to===-1)to=cells.push(next)-1
      return [to,docks.includes(next[active])?100:0]
    }
    table.push([[index,0],push(-1),push(-7),push(1)])
  }
  game.rules={turns,actions:3,start:0,target:200,table}
  game.pitch=`Dock both crates in ${turns} pushes. Slide past the new ice walls.`
  const guide=solve(game.rules).moves,route=[0]
  for(const action of guide)route.push(table[route.at(-1)][action][0])
  const data=Object.entries({cells,rock,docks,route,guide})
    .map(([key,value])=>'const '+key+'='+JSON.stringify(value)+';\n').join('')
  const hints=`function hint(){
  if(now.points===200)return ['Both crates','secured!'];
  if(leftPath>=0)return ['On push '+(leftPath+1)+',','try '+words[guide[leftPath]]+'!'];
  if(now.turn<=reveal)return ['Push '+(now.turn+1),'Try '+words[guide[now.turn]]+'!'];
  if(now.turn===guide.length-1)return ['One last','push!'];
  return now.points===100?['Crate B','to the dock!']:['Slide until','you stop!'];
}
`
  const arranged=section(html,'const cells=','const words=',data)
  return section(arranged,'function hint(){','function fit(){',hints)
    .replace('now.state===19||now.state===22','now.points===200')
}

// Opted-in custom scenes consume the host's dynamic turn and target values.
// Preserve their state space, button semantics and visuals. Skip variants
// where every legal route would earn the same score.
function custom(game,html,preset){
  const r=game.rules
  const aim={sprint:Math.max(2,Math.floor(r.turns*.7)),precision:r.turns,
    marathon:Math.min(15,Math.ceil(r.turns*1.4))}[preset]
  const lengths=Array.from({length:14},(_,i)=>i+2).sort((a,b)=>Math.abs(a-aim)-Math.abs(b-aim))
  for(const turns of lengths){
    if(preset==='sprint'&&turns>r.turns||preset==='marathon'&&turns<r.turns)continue
    const rules={...r,turns}
    const maximum=solve(rules).score,minimum=solve(rules,false).score
    if(maximum<=minimum)continue
    rules.target=preset==='sprint'?minimum+Math.ceil((maximum-minimum)*.75):maximum
    if(turns===r.turns&&rules.target===r.target)continue
    game.rules=rules
    game.pitch=`Reach ${rules.target} points in ${turns} turns. Every move counts.`
    return html
  }
  throw Error('Choose another remix style for this game.')
}

function variant(game,html,preset,repeat){
  const buttons=game.buttons.join('|')
  if(buttons==='Gather|Weave'&&html.includes('const light=[1,2,0,1,2,3]'))return stars(game,html,preset,repeat)
  if(buttons==='Soak sun|Bloom'&&html.includes('flies=[0,1,3,6,10]'))return meadow(game,html,preset,repeat)
  if(buttons==='Push left|Push up|Push right'&&html.includes('offsets=[0,-1,-7,1]'))return tow(game,html,preset,repeat)
  return custom(game,html,preset)
}

export function remixGame(entry,{preset,prompt,title}={}){
  if(!canRemix(entry))throw Error('This game has not enabled remixing.')
  const mode=remixPresets.find(m=>m.id===(preset??recommendPreset(prompt)??'sprint'))
  if(!mode)throw Error('Choose a remix style.')
  const game=structuredClone(entry.game)
  const {cid,uid,binding,codeHash}=entry.proof
  const name=title??(Array.from(game.title).slice(0,27-mode.label.length).join('').trim()+' '+mode.label)
  if(typeof name!=='string'||[...name.trim()].length<2||[...name.trim()].length>28)
    throw Error('Use a title of 2 to 28 characters.')
  game.title=name.trim()
  const slug=game.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')
  game.id=('rx-'+cid+'-'+(slug.replace(/^-+|-+$/g,'')||mode.id)).slice(0,30).replace(/-+$/,'')
  const line='<!--psy-remix:v1:'+cid+':'+uid+':'+(binding??codeHash)+':'+mode.id+'-->\n'
  const degrees={sprint:75,precision:310,marathon:235}[mode.id]
  const style='<style data-psy-palette>body{filter:hue-rotate('+degrees+'deg)}</style>\n'
  let body=entry.html.replace(header,'')
  if(body.startsWith(remixOptIn))body=body.slice(remixOptIn.length)
  body=body.replace(/^<style data-psy-palette>body\{filter:hue-rotate\(\d{1,3}deg\)\}<\/style>\n/,'')
  const repeat=remixParent(entry.html)?.preset===mode.id
  const html=remixOptIn+line+style+variant(game,body,mode.id,repeat)
  const solution=solve(game.rules)
  game.solution=solution.moves
  validateEntry({game,html,proof:null},true)
  return {game,html}
}

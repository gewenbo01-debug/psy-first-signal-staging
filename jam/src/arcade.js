import {mountPair} from './pair-ui.js'
import {pairCandidate,indexedContract} from './community.js'
import {verifyPairCode} from './pair-chain.js'
import {recordRelease} from './passport.js'
import { icon } from './game-art.js'
import { communityGame,communityPage,communitySnapshots } from './community.js'
import {savedIds} from './fast-releases.js'
import { readPassport,recordRemix } from './passport.js'
import { mountPassport } from './passport-ui.js'
import { mountCircuit } from './circuit-ui.js'
import {parseChallenge,tierLinks} from './challenge.js'
import {unavailable} from './social.js'
import { creatorId, loadCuratedSource, loadCreatorGames } from './creator-catalog.js'
import { catalog as builtins, games as builtinGames } from './library.js'
import { colors, createProfile } from './profile.js'
import { createRush } from './rush-ui.js'

const $ = id => document.getElementById(id)
const on = (selector,doIt) => document.querySelectorAll(selector).forEach(el => el.addEventListener('click',doIt))
const text = (type,label) => Object.assign(document.createElement(type),{textContent:label})
const rootURL = () => location.pathname.includes('/jam/') ?
  new URL('../',location.href) : new URL('https://gewenbo01-debug.github.io/psy-first-signal-staging/')

export function createArcade({show,home,launch,tone,canBoost}) {
  const catalog=[...builtins], games=[...builtinGames]
  const profile = createProfile()
  const circuit={id:'star-circuit',title:'Star Circuit',genre:'Puzzle',crew:'Ghost',max:54,
    pitch:'Connect five stars. Take on a new sky every day.',mount:()=>circuitView('#daily')}
  catalog.unshift(circuit)
  for(const a of document.querySelectorAll('[data-tier]'))a.href=tierLinks[a.dataset.tier]
  function circuitView(link){
    screen('circuitPanel',link)
    cleanup=mountCircuit({root:$('circuitPanel'),link,profile,tone,game:circuit})
  }
  function passport(uid=null,squad=null){
    if(!Number.isInteger(uid)||uid<1||uid>=2**21)uid=null
    screen('passportPanel',uid?'#pilot/'+uid:squad||'#passport')
    cleanup=mountPassport({root:$('passportPanel'),profile,catalog,publicUid:uid})
  }
  let cleanup, filter = 'All', skin = profile.current(catalog)
  const base = rootURL()
  const rush = createRush({profile,screen,launch,tone,canBoost})
  function screen(id,hash) {
    if (typeof cleanup==='function') cleanup()
    cleanup=null
    $('miniGame').replaceChildren()
    if (hash !== undefined) {
      try { history.replaceState(null,'',location.pathname+location.search+hash) } catch {}
    }
    show(id)
    $(id).scrollTop = 0
    $(id).setAttribute('tabindex','-1')
    $(id).focus({preventScroll:true})
  }
  async function resolveParent(parent) {
    const {cid,digest,uid}=parent
    if(cid===1582){
      const original=await loadCuratedSource('tango-tow')
      if(original.proof.cid===cid&&original.proof.codeHash===digest&&original.proof.uid===uid)
        return {id:original.game.id,title:original.game.title}
    }else{
      const item=games.find(g=>g.cid===cid&&g.author)||await communityGame(cid)
      if(item.author===uid&&item.binding===digest&&item.remixable)return item
    }
    throw Error('Original game could not be verified.')
  }
  function launchGame(game, exit=library, link) {
    screen('miniGame',link||'#'+game.id)
    try {
      cleanup = game.mount({
        root:$('miniGame'),exit,link,duelHash:link,resolveParent,exitLabel:exit===library?'All games':'Back to Rush',finish:points => profile.finish(game,points)
      })
    } catch {
      const back=text('button','Back to games')
      back.className='primary'
      back.onclick=library
      $('miniGame').replaceChildren(text('p','The game stopped. Try another game or reload.'),back)
    }
  }
  function hangar() {
    screen('hangarPanel','#hangar')
    skin = profile.current(catalog)
    const available = id => profile.available(id,catalog)
    $('paintMeta').textContent=colors.filter(c=>available(c.id)).length+' / '+ colors.length+' styles unlocked'
    const completed=profile.count(catalog)
    $('paintStatus').textContent='Local progress · '+completed+(completed===1?' game finished.':' different games finished.')
    $('paints').replaceChildren(...colors.map(paint=>{
      const button=text('button','')
      const swatch=text('i','')
      swatch.style.setProperty('--paint',paint.color)
      const name=text('strong',paint.name)
      const hint=text('span',available(paint.id) ? paint.id === skin ? 'Equipped' : 'Equip' : paint.id==='coral' ? profile.dailyProgress().days+' / 3 days · Daily Rush' : paint.requirement)
      button.disabled=!available(paint.id)
      button.setAttribute('aria-pressed',String(paint.id===skin))
      button.append(swatch,name,hint)
      button.onclick=()=>{
        const saved=profile.equip(paint.id,catalog)
        hangar()
        $('paintStatus').textContent=paint.name+' equipped.'+(saved?'':' Storage unavailable. This tab only.')
        $('paints').querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
        tone(670)
      }
      return button
    }))
  }
  let page=0,more=false,loading=false,notice=''
  function register(item){
    const i=games.findIndex(g=>g.id===item.id)
    if(i!==-1){
      if(item.snapshot&&!games[i].snapshot)return
      if(!games[i].author)throw Error('Reserved game ID.')
      games[i]=item
      catalog[catalog.findIndex(g=>g.id===item.id)]=item
    }else{
      games.push(item)
      catalog.push(item)
    }
    // A child-authored attribution is only a claim. Match a real local
    // publication, the opted-in parent and the source digest before credit.
    const parent=item.parent
    if(parent&&parent.cid<item.cid&&parent.uid!==item.author&&
       readPassport().releases.some(r=>r.cid===parent.cid&&r.uid===parent.uid)){
      resolveParent(parent).then(()=>recordRemix({parentCid:parent.cid,parentUid:parent.uid,
        cid:item.cid,uid:item.author})).catch(()=>{})
    }
  }
  function updateShelf(){
    if(document.body.dataset.view==='gameShelf')drawList()
  }
  async function discover(reset=false){
    if(loading)return
    if(reset)page=0
    loading=true
    notice='Checking for new games…'
    updateShelf()
    try {
      const result=await communityPage(page,item=>{register(item);updateShelf()})
      more=result.more
      page++
      notice=result.rejected?'Some releases are still pending or could not be verified.':''
    }catch{
      notice='The Staging index is unavailable. Try again shortly.'
    }finally{
      loading=false
      updateShelf()
    }
  }
  $('communityNext').onclick=()=>discover(!more)
  // A verified replacement gets its own card, even for a previously seen ID.
  // Only the progress label can change on an existing game object.
  const cards=new WeakMap()
  function card(game) {
    if(!cards.has(game)){
      const item=document.createElement(game.mount?'button':'a')
      if (game.mount) item.onclick=()=>game===circuit?circuitView('#daily'):launchGame(game)
      else item.href=new URL('arcade/#'+game.id,base).href
      item.dataset.game=game.id
      const drawing=game===circuit?'circuit':game.cid===1584?'starweave':game.cid===1583?'duskseed':game.parent?'remix':null
      const label=text('span',''), progress=text('small','')
      label.append(progress,text('strong',game.title),text('span',game.pitch))
      item.append(icon(game.id,game.author ? game.genre : null,drawing),label,text('b','↗'))
      cards.set(game,{item,progress})
    }
    const {item,progress}=cards.get(game)
    const done=profile.cleared(game.id)
    const meta=game.author ? (game.parent?'Remix':'Community')+' · '+game.author+(done?' · Best '+profile.best(game):'')
      : game.genre+'  ·  '+(done ? game.mount ? 'Best '+profile.best(game) : 'Cleared' : game.crew)
    const label=meta+(game.snapshot?' · Saved':'')
    if(progress.textContent!==label)progress.textContent=label
    return item
  }
  function drawList() {
    const best=rush.todayBest()
    $('shelfMint').textContent=profile.available('mint',catalog)?'Unlocked · Equip in Hangar →':
      profile.count(catalog)+' / 3 games finished · View paints →'
    $('shelfRace').textContent=best ? 'Today’s best · '+best+' pts →':'Take on Daily Rush →'
    const community=filter==='Community'
    const stats=readPassport()
    $('dailyBest').textContent=stats.today?'Today · '+stats.todayBest+' pts':'Daily puzzle'
    $('levelHint').textContent='Level '+stats.level+' · '+stats.xp+' XP'
    const list=community ? catalog.filter(g=>g.author).sort((a,b)=>b.cid-a.cid) :
      catalog.filter(game=>filter==='Finished'?profile.cleared(game.id):filter==='All'||game.genre===filter)
    $('shelfTitle').textContent=community?'Community':'All games'
    $('communityFeature').hidden=!community
    document.querySelector('.shelfLead').hidden=community
    $('communityNote').hidden=!community
    $('communityState').hidden=!community||!notice
    $('communityState').textContent=notice
    $('communityNext').hidden=!community||loading
    $('communityNext').textContent=more?'More releases':'Refresh releases'
    $('totalGames').textContent=list.length+' '+(list.length===1?'game':'games')
    for(const button of $('categories').children) button.setAttribute('aria-pressed',String(filter===button.textContent))
    const root=$('catalog'), items=list.map(card)
    if(root.childElementCount!==items.length || items.some((item,i)=>root.children[i]!==item))
      root.replaceChildren(...items)
    if(community&&!list.length&&!notice)$('catalog').append(text('p','No verified releases on this page.'))
    if (!community&&!list.length) $('catalog').append(text('p','Finish a game to see it here. Try Pulse Lab for a five-tap warmup.'))
  }
  function library(link) {
    filter=link==='#community'?'Community':'All'
    screen('gameShelf',link==='#community'?'#community':'#games')
    drawList()
  }
  function categories() {
    $('categories').replaceChildren(...['All','Community',...new Set(catalog.map(g=>g.genre)),'Finished'].map(category=>{
      const filterBtn=text('button',category)
      filterBtn.onclick=()=>{
        filter=category
        try{history.replaceState(null,'',location.pathname+location.search+(category==='Community'?'#community':'#games'))}catch{}
        if(filter==='Community')discover(true)
        drawList()
      }
      return filterBtn
    }))
  }
  categories()
  // These verified starter games are usable before the live index responds.
  // Never overwrite a newer live entry with a packaged copy.
  communitySnapshots().then(items=>{
    for(const item of items) register(item)
    updateShelf()
  }).catch(()=>{ $('catalogStatus').hidden=false })
  // Remember titles outside the latest page, but reverify before displaying.
  for(const id of profile.completedIds().filter(id=>/^community-[1-9]\d{0,9}$/.test(id)&&
    !savedIds.includes(Number(id.slice(10)))).slice(-12)){
    communityGame(Number(id.slice(10))).then(game=>{register(game);updateShelf()}).catch(()=>{})
  }
  const ready=loadCreatorGames(builtins).then(items=>{
    if(!items.length)return
    catalog.unshift(...items)
    games.push(...items)
    categories()
    if(document.body.dataset.view==='gameShelf')drawList()
    if(document.body.dataset.view==='hangarPanel')hangar()
  }).catch(()=>{ $('catalogStatus').hidden=false })
  document.querySelector('.gear').append(icon('mint'))
  $('firstFlight').href=base.href
  $('weekly').href=new URL('arcade/?view=weekly',base).href
  on('[data-home]',home)
  on('[data-daily]',()=>circuitView('#daily'))
  on('[data-passport]',passport)
  on('[data-library]',library)
  on('[data-hangar]',hangar)
  on('[data-rush]',()=>rush.lobby())
  on('#studio',()=>rush.studio())
  on('#trainBoost',()=>launchGame(games.find(g=>g.id==='pulse'),rush.returnToRace))
  function openPair(hash,match){
    const cid=Number(match[1]),owner=match[2]?Number(match[2]):undefined
    screen('miniGame',hash)
    const root=$('miniGame'),ab=new AbortController()
    const leave=()=>library('#community')
    const current=()=>!ab.signal.aborted&&location.hash===hash
    const back=text('button','Back to Community')
    back.className='primary'
    back.onclick=leave
    root.replaceChildren(text('p','Verifying the deployed game…'),back)
    cleanup=()=>ab.abort()
    async function load(){
      if(cid>0xffffffff||owner>=2**21)throw Error()
      const entry=await pairCandidate(await indexedContract(cid))
      if(!current())return
      await verifyPairCode(entry,entry.deployCp)
      if(!current())return
      root.replaceChildren()
      const dispose=mountPair({...entry,root,owner,exit:leave,signal:ab.signal,onMint:state=>{
        if(!current()||!state.claimed||state.owner!==entry.uid)return
        try{recordRelease({cid,uid:entry.uid,title:entry.game.title})}catch{}
        communityGame(cid,{live:true}).then(item=>{register(item);updateShelf()}).catch(()=>{})
      }})
      cleanup=()=>{ab.abort();dispose?.()}
    }
    load().catch(()=>{
      if(!current())return
      const retry=text('button','Check again')
      retry.className='primary'
      retry.onclick=()=>openPair(hash,match)
      root.replaceChildren(text('p','Unable to verify this game on Psy Staging. No transaction was requested.'),retry,back)
    })
  }
  function route(hash) {
    const pair=/^#pair-([1-9]\d{0,9})(?:\?owner=([1-9]\d{0,6}))?$/.exec(hash)
    if(pair){openPair(hash,pair);return true}
    const challenge=hash.startsWith('#challenge/')
    const remix=hash.startsWith('#remix/')
    const source=challenge?parseChallenge(hash)?.sourceId:remix?hash.slice(7):hash.slice(1)
    const kind=challenge?'challenge':'remix'
    if(hash==='#passport')passport()
    else if(hash.startsWith('#squad/'))passport(null,hash)
    else if(/^#pilot\/[1-9][0-9]{0,6}$/.test(hash)&&Number(hash.slice(7))<2**21)passport(Number(hash.slice(7)))
    else if(hash==='#star-circuit'||hash==='#daily'||/^#(match|tiebreaker)(?:$|\/)/.test(hash))
      circuitView(hash==='#star-circuit'?'#daily':hash)
    else if(hash.startsWith('#moon-mirror?pass=')||/^#moon-mirror\?browser=[1-9]\d{0,6}$/.test(hash)){
      const game=builtinGames.find(g=>g.id==='moon-mirror')
      if(game)launchGame(game,library,hash)
      else library()
    }
    else if(hash.startsWith('#duel/')){
      const game=builtinGames.find(g=>['pulse','moon-mirror'].includes(g.id)&&hash.startsWith('#duel/'+g.id+'/'))
      if(game)launchGame(game,library,hash)
      else library()
    }
    else if (hash==='#games') library()
    else if (hash==='#community'){
      filter='Community'
      library('#community')
      discover(true)
    }
    else if (/^community-[1-9][0-9]{0,9}$/.test(source)){
      const cid=Number(source.slice(10))
      screen('miniGame',hash)
      const panel=$('miniGame')
      panel.replaceChildren(text('h2','Community'),text('p','Verifying contract '+cid+' and the first score on Psy Staging…'))
      const active=()=>location.hash===hash && document.body.dataset.view==='miniGame'
      const back=text('button','All games')
      back.onclick=library
      panel.append(back)
      const cached=games.find(g=>g.cid===cid&&g.author)
      const load=(challenge||remix)&&cached?Promise.resolve(cached):communityGame(cid)
      load.then(item=>{
        if(!active())return
        register(item)
        filter='Community'
        launchGame(item,library,hash)
      }).catch(()=>{
        if(!active())return
        const retry=text('button','Check again')
        retry.className='primary'
        retry.onclick=()=>route(hash)
        panel.replaceChildren(text('h2','Release unavailable'),text('p','Could not verify the game and the author’s first round. No wallet is needed to retry.'),retry,back)
      })
    }
    else if (challenge||remix){
      screen('miniGame',hash)
      const panel=$('miniGame')
      panel.textContent='Checking the game…'
      ready.then(()=>{
        if(location.hash!==hash||document.body.dataset.view!=='miniGame')return
        const game=source&&creatorId(source)&&games.find(g=>g.id===source&&!builtinGames.includes(g))
        if(game)launchGame(game,library,hash)
        else unavailable(panel,library,kind)
      })
    }
    else if (hash==='#studio') rush.studio()
    else if (hash==='#hangar') hangar()
    else if (hash==='#rush'||hash==='#playtest'||hash.startsWith('#rush=')) rush.open(hash)
    else {
      const game = games.find(g=>'#'+g.id===hash)
      if (game) launchGame(game)
      else if(creatorId(hash.slice(1))&&!builtins.some(g=>'#'+g.id===hash)){
        screen('miniGame',hash)
        $('miniGame').textContent='Loading game…'
        ready.then(()=>{
          if(location.hash!==hash||document.body.dataset.view!=='miniGame')return
          const loaded=games.find(g=>'#'+g.id===hash)
          if(loaded)launchGame(loaded)
          else library()
        })
      }else return false
    }
    return true
  }
  return {
    rush,route,get skin(){ return skin },
    reset(){
      rush.reset()
      if(typeof cleanup==='function') cleanup()
      cleanup=null
      const best=rush.todayBest()
      $('dailyGoal').textContent=best ? 'Daily best · '+best+' pts' : 'Daily challenge · 16 rings'
      skin=profile.current(catalog)
    },
    refresh(view){
      if (view==='gameShelf') drawList()
      if (view==='passportPanel') route(location.hash)
      if (view==='hangarPanel') hangar()
      if (view==='menu') this.reset()
    }
  }
}

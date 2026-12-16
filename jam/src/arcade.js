import { icon } from './game-art.js'
import { creatorId, loadCreatorGames } from './creator-catalog.js'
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
  function launchGame(game, exit=library) {
    screen('miniGame','#'+game.id)
    try {
      cleanup = game.mount({
        root:$('miniGame'),exit,exitLabel:exit===library?'All games':'Back to Rush',finish:points => profile.finish(game,points)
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
    $('paintMeta').textContent=colors.filter(c=>available(c.id)).length+' / '+ colors.length+' paints unlocked'
    $('paintStatus').textContent='Local progress · '+profile.count(catalog)+' different games finished.'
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
  function drawList() {
    $('shelfMint').textContent=profile.available('mint',catalog)?'Unlocked · Equip in Hangar →':
      profile.count(catalog)+' / 3 games finished · View paints →'
    $('shelfRace').textContent=rush.todayBest() ? 'Today’s best · '+rush.todayBest()+' pts →':'Take on Daily Rush →'
    const list=catalog.filter(game=>filter==='All'|| (filter==='Finished' ? profile.cleared(game.id) : game.genre===filter))
    $('totalGames').textContent=list.length+' '+(list.length===1?'game':'games')
    for(const button of $('categories').children) button.setAttribute('aria-pressed',String(filter===button.textContent))
    $('catalog').replaceChildren(...list.map(game=>{
      const item=document.createElement(game.mount?'button':'a')
      if (game.mount) item.onclick=()=>launchGame(game)
      else item.href=new URL('arcade/#'+game.id,base).href
      item.dataset.game=game.id
      const art=icon(game.id)
      const label=text('span','')
      const status=profile.cleared(game.id)
      const meta=game.genre+(status ? game.mount ? '  ·  Best '+profile.best(game) : '  ·  Cleared' : '  ·  '+game.crew)
      label.append(text('small',meta),text('strong',game.title),text('span',game.pitch))
      item.append(art,label,text('b','↗'))
      return item
    }))
    if (!list.length) $('catalog').append(text('p','Finish a game to see it here. Try Pulse Lab for a five-tap warmup.'))
  }
  function library() {
    screen('gameShelf','#games')
    drawList()
  }
  function categories() {
    $('categories').replaceChildren(...['All',...new Set(catalog.map(g=>g.genre)),'Finished'].map(category=>{
      const filterBtn=text('button',category)
      filterBtn.onclick=()=>{ filter=category; drawList() }
      return filterBtn
    }))
  }
  categories()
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
  on('[data-library]',library)
  on('[data-hangar]',hangar)
  on('[data-rush]',()=>rush.lobby())
  on('#studio',()=>rush.studio())
  on('#trainBoost',()=>launchGame(games.find(g=>g.id==='pulse'),rush.returnToRace))
  function route(hash) {
    if (hash==='#games') library()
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
      if (view==='hangarPanel') hangar()
      if (view==='menu') this.reset()
    }
  }
}

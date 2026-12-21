// A social route can only reference a game the Arcade already knows how to load.
// The link supplies no scene code, wallet endpoint or claimed points.
import {mountCreator} from './creator-player.js'
import {verifyChallenge} from './challenge.js'
import {canRemix,remixParent} from './remix.js'
import {mountStudio} from './remix-ui.js'

export const sourceId = entry => entry.proof?.binding ? 'community-'+entry.proof.cid : entry.game.id

export function unavailable(root,exit,kind='challenge',id){
  const title=document.createElement('h2'),note=document.createElement('p'),back=document.createElement('button')
  title.textContent=kind==='challenge'?'Invalid challenge':'Remix unavailable'
  note.textContent=kind==='challenge'?'This replay does not match the game. Ask for a fresh link or play a new round.':
    'Choose a published game with remixing enabled.'
  back.textContent='All games'
  back.className='primary'
  back.onclick=exit
  root.replaceChildren(title,note,back)
  if(id){
    const play=document.createElement('a')
    play.className='text'
    play.textContent='Play original game →'
    play.href='#'+id
    root.append(document.createElement('br'),play)
  }
}

// Each source has already passed either Community verification or the curated
// file digest check. A draft or a malformed invite never enters settlement.
export function mountRelease(entry,opts){
  const {root,exit,link}=opts
  const id=sourceId(entry)
  if(link?.startsWith('#remix/')){
    if(link!=='#remix/'+id||!canRemix(entry))return unavailable(root,exit,'remix',id)
    return mountStudio(entry,id,opts)
  }
  const play=invite=>mountCreator(entry,{...opts,invite,sourceId:id,remix:canRemix(entry),parent:remixParent(entry.html)})
  if(!link?.startsWith('#challenge/'))return play(null)
  let cancelled=false,stop
  root.textContent='Checking the challenge replay…'
  verifyChallenge(link,entry).then(invite=>{
    if(cancelled)return
    root.replaceChildren()
    stop=play(invite)
  }).catch(()=>{ if(!cancelled)unavailable(root,exit,'challenge',id) })
  return ()=>{ cancelled=true;stop?.() }
}

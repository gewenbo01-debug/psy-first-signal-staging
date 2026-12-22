import {mountCreator} from './creator-player.js'
import {readPackage,maxBytes} from './browser-release.js'
import {readPreview,previewHash,launchHash} from './preview-link.js'
import sampleGame from '../examples/lantern-reef/game.json'
import sampleScene from '../examples/lantern-reef/scene.html'

const $=id=>document.getElementById(id)
const fallback='Choose game.psy.json or select game.json and scene.html together.'
let cleanup,revision=0,link=''
function clear(){
  revision++
  cleanup?.()
  cleanup=null
  $('game').replaceChildren()
  $('active').hidden=true
  $('empty').hidden=false
  $('prompt').textContent='Play your game'
  $('status').className=''
  $('shareStatus').textContent=$('status').textContent=link=''
  $('manual').value=''
  $('manual').hidden=true
  if($('source').href)URL.revokeObjectURL($('source').href)
  for(const id of ['launch','source'])$(id).removeAttribute('href')
  document.title='Playtest · Psy Arcade'
}
async function filesData(files){
  if(files.length===1&&files[0].size<=maxBytes&&/\.json$/i.test(files[0].name))
    return readPackage(await files[0].text())
  const config=files.find(file=>file.name==='game.json'),scene=files.find(file=>file.name==='scene.html')
  if(files.length!==2||!config||!scene||config.size>65536||scene.size>49152)throw Error()
  const [json,html]=await Promise.all([config.text(),scene.text()])
  return readPackage(JSON.stringify({game:JSON.parse(json),html}))
}
async function open(files){
  clear()
  const current=revision,hash=location.hash
  if(self!==top||!window.isSecureContext){
    $('status').textContent='Use the secure Psy Arcade playtest page in its own tab.'
    $('choose').disabled=true
    return
  }
  if(!files&&!hash)return
  if(files)history.replaceState(null,'',location.pathname)
  $('status').textContent='Checking game data…'
  try{
    const data=files?await filesData(files):hash==='#sample'?
      readPackage(JSON.stringify({game:sampleGame,html:sampleScene})):await readPreview(hash)
    if(current!==revision)return
    $('empty').hidden=true
    $('active').hidden=false
    $('prompt').textContent='Game preview'
    document.title=data.game.title+' · Psy Arcade playtest'
    $('status').textContent=''
    $('source').href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
    // No wallet, RPC, scoreboard, storage or approval data in a playtest.
    $('launch').href='launch.html'+launchHash(data)
    cleanup=mountCreator({...data,proof:null},{root:$('game'),exit:()=>location.assign('./#games')})
    $('share').disabled=true
    try{
      const token=files?await previewHash(data):hash
      if(current!==revision)return
      const url=new URL(location.pathname,location.origin)
      url.hash=token
      link=url.href
      $('share').disabled=false
      if(link.length>2000)$('shareStatus').textContent='Long link. Send the download too in case chat shortens it.'
    }catch{
      if(current===revision)$('shareStatus').textContent='Download the game file to share this draft.'
    }
  }catch{
    if(current!==revision)return
    clear()
    $('status').textContent=files?'Could not read the game. '+fallback:
      'Incomplete or invalid preview link. Ask for the original game.psy.json file.'
    $('status').className='error'
    $('choose').focus()
  }
}
$('share').onclick=async()=>{
  const current=revision
  if(!link)return
  try{
    await navigator.clipboard.writeText(link)
    if(current===revision)$('shareStatus').textContent=link.length>2000?'Link copied. Send the game file too if chat shortens it.':'Playtest link copied.'
  }catch{
    if(current!==revision)return
    $('manual').hidden=false
    $('manual').value=link
    $('manual').select()
    $('shareStatus').textContent='Copy the selected link to share this playtest.'
  }
}
$('choose').onclick=$('change').onclick=()=>$('file').click()
$('file').onchange=()=>{
  const files=Array.from($('file').files)
  $('file').value=''
  if(files.length)open(files)
}
window.ondragover=e=>{e.preventDefault();$('empty').classList.add('dragging')}
window.ondragleave=()=>$('empty').classList.remove('dragging')
window.ondrop=e=>{
  e.preventDefault()
  $('empty').classList.remove('dragging')
  if(e.dataTransfer?.files.length)open(Array.from(e.dataTransfer.files))
}
window.addEventListener('hashchange',()=>open())
open()

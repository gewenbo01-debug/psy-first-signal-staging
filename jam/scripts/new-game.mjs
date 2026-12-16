// A local scaffold. No network, wallet or dynamic imports from browser URLs.
import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { catalog,validateCatalog } from '../src/library.js'
const root = fileURLToPath(new URL('../src/',import.meta.url))
export function createGame(id, folder=root) {
  if (typeof id !== 'string' || !/^[a-z][a-z0-9-]{0,30}$/.test(id)) throw Error('Choose a short lowercase ID, for example orbit-tap.')
  const title = id.split('-').map(part=>part.charAt(0).toUpperCase()+part.slice(1)).join(' ')
  const module = 'game-'+id+'.js'
  const path=join(folder,module), index=join(folder,'extensions.js')
  const registration = readFileSync(index,'utf8')
  const marker='export const extensions = ['
  const entry = {id,title,genre:'Timing',crew:'Ghost',pitch:'Catch the signal in five taps.',max:500}
  validateCatalog([...catalog,{...entry,mount:()=>{}}])
  if(existsSync(path)||registration.includes("'./"+module+"'")||registration.split(marker).length!==2) {
    throw Error('That game already exists or extensions.js needs review.')
  }
  // The ID is restricted to ASCII slugs. All labels use textContent.
  const code = `// Change this game and its manifest, then restart npm run dev.
export const game = {
  ...${JSON.stringify(entry,null,2).replaceAll('\n','\n  ')},
  mount({root, finish, exit}) {
    const title = document.createElement('h2')
    title.textContent = game.title
    const info = document.createElement('p')
    const pad = document.createElement('button')
    const back = document.createElement('button')
    back.textContent = 'All games'
    back.className = 'outline'
    back.onclick = exit
    pad.className = 'primary'
    const actions = document.createElement('div')
    actions.className = 'actions'
    actions.append(pad,back)
    root.append(title,info,actions)

    let index, points, target
    function next() {
      target = Math.floor(Math.random()*5)
      info.textContent = 'Tap when the signal is ' + (target+1) + ' · ' + points + ' pts · ' + (5-index) + ' left'
    }
    let signal=0
    const tick=()=>{pad.textContent = String(signal+1)}
    function reset() {
      index=points=0
      next()
      tick()
    }
    reset()
    const timer=setInterval(()=>{
      if(index===5 || document.hidden) return
      signal = (signal+1)%5
      tick()
    },520)
    pad.onclick=()=>{
      if(index===5) return reset()
      if(signal===target) points+=100
      if(++index<5) return next()
      const {best,saved}=finish(points)
      info.textContent = points+' / 500 · Best '+best+(saved?'':' · This tab only')
      pad.textContent='Play again'
    }
    pad.focus()
    return ()=>clearInterval(timer)
  }
}
`
  const variable='entry'+id.replaceAll('-','_')
  const updated = "import { game as "+variable+" } from './"+module+"'\n" +
    registration.replace(marker,marker+'\n  '+variable+',')
  writeFileSync(path,code,{flag:'wx'})
  try { writeFileSync(index,updated) } catch (error) { unlinkSync(path); throw error }
  return module
}
if (process.argv[1]===fileURLToPath(import.meta.url)) {
  try {
    if(process.argv.length!==3) throw Error('Usage: npm run new-game -- orbit-tap')
    const file=createGame(process.argv[2])
    console.log('Created src/'+file+'. Restart npm run dev and open http://localhost:4173/#'+process.argv[2])
  } catch (error) { console.error(error.message); process.exitCode=1 }
}

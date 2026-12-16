// User-entered ideas never leave the page. The clipboard is written on click.
const idea=document.getElementById('agent-idea')
const copy=document.getElementById('agent-copy')
const feedback=document.getElementById('agent-status')
const manual=document.getElementById('agent-prompt')
const base='https://gewenbo01-debug.github.io/psy-first-signal-staging/jam/'
if(idea && copy && feedback && manual){
  idea.addEventListener('input',()=>{
    manual.hidden=true
    feedback.textContent=''
  })
  copy.addEventListener('click',async()=>{
    const request=idea.value.trim()||'Build the default Moon Mirror game described in the brief.'
    const prompt=[
      'Build a playable Psy Arcade game. Read '+base+'AGENTS.md and use '+base+'agent-starter.zip in a fresh directory.',
      'Game brief: '+request,
      'Implement the game and its tests. Run it with Node.js 22 and npm. Play it on desktop and a phone-sized touch viewport. Verify restart, exit, scoring and saved progress.',
      'Deliver the playable local URL, source ZIP, test results and screenshots. Keep existing work intact. Stay local. Do not publish, connect a wallet or sign transactions.'
    ].join('\n')
    manual.value=prompt
    try{
      await navigator.clipboard.writeText(prompt)
      feedback.textContent='Copied. Paste into a coding agent with terminal and browser access.'
      manual.hidden=true
    } catch {
      manual.hidden=false
      manual.select()
      feedback.textContent='Copy the selected prompt into your coding agent.'
    }
  })
}

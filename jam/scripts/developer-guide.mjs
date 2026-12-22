import {marked,Renderer} from 'marked'

// The developer website and the file given to an agent share a single source.
export function developerGuide(markdown,version){
  const sections=[],renderer=new Renderer()
  renderer.heading=function({depth,text,tokens}){
    const id=text.toLowerCase().replace(/[^a-z0-9 ]/g,'').trim().replace(/ +/g,'-')
    if(depth===2)sections.push({id,text})
    return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>`
  }
  const body=marked.parse(markdown,{renderer,gfm:true})
  const first=body.indexOf('<h2 ')
  if(first<0||sections[0]?.id!=='start-with-one-prompt')throw Error('Missing developer introduction')
  const index=sections.map(({id,text},i)=>`<a href="#${id}"><span>${String(i+1).padStart(2,'0')}</span>${text}</a>`).join('')
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta name="description" content="Turn your idea into a Psy Arcade game. Test it on any device, compile a contract, deploy to Psy Staging and verify your first settlement.">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'">
<title>Game developer guide · Psy Arcade</title>
<link rel="icon" href="assets/psychonaut.png">
<link rel="stylesheet" href="creator.css?v=${version}">
<script defer src="src/agent-prompt.js?v=${version}"></script>
</head>
<body id="top">
<header class="mast"><div class="bound">
  <a href="./#games" class="brand"><img src="assets/psy-wordmark.svg" alt="Psy">Arcade</a>
  <nav aria-label="Resources"><a href="handbook.html" class="wide">Player handbook</a><a href="preview.html">Playtest</a><a href="launch.html" class="navAction">Launcher ↗</a></nav>
</div></header>
<main class="bound docs" id="build-with-an-agent">
  <aside><nav aria-label="On this page"><strong>Developer guide</strong>${index}</nav>
  <div class="kits"><a href="sky-relay.zip" download>Download SDK ↓</a><a href="preview.html#sample">Try Lantern Reef ↗</a></div></aside>
  <article>
    <details class="toc"><summary>Developer guide</summary><nav aria-label="Sections">${index}</nav></details>
    <div class="eyebrow"><span class="orb"></span> Psy Staging</div>
    ${body.slice(0,first)}
    <section class="brief" aria-label="Generate agent instructions">
      <label for="agent-idea">Describe your game</label>
      <textarea id="agent-idea" rows="2" maxlength="1000" placeholder="Run a lighthouse. Charge the lamp or guide ships home."></textarea>
      <label for="agent-mode" class="scope">What should the agent deliver?</label>
      <select id="agent-mode" aria-describedby="agent-info">
        <option value="release" selected>Playtest + score release</option>
        <option value="sd">Native SD Key + NFT</option>
        <option value="pair">Two wins + NFT (legacy)</option>
        <option value="preview">Playable link only</option>
        <option value="local">Private local build</option>
      </select>
      <p id="agent-info">Approve deployment and the first score in Psy Wallet. Test PSY fees apply.</p>
      <div class="actions"><button id="agent-copy" class="primary">Copy agent prompt</button><a href="BUILD.md" download>Download BUILD.md ↓</a></div>
      <p id="agent-status" role="status"></p>
      <textarea id="agent-prompt" aria-label="Agent task" readonly hidden rows="7"></textarea>
    </section>
    <div class="shortcut">Have a game already? <a href="preview.html">Open your files →</a></div>
    ${body.slice(first)}
  </article>
</main>
<footer class="bound foot"><a href="./#games" class="brand"><img src="assets/psy-wordmark.svg" alt="Psy">Arcade</a><a href="#top">Back to top ↑</a></footer>
</body></html>`
}

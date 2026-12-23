import {developerGuide} from './developer-guide.mjs';
import { createHash } from 'node:crypto';
import { build } from 'esbuild';
import { marked, Renderer } from 'marked';
import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync } from 'node:zlib';

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
export const dist = join(root, 'dist');

// Never archive the working directory. In particular, wallet files, dependency
// trees, ad hoc receipts and previous builds must stay outside the download.
function sources() {
  const names = [
    'aster.html','aster.css','moon-sd/deployment.json',
    ...['generate.mjs','compiler.js','template.js','README.md','main.psy','test_contract.py','plan.json','collection.json','deploy.html','deployment.json',
      'build/abi.json','build/contract_code.bin','build/circuit_defs.json','build/compilation_artifact.json'].map(name=>'aster-sd/'+name),
    'index.html', 'style.css', 'passport.css', 'flight.css', 'season.css', 'weekly.css', 'share-card.css', 'rank-rewards.css', 'circuit.css', 'assets/qr.LICENSE.txt', 'launch.html', 'launch.css', 'creator.css', 'preview.html', 'playtest.html', 'playtest.css', 'GAME_JAM.md', 'MOON_MIRROR.md', 'AGENTS.md', 'BUILD.md', 'package.json', 'package-lock.json',
    'assets/psy-wordmark.svg', 'assets/psychonaut.png', 'assets/66.png', 'assets/ghost.png', 'assets/sky-flight.jpg', 'assets/rush-flight.jpg', 'src/poseidon.LICENSE.txt',
    ...['tango-tow','duskseed','starweave','lantern-reef','asters-return','moon-mirror'].flatMap(id=>['game.json','scene.html'].map(name=>'examples/'+id+'/'+name)),
    'flight-contract/main.psy.rs', 'flight-contract/test_contract.py', 'flight-contract/collection.json', 'flight-contract/deployment.json',
    ...['abi.json','contract_code.bin','circuit_defs.json','compilation_artifact.json'].map(name => 'flight-contract/build/' + name),
    'pilot-companion/main.psy', 'pilot-companion/test_contract.py', 'pilot-companion/verify_native.rs',
    'pilot-companion/build_vm.sh', 'pilot-companion/deployment.json',
    ...['abi.json','contract_code.bin','circuit_defs.json','compilation_artifact.json'].map(name => 'pilot-companion/build/' + name),
    'moon-browser/main.psy', 'moon-browser/README.md', 'moon-browser/collection.json',
    'moon-browser/deploy.html', 'moon-browser/test_contract.py',
    ...['abi.json','contract_code.bin','circuit_defs.json','compilation_artifact.json'].map(name => 'moon-browser/build/' + name),
    'moon-pass/main.psy', 'moon-pass/README.md', 'moon-pass/LEGACY.md', 'moon-pass/collection.json', 'moon-pass/deployment.json',
    'moon-pass/staging.json', 'scripts/moon_policy.py', 'scripts/moon_session.py', 'scripts/moon_grant.py',
    'scripts/moon_play.py', 'scripts/game_assets.py', 'tests/game_assets.py',
    ...['contract','play','grant','session'].map(name => 'moon-pass/test_' + name + '.py'),
    ...['abi.json','contract_code.bin','circuit_defs.json','compilation_artifact.json'].map(name => 'moon-pass/build/' + name),
    'moon-contract/main.psy.rs',
    ...['abi.json','contract_code.bin','circuit_defs.json','compilation_artifact.json'].map(name => 'moon-contract/build/' + name),
    'duo-contract/main.psy.rs', 'duo-contract/test_contract.py', 'duo-contract/vectors.json',
    'scripts/psy_output.py', 'scripts/check_toolchain.py',
    ...['abi.json','contract_code.bin','circuit_defs.json','compilation_artifact.json'].map(name => 'duo-contract/build/' + name),
    'tests/rush-browser.py', 'tests/duo-browser.py', 'tests/duo-provider.py', 'contract/main.psy.rs', 'tests/contract.py', 'tests/browser.py', 'scripts/simulate.py', 'tools/deploy.html',
    ...['abi.json', 'circuit_defs.json', 'compilation_artifact.json', 'contract_code.bin']
      .map(name => 'contract/build/' + name),
  ];
  for (const name of ['tests/aster-browser.py','tests/pair-compiler.py','moon-browser/test_browser.py','moon-browser/deployment.json','moon-pass/test_browser.py','tests/preview.py','tests/social.py','tests/season.py','tests/browser_compiler.py','tests/browser-launch.py','scripts/arcade.py','scripts/arcade_metadata.py','tests/arcade_metadata.py','tests/arcade_circuit.py','tests/launch.py','scripts/rules_contract.py','scripts/stage_game.py','scripts/play_game.py','scripts/publish_game.py',
    'tests/arcade.py','tests/rules_contract.py','tests/stage_game.py','tests/publish_game.py','moon-contract/test_contract.py', 'scripts/moon-staging.py', 'tests/moon-cli.py', 'receipts/moon-proof.json', 'contract/verify_vm.rs', 'tools/settle-policy.json', 'receipts/replay.json', 'receipts/proof.json', 'receipts/duo.json', 'receipts/duo-proof.json', 'receipts/solo-staging.json', 'receipts/solo-proof.json']) {
    if (existsSync(join(root, name))) names.push(name);
  }
  for (const [dir, suffix] of [['src', '.js'], ['tests', '.test.js'], ['scripts', '.mjs']]) {
    for (const file of readdirSync(join(root, dir), { withFileTypes:true })) {
      if (!file.isFile() || !/^[a-z\d][a-z\d_.-]*$/i.test(file.name) || !file.name.endsWith(suffix)) continue;
      if (/(^|[_.-])(secrets?|keystore|credentials?|private[-_]?key|mnemonic|seed)([_.-]|$)/i.test(file.name)) continue;
      names.push(dir + '/' + file.name);
    }
  }
  return new Map(names.sort().map(name => {
    const file = join(root, name);
    if (file !== realpathSync(file)) throw Error('Refusing to package a symlink at ' + name);
    return [name, readFileSync(file)];
  }));
}

// A deterministic, single-disk ZIP with UTF-8 filenames and raw DEFLATE.
// Keeping this small subset here lets the Node 20 build run without a system zip executable.
function zip(files) {
  const entries = [], directory = [];
  let offset = 0;
  for (const [name, bytes] of files) {
    const path = Buffer.from(name);
    const data = deflateRawSync(bytes, { level:9 });
    let crc = -1;
    for (const byte of bytes) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    // Header fields shared by a file entry and its central directory record.
    const fields = Buffer.alloc(26);
    fields.writeUInt16LE(20, 0);
    fields.writeUInt16LE(0x800, 2);
    fields.writeUInt16LE(8, 4);
    fields.writeUInt16LE(33, 8); // 1980-01-01, the earliest valid DOS date
    fields.writeUInt32LE((~crc) >>> 0, 10);
    fields.writeUInt32LE(data.length, 14);
    fields.writeUInt32LE(bytes.length, 18);
    fields.writeUInt16LE(path.length, 22);
    entries.push(Buffer.from('PK\x03\x04'), fields, path, data);
    const header = Buffer.alloc(46);
    header.writeUInt32LE(0x02014b50);
    header.writeUInt16LE(20, 4);
    fields.copy(header, 6);
    header.writeUInt32LE(offset, 42);
    directory.push(header, path);
    offset += 30 + path.length + data.length;
  }
  const records = Buffer.concat(directory);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50);
  end.writeUInt16LE(files.size, 8);
  end.writeUInt16LE(files.size, 10);
  end.writeUInt32LE(records.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...entries, records, end]);
}

function handbook(markdown) {
  const renderer = new Renderer();
  const sections = [], ids = new Set(['top']);
  renderer.heading = function ({ depth, tokens, text }) {
    const label = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*]/g, '');
    const base = label.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s+/g, '-') || 'section';
    let id = base;
    for (let n = 1; ids.has(id); n++) id = base + '-' + n;
    ids.add(id);
    if (depth === 2) {
      const title = label.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
      sections.push(`<a href="#${id}">${title}</a>`);
    }
    return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
  };
  const article = marked.parse(markdown, { renderer, gfm:true }).replace(
    '<h2 id="moon-mirror-on-staging">Moon Mirror on Staging</h2>',
    heading => heading + '<div class="audit"><button class="zip" id="verify-moon">Verify Moon Mirror on Staging</button><p id="moon-check" role="status">Read the deployed code and both checkpoints. No wallet needed.</p></div>'
  ).replace(
    '<h2 id="verify-a-practice-replay-and-live-code">Verify a practice replay and live code</h2>',
    heading => heading + '<div class="audit"><button class="zip" id="verify-sample">Verify replay and live code</button><p id="verification" role="status">Read-only. No wallet required.</p></div>'
  ).replace(
    '<h2 id="verify-the-co-signed-flight">Verify the co-signed flight</h2>',
    heading => heading + '<div class="audit"><button class="zip" id="verify-duo">Verify both pilots on Staging</button><p id="duo-check" role="status">Read-only. No wallet required.</p></div>'
  );
  const links = sections.join('\n');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; connect-src 'self' https://coordinator-stg.psy-protocol.xyz https://realm0-stg.psy-protocol.xyz https://realm1-stg.psy-protocol.xyz; img-src 'self'; style-src 'unsafe-inline'; font-src 'self'; base-uri 'none'; form-action 'none'">
<title>Player handbook · Psy Arcade</title>
<script defer src="verify-sample.js"></script>

<link rel="icon" href="assets/psychonaut.png">
<style>
@font-face{font-family:Archivo;src:url(assets/archivo.woff2);font-style:italic;font-weight:100 900;font-display:swap}
@font-face{font-family:Space;src:url(assets/space.woff2);font-weight:300 700;font-display:swap}
@font-face{font-family:Plex;src:url(assets/mono.woff2);font-weight:500;font-display:swap}
*{box-sizing:border-box}
:root{color:#0e2c62;background:#f6faff;font:17px/1.65 Space,Arial,sans-serif;--line:#ccdaef;--blue:#174dbd;--mono:Plex,monospace}
body{max-width:1230px;padding:0 clamp(18px,4vw,56px);margin:auto}
header,header nav,footer{display:flex;align-items:center;justify-content:space-between;gap:18px}
header,footer{padding:22px 0}
header{border-bottom:1px solid var(--line)}
header img{display:block;width:70px}
header a,footer a{font-size:16px;font-weight:700}
footer{border-top:1px solid var(--line);flex-wrap:wrap}
a{color:var(--blue);text-underline-offset:3px}
a:hover{text-decoration-thickness:2px}
:focus-visible{outline:3px solid #256af4;outline-offset:4px}
.zip{background:var(--blue);color:white;text-decoration:none;padding:10px 18px;border-radius:10px}
.zip:hover{background:#0e2c62}
.audit{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;margin:24px 0}
.audit button{font:600 16px Space,sans-serif;cursor:pointer;border:0}
.audit p{margin:0;flex:1 1 220px;font-size:14px}
.audit button:disabled{opacity:.75;cursor:progress}
main{display:grid;grid-template-columns:minmax(180px,23%) minmax(0,1fr);gap:clamp(28px,6vw,92px);padding:48px 0 70px}
aside{align-self:start;position:sticky;top:28px;max-height:calc(100vh - 56px);overflow:auto;padding-right:14px}
aside a,details a{display:block;padding:7px 2px;color:#345580;font-size:15px;line-height:1.35;text-decoration:none}
aside a:hover,details a:hover{text-decoration:underline;color:var(--blue)}
details{display:none}
.tag,aside strong,summary{font:500 13px/1.5 var(--mono);color:var(--blue);text-transform:uppercase;letter-spacing:.08em}
aside strong{display:block;margin-bottom:12px}
article img{width:100%;height:auto;border-radius:16px;display:block;margin:22px 0}
article,aside{min-width:0;overflow-wrap:anywhere}
h1,h2,h3,h4{line-height:1.15;text-wrap:balance;letter-spacing:-.035em;scroll-margin-top:24px}
h1{font:italic 900 clamp(44px,5.2vw,76px)/1.02 Archivo,sans-serif;letter-spacing:-.05em;word-spacing:.08em;margin:14px 0 24px;font-variation-settings:"wdth" 94}
h2{font-size:clamp(27px,3vw,36px);margin:48px 0 20px;border-top:1px solid var(--line);padding-top:28px}
h3{margin:32px 0 12px;font-size:23px}
p,ul,ol,blockquote{margin:14px 0}
li+li{margin-top:8px}
ul,ol{padding-left:1.4em}
li::marker{color:var(--blue);font-weight:bold}
code,pre{font:500 .87em/1.65 var(--mono)}
code{color:#103c94;background:#e5efff;border-radius:4px;padding:1px 4px}
pre{max-width:100%;overflow:auto;padding:18px 20px;border-radius:12px;color:#eaf4ff;background:#0e2c62;tab-size:2}
pre code{color:inherit;background:none;font-size:inherit;padding:0}
blockquote{border-left:4px solid var(--blue);padding:4px 18px;background:#eaf2ff}
table{display:block;overflow:auto;border-collapse:collapse;margin:20px 0;font-size:16px}
th,td{border-bottom:1px solid var(--line);padding:10px 14px;text-align:left;vertical-align:top;min-width:115px}
th{background:#e5efff}
hr{border:0;border-top:1px solid var(--line);margin:28px 0}
article img{max-width:100%;height:auto}
@media(max-width:800px){
  main{display:block;padding:24px 0 40px}
  aside{display:none}
  details{display:block;margin-bottom:24px;padding:12px 0;border-bottom:1px solid var(--line)}
  summary{cursor:pointer}
  header{gap:8px;padding:16px 0}
  header img{width:50px}
  header nav{gap:12px}
  header a,footer a{font-size:14px}
  .zip{padding:10px 12px}
  pre{padding:14px;font-size:13px}
}
@media(max-width:380px){header nav{gap:8px}.zip{padding:9px}header img{width:44px}}
@media print{header,footer,aside,details{display:none}main{display:block}pre{white-space:pre-wrap;color:#0e2c62}}
</style>
</head>
<body id="top">
<header>
  <a href="index.html"><img src="assets/psy-wordmark.svg" alt="Psy"></a>
  <nav aria-label="Game"><a href="./#games">Games</a><a class="zip" href="guide.html">Developer guide</a></nav>
</header>
<main>
  <aside><strong>On this page</strong><nav aria-label="Sections">${links}</nav></aside>
  <article>
    ${links ? '<details><summary>On this page</summary><nav aria-label="Sections">' + links + '</nav></details>' : ''}
    <div class="tag">Psy Arcade / Player handbook</div>
    ${article}
  </article>
</main>
<footer><a href="#top">Back to top</a><a href="GAME_JAM.md" download>Download Markdown</a></footer>
</body>
</html>\n`;
}

const project = sources();
const site = new Map();
for (const [name, contents] of project) {
  // Scene examples belong only in the download. Never serve a raw scene on the host origin.
  if (!name.startsWith('package') && !name.startsWith('examples/')) site.set(name, contents);
}
// Keep the SDK preview and public Arcade on one render-blocking stylesheet.
site.set('style.css', Buffer.concat(['style.css','circuit.css','passport.css','flight.css','season.css','rank-rewards.css','weekly.css','share-card.css'].map(file=>project.get(file))));
// Listings have their own publishing lifecycle and never go in the source archives.
const registryFile=join(root,'games/index.json');
if (existsSync(registryFile)) {
  const rows=readFileSync(registryFile);
  for (const {id} of JSON.parse(rows)) {
    if (!/^[a-z][a-z0-9-]{2,29}$/.test(id) || id==='index') throw Error('Invalid game id');
    const name='games/'+id+'.json',file=join(root,name);
    if (realpathSync(file)!==file) throw Error('Invalid game path');
    site.set(name,readFileSync(file));
  }
  site.set('games/index.json', rows);
} else site.set('games/index.json',Buffer.from('[]\n'));
const fonts = [
  ['archivo', '@fontsource-variable/archivo', 'archivo-latin-standard-italic'],
  ['space', '@fontsource-variable/space-grotesk', 'space-grotesk-latin-wght-normal'],
  ['mono', '@fontsource/ibm-plex-mono', 'ibm-plex-mono-latin-500-normal'],
];
for (const [alias, pkg, file] of fonts) {
  const dir = join(root, 'node_modules', pkg);
  site.set('assets/' + alias + '.woff2', readFileSync(join(dir, 'files', file + '.woff2')));
  site.set('assets/' + alias + '.LICENSE.txt', readFileSync(join(dir, 'LICENSE')));
}
for (const pkg of ['three', '@noble/curves', '@noble/hashes']) {
  const name = pkg.split('/').at(-1);
  site.set('assets/' + name + '.LICENSE.txt', readFileSync(join(root, 'node_modules', pkg, 'LICENSE')));
}
const bundle = await build({
  absWorkingDir:root, entryPoints:['src/main.js'], loader:{'.svg':'text'}, bundle:true, write:false, format:'iife',
  platform:'browser', target:'es2022', minify:true, legalComments:'eof',
});
site.set('sky-relay.js', bundle.outputFiles[0].contents);
// Keep the HTML and cached wallet flow on the same release.
const cacheTag=createHash('sha256').update(site.get('sky-relay.js')).update(site.get('style.css')).digest('hex').slice(0,12);
site.set('index.html',Buffer.from(project.get('index.html').toString().replace(/(sky-relay\.js|style\.css)"/g,'$1?v='+cacheTag+'"')));
const audit = await build({
  absWorkingDir:root, entryPoints:['src/verify-sample.js'], bundle:true, write:false, format:'iife',
  platform:'browser', target:'es2022', minify:true, legalComments:'eof',
});
site.set('verify-sample.js', audit.outputFiles[0].contents);
const launch = await build({
  absWorkingDir:root, entryPoints:['src/launch.js'], bundle:true, write:false, format:'iife',
  platform:'browser', target:'es2022', minify:true, legalComments:'eof',
});
site.set('launch.js', launch.outputFiles[0].contents);
const aster=await build({
  absWorkingDir:root,entryPoints:['src/aster-ui.js'],loader:{'.html':'text'},bundle:true,write:false,format:'iife',
  target:'es2022',legalComments:'none',
});
site.set('aster.js',aster.outputFiles[0].contents);
const asterVersion=createHash('sha256').update(site.get('aster.js')).update(site.get('aster.css')).digest('hex').slice(0,12);
site.set('aster.html',Buffer.from(project.get('aster.html').toString().replace(/(aster\.js|aster\.css)"/g,'$1?v='+asterVersion+'"')));
const preview=await build({
  absWorkingDir:root, entryPoints:['src/preview.js'], loader:{'.html':'text'}, bundle:true,
  write:false, format:'iife', platform:'browser', target:'es2022', minify:true, legalComments:'eof'
});
site.set('preview.js',preview.outputFiles[0].contents);
const revision=createHash('sha256');
for(const asset of ['src/agent-prompt.js','preview.js','creator.css','launch.js','launch.css'])revision.update(site.get(asset));
const version=revision.digest('hex').slice(0,12);
for(const name of ['launch.html','preview.html']){
  const page=project.get(name).toString().replace(/(launch\.js|launch\.css|preview\.js|creator\.css)"/g,'$1?v='+version+'"');
  site.set(name,Buffer.from(page));
}
site.set('guide.html',developerGuide(project.get('BUILD.md').toString(),version));
site.set('handbook.html',handbook(project.get('GAME_JAM.md').toString()));
site.set('sky-relay.zip', zip(project));
// Distribute the same SDK without the worked solution for an independent agent build.
const kit = new Map(project);
const registry = kit.get('src/extensions.js').toString();
const solution = "import { game as entrymoon_mirror } from './game-moon-mirror.js'\n";
if (registry.includes(solution) && registry.includes('  entrymoon_mirror,\n')) {
  kit.set('src/extensions.js', Buffer.from(registry.replace(solution, '').replace('  entrymoon_mirror,\n', '')));
  kit.delete('src/game-moon-mirror.js');
  kit.set('src/season.js',Buffer.from(kit.get('src/season.js').toString().replace('const hasMoonMirror=true','const hasMoonMirror=false')));
  kit.delete('tests/moon-mirror.test.js');
  kit.delete('moon-pass/test_browser.py');
  kit.delete('moon-contract/test_contract.py');
}
site.set('agent-starter.zip', zip(kit));
rmSync(dist, { recursive:true, force:true });
for (const [name, data] of site) {
  const out = join(dist, name);
  mkdirSync(dirname(out), { recursive:true });
  writeFileSync(out, data);
}
export const publicFiles = new Set(site.keys());
console.log(`Built Sky Relay in dist/ with ${project.size} source files in sky-relay.zip`);

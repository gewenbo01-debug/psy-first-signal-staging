import test from 'node:test';
import assert from 'node:assert/strict';
import { nextCreatorStep, sceneDocument } from '../src/creator-player.js';
import { makeChallenge, tierLinks, verifyChallenge } from '../src/challenge.js';
import { savedGames } from '../src/fast-games.js';

test('Starweave progresses through verified 8, 10 and 11 point replays even below the solo goal', async () => {
  const release = JSON.parse(savedGames[1584]);
  for (const [rival, points, href] of [[8,10,tierLinks[10]], [10,11,tierLinks[11]], [11,13,'#match']]) {
    const invite = await verifyChallenge(tierLinks[rival], release);
    assert.equal(invite.points, rival);
    assert.equal(invite.maximum, 13);
    assert.equal(nextCreatorStep(invite, points).href, href);
    assert.equal(nextCreatorStep(invite, rival).href, '#match');
    assert.equal(nextCreatorStep(invite, 0).href, '#match');
  }
});

test('Friend challenges with ladder scores remain independent, perfect ties lead to a tiebreaker', async () => {
  const release = JSON.parse(savedGames[1584]);
  const duel = async choices => verifyChallenge(await makeChallenge('community-1584', release, choices), release);
  const friend = await duel([1,2,1,1,2,1]);
  assert.equal(friend.points, 10);
  assert.equal(nextCreatorStep(friend, 11).href, '#match');
  const perfect = await duel(release.game.solution);
  assert.equal(nextCreatorStep(perfect, 11).href, '#match');
  assert.deepEqual(nextCreatorStep(perfect, 13), {label:'Play tiebreaker', href:'#tiebreaker'});
  assert.equal(nextCreatorStep(null, 13).href, '#match');
});

const required = {
  'default-src': "'none'",
  'script-src': "'unsafe-inline'",
  'style-src': "'unsafe-inline'",
  'img-src': 'data:',
  'font-src': 'data:',
  'connect-src': "'none'",
  'frame-src': "'none'",
  'form-action': "'none'",
  'object-src': "'none'",
  'base-uri': "'none'",
};

// Only inspect the generated prefix. A meta tag supplied by a creator must
// never satisfy a check for the player's own policy.
function checkPolicy(prefix) {
  const meta = prefix.match(/<meta\b[^>]*>/gi)?.find(tag =>
    /\shttp-equiv\s*=\s*["']?content-security-policy(?=["'\s/>])/i.test(tag));
  assert.ok(meta, 'Missing player CSP before the scene');
  assert.doesNotMatch(prefix.slice(0, prefix.indexOf(meta)), /<\/head\b|<body\b/i);
  const content = meta.match(/\scontent\s*=\s*(["'])(.*?)\1/is)?.[2];
  assert.ok(content, 'Missing CSP content');
  const directives = new Map();
  for (const part of content.replace(/&(?:apos|#39|#x27);/gi, "'").split(';')) {
    const [name, ...values] = part.trim().toLowerCase().split(/\s+/);
    if (!name) continue;
    assert.ok(!directives.has(name), 'Duplicate CSP directive ' + name);
    directives.set(name, values);
  }
  for (const [name, value] of Object.entries(required)) {
    assert.deepEqual(directives.get(name), [value], name);
  }
}

test('An empty scene still gets the player policy', () => {
  checkPolicy(sceneDocument(''));
});

test('The policy precedes an inline scene without changing its boundaries', () => {
  const html = ' \n<script>const title = "☾ $& $1"</script><p>Moon &amp; mirror</p>\r\n';
  const output = sceneDocument(html);
  const start = output.indexOf(html);
  assert.ok(start >= 0, 'Preserve the original markup and surrounding whitespace');
  assert.equal(output.lastIndexOf(html), start, 'Insert the scene once');
  checkPolicy(output.slice(0, start));
});

test('A complete creator document follows the player policy, including its own head', () => {
  const html = `<!doctype html><html lang="en"><head>
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'">
    <style>body { margin: 0 }</style>
    <script>const phase = 'ready'</script>
    </head><body><canvas></canvas></body></html>`;
  const output = sceneDocument(html);
  const start = output.indexOf(html);
  assert.ok(start >= 0, 'Preserve the complete creator document');
  checkPolicy(output.slice(0, start));
});

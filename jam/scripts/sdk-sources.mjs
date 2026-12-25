import {existsSync, readFileSync, readdirSync, realpathSync} from 'node:fs';
import {join} from 'node:path';

// Never archive the working directory. In particular, wallet files, dependency
// trees, ad hoc receipts and previous builds must stay outside the download.
export function collectSdkSources(root) {
  root=realpathSync(root);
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
    if (!existsSync(file)) throw Error('Missing SDK source: ' + name);
    if (file !== realpathSync(file)) throw Error('Refusing to package a symlink at ' + name);
    return [name, readFileSync(file)];
  }));
}

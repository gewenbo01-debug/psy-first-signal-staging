"""Browser test for wallet rejection, reload, recovery and duplicate prevention.

Start npm run dev and run python3 -B tests/duo-provider.py. Uses the public
Duo replay but replaces the provider and all RPCs with local fixtures.
"""
import json
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

root = Path(__file__).resolve().parents[1]
file = root / 'receipts' / 'duo.json'
flight = json.loads(file.read_text())
handoff = flight['handoff']
context = handoff['context']
cid, uid = context['cid'], context['uid']
captain = list(map(int, handoff['captain']['routeKey']))
wing = list(map(int, flight['wing']['routeKey']))
opening = [0, context['course'], *context['nonce'], *captain, *wing]
settlement = [1, flight['moves'], *map(int, flight['captainSeal']['routeSignature']),
              *map(int, flight['wingSeal']['routeSignature'])]
words = [0] * 20
calls = []


def route_request(route):
    req = route.request
    url = urlsplit(req.url)
    if url.hostname == 'localhost' and url.port == 4173:
        return route.continue_()
    if url.hostname not in {prefix + '-stg.psy-protocol.xyz' for prefix in ['realm0', 'realm1', 'coordinator']}:
        return route.abort()
    headers = {'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type'}
    if req.method == 'OPTIONS':
        return route.fulfill(status=204, headers=headers)
    data = req.post_data_json
    method = data['method']
    if method == 'psy_get_latest_checkpoint_id':
        result = 2000 + words[3]
    elif method == 'psy_check_user_id_in_realm':
        result = url.hostname.startswith('realm0')
    else:
        assert method == 'psy_get_user_contract_state_tree_leaf_hash'
        cp, pilot, contract, leaf = data['params']
        assert cp == 2000 + words[3] and pilot == uid and contract == cid and 0 <= leaf < 5
        result = ''.join(f'{v:016x}' for v in reversed(words[leaf*4:leaf*4+4]))
    route.fulfill(json={'jsonrpc': '2.0', 'result': result, 'id': 1}, headers=headers)


def sign(contract, method, inputs):
    assert int(contract) == cid
    calls.append(method)
    if method == 'open_duo':
        assert words[3] == 0 and list(map(int, inputs)) == opening
        if len(calls) == 1:
            return 'reject'
        words[:4] = [1, context['course'], 2180, 1]
        words[8:] = opening[2:]
    else:
        assert method == 'settle_duo' and words[3] == 1 and list(map(int, inputs)) == settlement
        words[3:8] = [2, flight['moves'], 8, 8, 1]
    return 'ca' * 32


with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome', args=['--enable-unsafe-swiftshader', '--disable-extensions'])
    page = browser.new_page(service_workers='block')
    page.set_default_timeout(9000)
    page.route('**/*', route_request)
    page.expose_function('fixture', sign)
    page.add_init_script("""
      window.psy = {
        requestAccounts: async () => ['mock'], accounts: async () => ['mock'],
        request: async ({method}) => {
          if (method === 'psy_getUserId') return 994800;
          if (method === 'psy_getNetworkConfig') return {
            coordinator_configs: [{rpc_url:['https://coordinator-stg.psy-protocol.xyz']}]
          };
          throw Error('Unexpected wallet method');
        },
        sendTransaction: async (address, call) => {
          const answer = await fixture(String(call.contract_id), call.method_name, call.inputs.map(String));
          if (answer === 'reject') throw Object.assign(Error('User rejected'), {code:4001});
          return answer;
        }
      };
    """)
    get = page.locator
    action = get('#duoSubmit')

    def load_replay():
        if page.url == 'about:blank':
            page.goto('http://localhost:4173/')
        get('#duo').click()
        expect(get('#duoTitle')).to_have_text('Fly together')
        get('#fileField').set_input_files(str(file))
        expect(action).to_have_text('Check Staging')
        action.click()

    load_replay()
    expect(action).to_have_text('Open round')
    assert calls == []
    action.click()
    expect(get('#duoNotice')).to_contain_text('Cancelled')
    expect(action).to_have_text('Check Staging')
    action.click()
    expect(action).to_have_text('Open round')
    assert calls == ['open_duo']
    action.click()
    expect(action).to_have_text('Settle flight')
    page.reload()
    load_replay()
    expect(action).to_have_text('Settle flight')
    assert calls == ['open_duo', 'open_duo']
    action.click()
    expect(get('#duoTitle')).to_have_text('Flight settled')
    page.reload()
    load_replay()
    expect(get('#duoTitle')).to_have_text('Flight settled')
    expect(action).to_be_hidden()
    assert calls == ['open_duo', 'open_duo', 'settle_duo']
    print('PASS · cancelled, read-only check, opened, reloaded, settled once, reloaded', flush=True)
    page.close()
    browser.close()

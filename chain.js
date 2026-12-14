'use strict';

const coordinator='https://coordinator-stg.psy-protocol.xyz';
const realm=n=>'https://realm'+n+'-stg.psy-protocol.xyz';

async function rpc(host,method,params){
 const res=await fetch(host,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'psy_'+method,params}),signal:AbortSignal.timeout(12000)});
 const j=await res.json();if(!res.ok||j.error||j.result==null)throw Error('Could not read the testnet. Try again.');return j.result;
}

const seatIssuer = 994800;
const supplyLeaf = 4194304;

// Psy packs four little-indexed field elements into a big-endian hex string.
async function readFields(host, checkpoint, uid, contract, leaf) {
  const packed = await rpc(host, 'get_user_contract_state_tree_leaf_hash', [checkpoint,uid,contract,leaf]);
  if (typeof packed !== 'string' || !/^[a-f0-9]{64}$/i.test(packed)) {
    throw Error('Invalid Staging response. Refresh your NFT status.');
  }
  return packed.match(/.{16}/g).reverse().map(hex => BigInt('0x'+hex));
}

async function issuedSeats(cp) {
  const [issued] = await readFields(realm(0), cp, seatIssuer, EVENT_CONTRACT, supplyLeaf);
  if (issued > BigInt(SEASON_CAPACITY)) throw Error('Could not verify the season capacity.');
  return Number(issued);
}

async function state(uid, event=eventEdition) {
  if (!Number.isSafeInteger(uid) || uid <= 0 || uid >= 16777216) throw Error('Invalid Season One wallet ID.');
  if (!event && !flightEnabled) return [false,false,{}];
  const [cp,hosts] = await Promise.all([
    rpc(coordinator,'get_latest_checkpoint_id',[]),
    Promise.all([0,1].map(n => rpc(realm(n),'check_user_id_in_realm',[uid])))
  ]);
  const n = hosts.indexOf(true);
  if (n < 0) throw Error('This wallet is outside the supported Staging realms.');
  const host = realm(n);
  if (!Number.isSafeInteger(cp) || cp <= 0) throw Error('Check Psy Staging again.');
  if (!event) {
    const [balance,teacher,mission,at] = await readFields(host,cp,uid,FLIGHT_CONTRACT,0);
    if (balance > 1n || teacher > 2n || mission > 1n || at > BigInt(cp)) {
      throw Error('Unexpected NFT record. Check Psy Staging again.');
    }
    const details={cp,mentor:Number(teacher),mission:Number(mission),at:Number(at)};
    if (balance===1n) {
      try {
        const token=await readFields(host,cp,uid,FLIGHT_CONTRACT,1);
        details.token=token.slice().reverse().map(x=>x.toString(16).padStart(16,'0')).join('');
      } catch { /* A failed detail read must not trigger a duplicate mint. */ }
    }
    return [true,balance===1n,details];
  }
  const [invites,head,issued,request] = await Promise.all([
    readFields(realm(0),cp,seatIssuer,EVENT_CONTRACT,Math.floor(uid/4)),
    readFields(host,cp,uid,EVENT_CONTRACT,supplyLeaf),
    issuedSeats(cp),
    readFields(host,cp,uid,APPLICATION_ID,0)
  ]);
  const seat = invites[uid%4] === 1n;
  const held = head[1] === 1n;
  if (request[0] > 1n || request[1] > 2n || invites[uid%4] > 1n || head[1] > 1n) {
    throw Error('Unexpected on-chain record. Check your Staging wallet.');
  }
  const details = {cp, issued, window:request[0] === 1n ? Number(request[1]) : null};
  if (held) {
    // Ownership is in the balance slot. An unavailable token detail must never
    // cause a second claim prompt for an existing owner.
    try {
      const tail = await readFields(host,cp,uid,EVENT_CONTRACT,supplyLeaf+1);
      details.token = [...head.slice(2),...tail.slice(0,2)].map(word => word.toString(16).padStart(16,'0')).join('');
    } catch { /* Refresh NFT status can retry the token lookup. */ }
  }
  return [seat,held,details];
}

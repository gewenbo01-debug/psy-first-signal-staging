// Only repeat transport failures on pinned public reads. Reuse the original
// deadline. Never retry a JSON-RPC error, an invalid payload or any write.
const hosts=new Set(['coordinator','realm0','realm1'].map(n=>'https://'+n+'-stg.psy-protocol.xyz'))
const methods=new Set(['psy_get_latest_checkpoint_id','psy_check_user_id_in_realm',
  'psy_get_public_key_for_user_id','psy_get_checkpoint_global_state_roots','psy_get_user_registration_tree_merkle_proof',
  'psy_get_user_leaf_data','psy_get_checkpoint_leaf_data','psy_get_user_contract_state_tree_leaf_hash','psy_get_contract_code_definition'])
const services='https://services-stg.psy-protocol.xyz'
function allowed(url,options){
  if(options.method==='POST'&&hosts.has(url)&&typeof options.body==='string'){
    const body=JSON.parse(options.body)
    return body?.jsonrpc==='2.0'&&methods.has(body.method)&&Array.isArray(body.params)
  }
  if((options.method??'GET')!=='GET'||options.body!=null)return false
  const path=new URL(url)
  return path.origin===services&&!path.username&&!path.password&&
    ['/api/v1/events','/api/v1/transactions'].includes(path.pathname)
}

export async function stagingRead(url,options){
  if(!allowed(url,options)||!options.signal)throw Error('Unsupported Staging read.')
  const init={...options,credentials:'omit',cache:'no-store',redirect:'error'}
  for(let attempt=0;;attempt++){
    init.signal.throwIfAborted()
    try {
      const res=await fetch(url,init)
      if(attempt>=2||![502,503,504].includes(res.status))return res
      await res.body?.cancel()
    } catch(error) {
      if(attempt>=2||init.signal.aborted||!(error instanceof TypeError))throw error
    }
    await new Promise(resolve=>setTimeout(resolve,180*(attempt+1)))
  }
}

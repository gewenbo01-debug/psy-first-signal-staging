// In-memory native Pilot adapter. No networking, signing material or live configuration.
use psy_client_common::data::qhashout::GoldilocksHashOut;
use plonky2::field::types::PrimeField64;
use psy_vm::dpn::{
    eval::executor::{ExecutionContext, InMemoryStateBackend, VmExecutor},
    vm::def::DPNFunctionCircuitDefinition,
};
use std::{env, fs::File, io};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let circuits: Vec<DPNFunctionCircuitDefinition> =
        serde_json::from_reader(File::open(env::args().nth(1).ok_or("missing circuit path")?)?)?;
    let (name, user_id, contract_id, caller, checkpoint_id, key, slots, inputs):
        (String, u64, u64, u64, u64, GoldilocksHashOut, Vec<(u64, u64, u64, u64)>, Vec<u64>) =
            serde_json::from_reader(io::stdin())?;
    let circuit = circuits.iter().find(|c| c.name == name).ok_or("unknown method")?;
    assert_eq!(inputs.len(), circuit.circuit_inputs.len());
    let context = ExecutionContext {
        user_id,
        contract_id,
        caller_contract_id: caller,
        checkpoint_id,
        nonce: 0,
        start_session_user_balance: 0,
        user_public_key_hash: key.0.elements.map(|word| word.to_canonical_u64()),
        session_proof_tree_root: [0; 4],
        transaction_log: Vec::new(),
        transaction_stack_hash: [0; 4],
    };
    let mut state = InMemoryStateBackend::new();
    for (uid, cid, slot, value) in slots { state.set_slot(uid, cid, slot, value); }
    let result = VmExecutor::new(state).execute(circuit, &context, &inputs)?;
    serde_json::to_writer(io::stdout(), &result)?;
    Ok(())
}

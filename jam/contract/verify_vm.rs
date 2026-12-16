// Optional native test adapter for tests/contract.py. Executes the exact compiled
// method with an in-memory account. No RPC, proof generation or key material.
// Build with the same toolchain and release dependencies as the Staging prover.
// DEPS is its target/release/deps directory and each *_RLIB is the matching path.
//
// When the CU release rebuilds std, use its matching runtime libraries too.
// Bash or zsh with DEPS pointing at a single release build:
// runtime=()
// for name in core std alloc compiler_builtins panic_unwind; do
//   for file in "$DEPS"/lib"$name"-*.rlib; do runtime+=(--extern "$name=$file"); done
// done
// rustc +nightly-2025-09-20 --edition=2021 "${runtime[@]}" -L dependency="$DEPS" \
//   --extern psy_vm="$VM_RLIB" \
//   --extern psy_config="$CONFIG_RLIB" --extern serde_json="$JSON_RLIB" \
//   contract/verify_vm.rs -o ./sky-relay-vm
// SKY_RELAY_VM=./sky-relay-vm python3 -B tests/contract.py
use psy_config::network_constants::DEFAULT_CALLER_CONTRACT_ID_U64;
use psy_vm::dpn::{
    eval::executor::{ExecutionContext, InMemoryStateBackend, VmExecutor},
    vm::def::DPNFunctionCircuitDefinition,
};
use std::{env, fs::File, io};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let circuits: Vec<DPNFunctionCircuitDefinition> =
        serde_json::from_reader(File::open(env::args().nth(1).ok_or("missing circuit path")?)?)?;
    let (name, user_id, contract_id, caller, checkpoint_id, slots, inputs):
        (String, u64, u64, Option<u64>, u64, Vec<u64>, Vec<u64>) =
            serde_json::from_reader(io::stdin())?;
    let circuit = circuits.iter().find(|c| c.name == name).ok_or("unknown method")?;
    assert_eq!(inputs.len(), circuit.circuit_inputs.len());
    let context = ExecutionContext {
        user_id,
        contract_id,
        caller_contract_id: caller.unwrap_or(DEFAULT_CALLER_CONTRACT_ID_U64),
        checkpoint_id,
        nonce: 0,
        start_session_user_balance: 0,
        user_public_key_hash: [0; 4],
        session_proof_tree_root: [0; 4],
        transaction_log: Vec::new(),
        transaction_stack_hash: [0; 4],
    };
    let mut state = InMemoryStateBackend::new();
    for (slot, value) in slots.into_iter().enumerate() {
        state.set_slot(user_id, contract_id, slot as u64, value);
    }
    let result = VmExecutor::new(state).execute(circuit, &context, &inputs)?;
    serde_json::to_writer(io::stdout(), &result)?;
    Ok(())
}

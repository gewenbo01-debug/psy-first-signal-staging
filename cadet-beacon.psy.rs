#[contract]
pub struct CadetBeacon {
    pub sequence: Felt,
    pub last_signal: Felt,
}
#[contract_implementation]
impl CadetBeacon {
    #[contract_method]
    pub fn transmit(&mut self, ctx: &mut ChainContext, expected_sequence: Felt, signal: Felt) {
        require(ctx.user_id > 0, "registered pilot required");
        require(signal < 256, "signal must fit one byte");
        require(self.sequence == expected_sequence, "refresh radio sequence");
        self.sequence += 1;
        self.last_signal = signal;
        psystd::emit_event(1, ctx.user_id, self.sequence, signal);
    }
}

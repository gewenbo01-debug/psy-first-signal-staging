// Moon Mirror v1. Score a submitted sequence. The wallet attests to the
// choices. This contract cannot verify timing, human play or uniqueness.
#[contract]
pub struct MoonMirror {
    pub round: Felt,
    pub last_moves: Felt,
    pub last_catches: Felt,
    pub last_points: Felt,
    pub best_points: Felt,
    pub wins: Felt,
    pub last_checkpoint: Felt,
    pub last_win: Felt,
}

#[contract_implementation]
impl MoonMirror {
    #[contract_method]
    pub fn settle_moon(
        &mut self, ctx: &mut ChainContext, expected_round: Felt, moves: Felt,
    ) {
        require(ctx.calling_contract == 4294967296, "direct wallet call required");
        require(ctx.user_id > 0 && ctx.user_id < 16777216, "registered pilot required");
        require(self.round == expected_round, "stale round");
        require(expected_round < 4294967295, "round limit reached");
        require(self.wins <= expected_round, "invalid win count");
        require(ctx.checkpoint_id <= 4294967295, "checkpoint overflow");
        let fits = moves < 16777216;
        require(fits, "extra wave data");

        // Two bits per wave, earliest first. 0 timeout, 1 left, 2 right.
        // The twelve correct choices LRLL RLRR LLRR pack to 0xA5A659.
        let targets: Felt = 10856025;
        // Circuits evaluate even the rejected path. Keep shifts in u32 range.
        let path = moves * fits.to_felt();
        let catches: Felt = 0;
        let points: Felt = 0;
        let streak: Felt = 0;
        for i in 0..12 {
            let choice = path & 3;
            require(choice < 3, "invalid choice");
            let hit = (choice == (targets & 3)).to_felt();
            catches = catches + hit;
            points = points + hit * (100 + 10 * streak);
            // A miss resets the streak. Three prior catches earn the maximum bonus.
            streak = hit * (streak + (streak < 3).to_felt());
            path = path >> 2;
            targets = targets >> 2;
        }

        let win = (catches >= 9).to_felt();
        let round = expected_round + 1;
        self.round = round;
        self.last_moves = moves;
        self.last_catches = catches;
        self.last_points = points;
        if points > self.best_points {
            self.best_points = points;
        }
        self.wins += win;
        self.last_checkpoint = ctx.checkpoint_id;
        self.last_win = win;
        psystd::emit_event(1, ctx.user_id, round, moves, catches, points, self.best_points, win);
    }
}

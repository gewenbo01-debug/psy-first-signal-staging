// Sky Relay Duo. A wallet opens one round for two distinct one-time route keys.
#[contract]
pub struct SkyRelayDuo {
    pub round: Felt,
    pub course: Felt,
    pub deadline: Felt,
    pub status: Felt, // 0 = empty, 1 = open, 2 = settled
    pub last_moves: Felt,
    pub last_hits: Felt,
    pub best_hits: Felt,
    pub finished: Felt,
    pub nonce: [Felt; 4],
    pub captain: [Felt; 4],
    pub wing: [Felt; 4],
}

#[contract_implementation]
impl SkyRelayDuo {
    #[contract_method]
    pub fn open_duo(
        &mut self, ctx: &mut ChainContext, expected_round: Felt, course: Felt,
        nonce: [Felt; 4], captain: [Felt; 4], wing: [Felt; 4],
    ) {
        require(ctx.calling_contract == 4294967296, "direct wallet call required");
        require(ctx.user_id > 0 && ctx.user_id < 16777216, "registered pilot required");
        require(self.round == expected_round, "stale round");
        require(expected_round < 4294967295, "round limit reached");
        require(ctx.checkpoint_id <= 4294967115, "deadline overflow");
        require(course == 18065 || course == 25625 || course == 25185 || course == 33929,
            "unknown course");
        for i in 0..4 {
            require(nonce[i] <= 4294967295, "invalid nonce limb");
        }
        require(nonce[0] != 0 || nonce[1] != 0 || nonce[2] != 0 || nonce[3] != 0,
            "empty nonce");
        require(captain[0] != 0 || captain[1] != 0 || captain[2] != 0 || captain[3] != 0,
            "empty captain key");
        require(wing[0] != 0 || wing[1] != 0 || wing[2] != 0 || wing[3] != 0,
            "empty wing key");
        require(captain[0] != wing[0] || captain[1] != wing[1] ||
            captain[2] != wing[2] || captain[3] != wing[3], "duplicate route keys");

        // The players prepare their keys for this next round before the wallet opens it.
        let round = expected_round + 1;
        let deadline = ctx.checkpoint_id + 180;
        self.round = round;
        self.course = course;
        self.deadline = deadline;
        self.status = 1;
        self.nonce = nonce;
        self.captain = captain;
        self.wing = wing;
        psystd::emit_event(1, ctx.user_id, round, course, deadline);
    }

    #[contract_method]
    pub fn settle_duo(
        &mut self, ctx: &mut ChainContext, round: Felt, moves: Felt,
        sigA: [Felt; 24], sigB: [Felt; 24],
    ) {
        require(ctx.calling_contract == 4294967296, "direct wallet call required");
        require(self.status == 1, "no open session");
        require(self.round == round, "stale round");
        require(ctx.checkpoint_id <= self.deadline, "session expired");

        // Each gate consumes two bits, starting with the least significant lane.
        require(moves < 65536, "extra gate data");
        let path = moves;
        let targets = self.course;
        let hits: Felt = 0;
        for i in 0..8 {
            let lane = path & 3;
            require(lane < 3, "invalid lane");
            hits = hits + (lane == (targets & 3)).to_felt();
            path = path >> 2;
            targets = targets >> 2;
        }

        // Both pilots sign the same four base-16 digits and two checksum digits.
        // Every hash step binds the chain position, role and active round context.
        let domain = psystd::poseidon_two_to_one([ctx.contract_id, ctx.user_id, round, self.course], self.nonce);
        let sum = (moves & 15) + ((moves >> 4) & 15) + ((moves >> 8) & 15) + ((moves >> 12) & 15);
        let value = moves + (60 - sum) * 65536;
        let accA: Hash = [0,0,0,0];
        let accB: Hash = [0,0,0,0];
        for i in 0..6 {
            let digit = value & 15;
            value = value >> 4;
            let a: Hash = [sigA[i*4], sigA[i*4+1], sigA[i*4+2], sigA[i*4+3]];
            let b: Hash = [sigB[i*4], sigB[i*4+1], sigB[i*4+2], sigB[i*4+3]];
            for j in 0..15 {
                let take = (digit <= j).to_felt();
                let nextA = psystd::poseidon_two_to_one(a, [j + i*16, domain[0], domain[1], domain[2]]);
                let nextB = psystd::poseidon_two_to_one(b, [j + i*16 + 128, domain[0], domain[1], domain[2]]);
                a = [
                    a[0] + take * (nextA[0] - a[0]),
                    a[1] + take * (nextA[1] - a[1]),
                    a[2] + take * (nextA[2] - a[2]),
                    a[3] + take * (nextA[3] - a[3])
                ];
                b = [
                    b[0] + take * (nextB[0] - b[0]),
                    b[1] + take * (nextB[1] - b[1]),
                    b[2] + take * (nextB[2] - b[2]),
                    b[3] + take * (nextB[3] - b[3])
                ];
            }
            accA = psystd::poseidon_two_to_one(accA, a);
            accB = psystd::poseidon_two_to_one(accB, b);
        }
        let captain = self.captain;
        let wing = self.wing;
        require(captain[0] == accA[0] && captain[1] == accA[1] &&
            captain[2] == accA[2] && captain[3] == accA[3], "invalid captain signature");
        require(wing[0] == accB[0] && wing[1] == accB[1] &&
            wing[2] == accB[2] && wing[3] == accB[3], "invalid wing signature");

        self.last_moves = moves;
        self.last_hits = hits;
        if hits > self.best_hits {
            self.best_hits = hits;
        }
        self.finished += 1;
        self.status = 2;
        psystd::emit_event(2, ctx.user_id, round, self.course, moves, hits, self.best_hits, self.finished);
    }
}

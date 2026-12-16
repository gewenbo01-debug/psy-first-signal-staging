// Sky Relay. Each Psy account owns its own round counter, results and session key.
#[contract]
pub struct SkyRelay {
    pub round: Felt,
    pub course: Felt,
    pub deadline: Felt,
    pub status: Felt, // 0 = empty, 1 = open, 2 = settled
    pub last_moves: Felt,
    pub last_hits: Felt,
    pub best_hits: Felt,
    pub finished: Felt,
    pub pk: [Felt; 16],
    pub route_key: [Felt; 4],
}

#[contract_implementation]
impl SkyRelay {
    #[contract_method]
    pub fn open_session(
        &mut self, ctx: &mut ChainContext, expected_round: Felt, course: Felt, pk: [Felt; 16], key: [Felt; 4],
    ) {
        // Psy's DEFAULT_CALLER_CONTRACT_ID_U64 marks a direct account call.
        require(ctx.calling_contract == 4294967296, "direct wallet call required");
        require(ctx.user_id > 0 && ctx.user_id < 16777216, "registered pilot required");
        require(self.round == expected_round, "stale round");
        require(expected_round < 4294967295, "round limit reached");
        require(ctx.checkpoint_id <= 4294967205, "deadline overflow");
        require(course == 18065 || course == 25625 || course == 25185 || course == 33929,
            "unknown course");

        // Each coordinate is eight little-endian words. The VM reserves 0xffffffff.
        let key_sum: Felt = 0;
        for i in 0..16 {
            require(psystd::cast_u32(pk[i]).to_felt() == pk[i] && pk[i] != 4294967295,
                "invalid public key limb");
            key_sum = key_sum + pk[i];
        }
        require(key_sum != 0, "empty public key");

        // Opening a new round immediately supersedes any unfinished round.
        let round = expected_round + 1;
        let deadline = ctx.checkpoint_id + 90;
        self.round = round;
        self.course = course;
        self.deadline = deadline;
        self.status = 1;
        require(key[0] != 0 || key[1] != 0 || key[2] != 0 || key[3] != 0, "empty route key");
        self.pk = pk;
        self.route_key = key;
        psystd::emit_event(1, ctx.user_id, round, course, deadline);
    }

    #[contract_method]
    pub fn settle(&mut self, ctx: &mut ChainContext, round: Felt, moves: Felt, sig: [Felt; 24]) {
        require(ctx.calling_contract == 4294967296, "direct wallet call required");
        require(self.status == 1, "no open session");
        require(self.round == round, "stale round");
        require(ctx.checkpoint_id <= self.deadline, "session expired");

        // Two bits per gate, earliest gate first. Lane 3 and extra gates are invalid.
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

        // One-use signature for the 16-bit route, scoped by the active wallet round.
        // Four low-first base-16 digits plus two complementary checksum digits.
        // Each signature component can be advanced only toward its chain endpoint.
        let sum = (moves & 15) + ((moves >> 4) & 15) + ((moves >> 8) & 15) + ((moves >> 12) & 15);
        let value = moves + (60-sum)*65536;
        let acc: Hash = [0,0,0,0];
        for i in 0..6 {
            let digit = value & 15;
            value = value >> 4;
            let node: Hash = [sig[i*4], sig[i*4+1], sig[i*4+2], sig[i*4+3]];
            for j in 0..15 {
                let temp = psystd::poseidon_two_to_one(node, [i, j, 1, 7]);
                let take = (digit <= j).to_felt();
                node = [
                    node[0] + take * (temp[0] - node[0]),
                    node[1] + take * (temp[1] - node[1]),
                    node[2] + take * (temp[2] - node[2]),
                    node[3] + take * (temp[3] - node[3])
                ];
            }
            acc = psystd::poseidon_two_to_one(acc,node);
        }
        let root = self.route_key;
        require(root[0] == acc[0] && root[1] == acc[1] &&
            root[2] == acc[2] && root[3] == acc[3], "invalid route signature");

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

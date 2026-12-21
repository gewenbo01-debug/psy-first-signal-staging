// Psy Arcade · Season 1. Verified game stamps and signal trials.
// Stamp inputs are public game moves. No identity inference from scores.
#[contract]
pub struct ArcadePassport {
    pub round: Felt,
    pub mask: Felt,
    pub crew: Felt,
    pub trials: Felt,
    pub xp: Felt,
    pub level: Felt,
    pub last_cp: Felt,
    pub trial_cp: Felt,
    pub day_a: Felt,
    pub day_b: Felt,
    pub day_c: Felt,
}

#[contract_implementation]
impl ArcadePassport {
    #[contract_method]
    pub fn sync_pilot(&mut self, ctx: &mut ChainContext,
        expected: Felt, crew: Felt, stars: Felt, sprint: Felt, dusk: Felt,
        signal: Felt, slot: Felt,
    ) {
        let uid = ctx.user_id;
        require(ctx.calling_contract == 4294967296, "direct wallet call required");
        require(uid > 0 && uid < 2097152, "registered pilot required");
        require(self.round == expected && expected < 98, "stale round");
        let cp = ctx.checkpoint_id;
        require(cp > self.last_cp && cp <= 4294967295, "invalid checkpoint");
        require(crew == 1 || crew == 2 || crew == 3, "unknown companion");
        require(self.crew == 0 || self.crew == crew, "companion locked");

        // All complete winning paths enumerated from the pinned Season 1 rules.
        require(stars == 0 || stars == 2393, "invalid Starweave path");
        require(sprint == 0 || sprint == 150, "invalid Sprint path");
        require(dusk == 0 || dusk == 38294 || dusk == 38297 || dusk == 39257, "invalid Duskseed path");
        let first = (stars != 0).to_felt();
        let second = (sprint != 0).to_felt();
        let third = (dusk != 0).to_felt();
        let bits = first + second * 2 + third * 4;
        require((bits & self.mask) == 0, "duplicate stamp");
        let mask = self.mask + bits;
        // 0 skips the trial. 1..4096 encodes a six-tap sequence plus 1.
        let trial = (signal != 0).to_felt();
        require(bits != 0 || trial == 1, "no new progress");
        require(trial == 0 || mask == 7, "complete all games first");
        require(trial == 0 || signal == (uid * 37 + expected * 811 + 137) % 4096 + 1, "wrong signal");
        require(trial == 0 || self.trial_cp == 0 || cp >= self.trial_cp + 7200, "signal cooling down");
        require(self.trials + trial <= 95, "season limit");
        require(slot == 0 || slot == 1 || slot == 2 || slot == 3, "invalid day slot");
        // These are execution checkpoints, never client timestamps. The
        // attestor independently resolves three distinct UTC days before mint.
        if slot == 1 { self.day_a = cp; }
        if slot == 2 { self.day_b = cp; }
        if slot == 3 { self.day_c = cp; }
        let xp = self.xp + 50 * (first + second + third + trial);
        self.xp = xp;
        self.level = 1 + ((xp - xp % 100) / 100);
        self.round = expected + 1;
        self.crew = crew;
        self.last_cp = cp;
        self.mask = mask;
        self.trials += trial;
        if trial == 1 { self.trial_cp = cp; }
        psystd::emit_event(1, uid, expected + 1, mask, xp, crew, cp, slot);
    }

}

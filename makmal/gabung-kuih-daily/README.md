# Gabung Kuih — Daily Challenge seed (makmal prototype)

**Why:** a merge-drop game needs a reason to come back tomorrow. A *Daily Challenge* gives every player the same drop sequence on the same UTC day, so scores are comparable (later: daily leaderboard / streak). Built here in `makmal/` because the game repo is not reachable from scheduled runs.

**What:**
- `dailySeed.js` — reference implementation (FNV-1a day hash → Mulberry32 PRNG → weighted drop tiers 0–4, max 2 identical tiers in a row).
- `dailySeed.test.js` — 6 tests (`node --test`), including a golden vector.
- `DailyChallenge.cs` — 1:1 Unity C# port. **Not yet tested in the Unity Editor.**

**Golden vector** (both versions must match):
`SeedForDay("2026-12-09") = 285355262`, first 12 drops = `2,2,1,0,2,1,0,2,1,0,0,1`.

**How to wire it into Unity (later, in the game repo):**
1. Copy `DailyChallenge.cs` into `Assets/Scripts/Daily/`.
2. In the spawner, when mode == Daily: `var seq = DailyChallenge.DropSequence(DailyChallenge.SeedForDay(DailyChallenge.UtcDayKey(DateTime.UtcNow)), 500);` and take the next tier from `seq` instead of `Random.Range`.
3. Classic mode stays unchanged.

Original code; no third-party assets. Sasaran: 2

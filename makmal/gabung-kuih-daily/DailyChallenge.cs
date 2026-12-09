// Daily Challenge seed for Gabung Kuih (Unity "Balang").
// 1:1 port of dailySeed.js. NOT YET TESTED IN THE UNITY EDITOR.
// Golden vector (must match JS): SeedForDay("2026-12-09") == 285355262,
// DropSequence(seed, 12) == {2,2,1,0,2,1,0,2,1,0,0,1}.
using System;
using System.Collections.Generic;

namespace GabungKuih.Daily
{
    public static class DailyChallenge
    {
        public static readonly int[] DefaultWeights = { 30, 25, 20, 15, 10 };

        public static uint Fnv1a(string s)
        {
            uint h = 0x811c9dc5u;
            foreach (char c in s)
            {
                h ^= (uint)(c & 0xff);
                unchecked { h *= 0x01000193u; }
            }
            return h;
        }

        public sealed class Mulberry32
        {
            private uint _a;
            public Mulberry32(uint seed) { _a = seed; }

            public double Next()
            {
                unchecked
                {
                    _a += 0x6d2b79f5u;
                    uint t = (_a ^ (_a >> 15)) * (1u | _a);
                    t = (t + ((t ^ (t >> 7)) * (61u | t))) ^ t;
                    return (t ^ (t >> 14)) / 4294967296.0;
                }
            }
        }

        // "yyyy-MM-dd" in UTC so every timezone shares one daily puzzle.
        public static string UtcDayKey(DateTime now)
        {
            return now.ToUniversalTime().ToString("yyyy-MM-dd", System.Globalization.CultureInfo.InvariantCulture);
        }

        public static uint SeedForDay(string dayKey) => Fnv1a("daily:" + dayKey);

        public static List<int> DropSequence(uint seed, int count, int[] weights = null, int maxRepeat = 2)
        {
            weights ??= DefaultWeights;
            var rng = new Mulberry32(seed);
            int total = 0;
            foreach (int w in weights) total += w;

            var output = new List<int>(count);
            for (int i = 0; i < count; i++)
            {
                double roll = rng.Next() * total;
                int tier = 0;
                while (tier < weights.Length - 1 && roll >= weights[tier])
                {
                    roll -= weights[tier];
                    tier++;
                }

                int n = output.Count;
                if (n >= maxRepeat)
                {
                    bool streak = true;
                    for (int k = n - maxRepeat; k < n; k++)
                        if (output[k] != tier) { streak = false; break; }
                    if (streak) tier = (tier + 1) % weights.Length;
                }
                output.Add(tier);
            }
            return output;
        }
    }
}

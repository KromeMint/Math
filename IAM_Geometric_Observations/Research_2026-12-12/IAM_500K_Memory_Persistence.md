# IAM 500,000 matched-block memory persistence audit

Fresh executed JavaScript BigInt reference. Four domains, each with two independent trajectories (passive and live), each explicitly stepped 500,000 times using the existing L and V_B matrices. Signs are a deterministic synthetic half-cycle chart toggle at every 15th block, not an actual routed six-carrier seam simulation. A matched block is not necessarily one hardware tick. The passive state is compared to an independent binary matrix-power reference; live state is checked at every injection boundary using a separate event oracle, and opening memory recovered from corrected observations. Eight additive writes per injection boundary; no full history retained in the simulated state. Modular domains only: exact unbounded integer growth, actual seam eligibility, direct-stream and coupled network, physical speed and persistence not tested. This test is a fresh execution, not a confirmation of all earlier reported benchmarks. Code includes its actual independent reference and assertions.

## Actual output

```json
{
  "seed": "20261212",
  "results": [
    {
      "modulus": "2",
      "ticks": 500000,
      "passiveAndLiveSteps": 1000000,
      "checkpoints": 54,
      "persistChecks": 1080,
      "liveChecks": 2460,
      "readChecks": 2460,
      "events": 984,
      "uncorrectedFailures": 0,
      "seconds": 3.489
    },
    {
      "modulus": "3",
      "ticks": 500000,
      "passiveAndLiveSteps": 1000000,
      "checkpoints": 54,
      "persistChecks": 1080,
      "liveChecks": 2460,
      "readChecks": 2460,
      "events": 984,
      "uncorrectedFailures": 120,
      "seconds": 4.068
    },
    {
      "modulus": "18446744073709551616",
      "ticks": 500000,
      "passiveAndLiveSteps": 1000000,
      "checkpoints": 54,
      "persistChecks": 1080,
      "liveChecks": 2460,
      "readChecks": 2460,
      "events": 984,
      "uncorrectedFailures": 123,
      "seconds": 6.602
    },
    {
      "modulus": "115792089237316195423570985008687907853269984665640564039457584007913129639747",
      "ticks": 500000,
      "passiveAndLiveSteps": 1000000,
      "checkpoints": 54,
      "persistChecks": 1080,
      "liveChecks": 2460,
      "readChecks": 2460,
      "events": 984,
      "uncorrectedFailures": 123,
      "seconds": 6.631
    }
  ]
}
```

Run `node iam_500k_memory_persistence.js`. Timings are host reference wall time and include the independent oracle; no silicon timing implication.

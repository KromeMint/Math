# IAM arbitrary-lag folded memory sample reference

After the actual sequential 500,000-step audit and the nine-clock lag census, use the existing separable folded transition to configure a write-free sample at a specified offset n without iterating n ticks:

    J_n(X)=L^n X (V_B^n)^T.

Signed chart transitions require their actual net sign; this test uses the common signed local frame (no artificial sign toggles). Both factors are unimodular; negative n uses their integral inverses. J_a J_b=J_(a+b) by associativity, hence inverse and split-time jump agree. Compute by modular binary powering with O(log |n|) small matrix multiplications (not constant bit complexity, nor a physical time measurement). For a sample at n, use opening mass and two contrast observations at J_n(X), and closing two contrasts at J_(n+1)(X), then the already established two-block inverse. In a live path with intervening writes, known deltas must be transported and summed or supplied by a sufficient summary. The periodic phase does not generally determine the payload displacement; compare against the intentionally wrong n mod 360 jump. The 360/1080 phase layers and payload evolution must not be conflated. Tests use exact BigInt modular arithmetic; no cryptographic application, native individual-tick/physical timing, full network routing, or RTL asserted. Each of five offsets uses four varied 256-bit seed states per domain; inverse, split composition, and observation checks are exact. This verifies the algebraic jump and sample configuration, not elapsed time or uninterrupted execution at the giant offsets.

## Actual output
```json
{
  "results": [
    {
      "modulus": "2",
      "checks": 1200,
      "phaseOnlyAliases": 0,
      "per": [
        {
          "ticks": "500000",
          "matrixMultiplications": 888,
          "phaseOnlyAliases": 0
        },
        {
          "ticks": "4500000000",
          "matrixMultiplications": 1360,
          "phaseOnlyAliases": 0
        },
        {
          "ticks": "21600000000",
          "matrixMultiplications": 1488,
          "phaseOnlyAliases": 0
        },
        {
          "ticks": "388800000000000",
          "matrixMultiplications": 2176,
          "phaseOnlyAliases": 0
        },
        {
          "ticks": "1000000000000000000000000500000",
          "matrixMultiplications": 4744,
          "phaseOnlyAliases": 0
        }
      ]
    },
    {
      "modulus": "3",
      "checks": 1200,
      "phaseOnlyAliases": 20,
      "per": [
        {
          "ticks": "500000",
          "matrixMultiplications": 888,
          "phaseOnlyAliases": 4
        },
        {
          "ticks": "4500000000",
          "matrixMultiplications": 1360,
          "phaseOnlyAliases": 4
        },
        {
          "ticks": "21600000000",
          "matrixMultiplications": 1488,
          "phaseOnlyAliases": 4
        },
        {
          "ticks": "388800000000000",
          "matrixMultiplications": 2176,
          "phaseOnlyAliases": 4
        },
        {
          "ticks": "1000000000000000000000000500000",
          "matrixMultiplications": 4744,
          "phaseOnlyAliases": 4
        }
      ]
    },
    {
      "modulus": "18446744073709551616",
      "checks": 1200,
      "phaseOnlyAliases": 0,
      "per": [
        {
          "ticks": "500000",
          "matrixMultiplications": 888,
          "phaseOnlyAliases": 0
        },
        {
          "ticks": "4500000000",
          "matrixMultiplications": 1360,
          "phaseOnlyAliases": 0
        },
        {
          "ticks": "21600000000",
          "matrixMultiplications": 1488,
          "phaseOnlyAliases": 0
        },
        {
          "ticks": "388800000000000",
          "matrixMultiplications": 2176,
          "phaseOnlyAliases": 0
        },
        {
          "ticks": "1000000000000000000000000500000",
          "matrixMultiplications": 4744,
          "phaseOnlyAliases": 0
        }
      ]
    },
    {
      "modulus": "115792089237316195423570985008687907853269984665640564039457584007913129639747",
      "checks": 1200,
      "phaseOnlyAliases": 0,
      "per": [
        {
          "ticks": "500000",
          "matrixMultiplications": 888,
          "phaseOnlyAliases": 0
        },
        {
          "ticks": "4500000000",
          "matrixMultiplications": 1360,
          "phaseOnlyAliases": 0
        },
        {
          "ticks": "21600000000",
          "matrixMultiplications": 1488,
          "phaseOnlyAliases": 0
        },
        {
          "ticks": "388800000000000",
          "matrixMultiplications": 2176,
          "phaseOnlyAliases": 0
        },
        {
          "ticks": "1000000000000000000000000500000",
          "matrixMultiplications": 4744,
          "phaseOnlyAliases": 0
        }
      ]
    }
  ]
}
```

Run node iam_arbitrary_lag_sample.js.
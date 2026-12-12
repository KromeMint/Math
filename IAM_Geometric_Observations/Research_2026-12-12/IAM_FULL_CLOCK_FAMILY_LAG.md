# IAM full clock-family lag and binary persistence supplement

Sources: original Signed 360 Clock Family HTML (clock_family_360.html and clock_family_360_with_cycle_buttons(1).html, user library); [native H30 phase addressing](../Research_2026-12-10/IAM_Native_Geometric_Phase_Addressing.md); [H30 engineering handoff](https://github.com/KromeMint/icosian-216-coresident/blob/main/H30_HANDOFF_ANSWERS.md). This is a logical lag reference, not a new geometry or physical timing. The nine H labels are 180,90,60,30,15,6,5,3,2. Signed logical periods are 2H. For start and end, displacement residue d_H=(r_end-r_start) mod 2H, where r=local+H if negative. All nine determine lag mod 360, not unbounded elapsed time. H90 and H60 alone suffice when signed: let a=d mod180, b=d mod120; require a=b mod60; d=a+180*((b-a)/60 mod2) mod360. H5/H6 signed logical pair supplies mod60 only. Native right-H6 is different: for C(q)=g5 q g6, order g5=5, g6=6, C^25=R_g6 and C^6=L_g5. Native local C order30; sheet lifts 90/180 separate. The 1080 overlay has three indistinguishable 360 blocks under the nine signed logical clocks alone; a separate known ternary epoch resolves the ambiguity. This epoch is scheduler data, not proved intrinsic geometry. The 1080 phase and all sample positions can be computed from a specified elapsed tick without iterating; absolute elapsed tick cannot be inferred from periodic observations alone. For payload transport, the prior 500k audit's independent jump oracle uses L^n X (V_B^n)^T with signed chart factor and modular repeated squaring. Geometric period does not imply payload period. Live writes require actual increments or a sufficient summary.

## Binary audit correction
The original 500k benchmark used an LCG with poor low-bit behavior; its binary write negative control had no discriminatory power. This supplemental test packs all 20 binary basis trajectories in parallel into lane bit masks and advances the exact folded linear map 500,000 times. Every 10,000 steps compares against independently powered matrices and verifies full original basis recovery by inverse powering at the end. This exhausts the linear write-free binary space by superposition, not arbitrary live writes. No actual seam network or FPGA execution. The earlier conversation's reported 36,480 positive assertions were not independently executed in that turn; only the fresh 500k and supplemental results here are verified by this instance. No old files changed.

## Actual output
```json
{
  "clocks": {
    "checks": 4500000,
    "lagPairs": 129600,
    "distinct360": 360,
    "distinctH5H6": 60,
    "distinctH90H60": 360,
    "distinct1080WithEpoch": 1080,
    "samples": [
      {
        "tick": "500000",
        "master360": 320,
        "overlay1080": 1040,
        "clocks": [
          {
            "H": 180,
            "signedPhase": 320,
            "sign": "-",
            "local": 140
          },
          {
            "H": 90,
            "signedPhase": 140,
            "sign": "-",
            "local": 50
          },
          {
            "H": 60,
            "signedPhase": 80,
            "sign": "-",
            "local": 20
          },
          {
            "H": 30,
            "signedPhase": 20,
            "sign": "+",
            "local": 20
          },
          {
            "H": 15,
            "signedPhase": 20,
            "sign": "-",
            "local": 5
          },
          {
            "H": 6,
            "signedPhase": 8,
            "sign": "-",
            "local": 2
          },
          {
            "H": 5,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 3,
            "signedPhase": 2,
            "sign": "+",
            "local": 2
          },
          {
            "H": 2,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          }
        ],
        "nativeH30": 20,
        "sheet90": 50,
        "sheet180": 140
      },
      {
        "tick": "21600000000",
        "master360": 0,
        "overlay1080": 0,
        "clocks": [
          {
            "H": 180,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 90,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 60,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 30,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 15,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 6,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 5,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 3,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 2,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          }
        ],
        "nativeH30": 0,
        "sheet90": 0,
        "sheet180": 0
      },
      {
        "tick": "388800000000000",
        "master360": 0,
        "overlay1080": 0,
        "clocks": [
          {
            "H": 180,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 90,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 60,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 30,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 15,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 6,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 5,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 3,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 2,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          }
        ],
        "nativeH30": 0,
        "sheet90": 0,
        "sheet180": 0
      },
      {
        "tick": "1000000000000000000000000500000",
        "master360": 240,
        "overlay1080": 960,
        "clocks": [
          {
            "H": 180,
            "signedPhase": 240,
            "sign": "-",
            "local": 60
          },
          {
            "H": 90,
            "signedPhase": 60,
            "sign": "+",
            "local": 60
          },
          {
            "H": 60,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 30,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 15,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 6,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 5,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 3,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 2,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          }
        ],
        "nativeH30": 0,
        "sheet90": 60,
        "sheet180": 60
      },
      {
        "tick": "-500000",
        "master360": 40,
        "overlay1080": 40,
        "clocks": [
          {
            "H": 180,
            "signedPhase": 40,
            "sign": "+",
            "local": 40
          },
          {
            "H": 90,
            "signedPhase": 40,
            "sign": "+",
            "local": 40
          },
          {
            "H": 60,
            "signedPhase": 40,
            "sign": "+",
            "local": 40
          },
          {
            "H": 30,
            "signedPhase": 40,
            "sign": "-",
            "local": 10
          },
          {
            "H": 15,
            "signedPhase": 10,
            "sign": "+",
            "local": 10
          },
          {
            "H": 6,
            "signedPhase": 4,
            "sign": "+",
            "local": 4
          },
          {
            "H": 5,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          },
          {
            "H": 3,
            "signedPhase": 4,
            "sign": "-",
            "local": 1
          },
          {
            "H": 2,
            "signedPhase": 0,
            "sign": "+",
            "local": 0
          }
        ],
        "nativeH30": 10,
        "sheet90": 40,
        "sheet180": 40
      }
    ]
  },
  "binary": {
    "steps": 500000,
    "parallelBasisStates": 20,
    "checkpointMatrixEntries": 20000,
    "finalRecoveredEntries": 400,
    "allBasisStatesRecovered": true
  }
}
```
Run node iam_full_clock_lag_and_binary_basis.js.
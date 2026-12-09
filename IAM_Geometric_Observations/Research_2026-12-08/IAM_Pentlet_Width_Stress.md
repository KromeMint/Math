# IAM — Full-width pentlet stress and practical width ceiling

2026-12-08. Continuation of the 40-dimensional full-carrier implementation. This is an arithmetic-capacity test of the previously proved exact co-moving matrix and seam exchange, not a test of prime factorization or an FPGA timing claim.

## Test procedure

The old 1,024-bit residue experiment seeded only signed 256-bit integers. This audit fills **all 240 independent global coefficient slots** (40 per pentlet, six planes) with separately generated values of exactly the specified bit width. The seeds have their high bit forced, and the residue seeds are rejected if outside the chosen modulus. Signed exact integer mode randomizes the sign independently. Seed generation uses deterministic Python pseudorandom bits. No padding or correlated common seeds. The dependent sixth contrast is reconstructed and is not counted as independent storage.

Use the previously certified optimal schedule, start at matched phase 2, select origin plane 3, destination plane 2 (zero-based enumerator labels). The unique worst-case shortest route has eight matched blocks. Residents of the tagged packet at starts of blocks 0 through 8: 3,3,1,1,1,1,4,4,2. Exchanges occur at block starts 1,5,7, respectively. Each exchange is followed by the original forward native block. All six clocks advance each block. The 48-scalar streaming decoder reads the first four blocks; it samples across the first clock transfer. A full-width comparison against the original 40-coordinate local state verifies decoder recovery, not a checksum test. At block eight, validate the whole network by independently computing the appropriate 20-by-20 matrix powers for both native streams of all six original payloads, expressed in the co-moving representation. Verify all six complete packets and the packet identity permutation. No normalization.

Main ring m=2^w-109, which has w-bit modulus and w-bit maximum residues; no primality assumed. Per case eight matched blocks, three exchange gates, 48 scalar observations, 40 decoded coefficients and six independently verified end payloads. All nine main widths plus three additional arithmetic modes pass.

## Width sweep results

Transport is total elapsed time for all six clocks across eight blocks, including seam gates. Decoder is one full 40-coordinate shift-add recovery after observation collection, excluding seed generation, observations, geometry reconstruction and separate matrix-reference verification. Reference verification includes construction of independent matrix powers. RSS is the peak process working memory, including all six seeds, live payloads, observation records and reference verification. Each sweep worker is its own process. One deterministic case per width, timings are indicative and host dependent, not statistical benchmarks.

| Bits per independent coefficient | Transport s | Recovery s | Reference verify s | Peak RSS MiB | Raw six-clock seeds MiB | Status |
|---:|---:|---:|---:|---:|---:|---|
| 256 | 0.006609 | 0.000319 | 0.073088 | 61.05 | 0.007 | PASS |
| 1,024 | 0.012497 | 0.000577 | 0.097097 | 61.20 | 0.029 | PASS |
| 4,096 | 0.018643 | 0.001311 | 0.102483 | 61.82 | 0.117 | PASS |
| 16,384 | 0.046240 | 0.003980 | 0.122953 | 64.20 | 0.469 | PASS |
| 65,536 | 0.106819 | 0.011907 | 0.206825 | 74.71 | 1.875 | PASS |
| 262,144 | 0.368761 | 0.046860 | 0.421337 | 116.63 | 7.500 | PASS |
| 1,048,576 | 1.565783 | 0.202416 | 1.680448 | 284.04 | 30.000 | PASS |
| 4,194,304 | 6.316993 | 0.756575 | 5.728842 | 955.99 | 120.000 | PASS |
| 16,777,216 | 24.388572 | 3.070825 | 27.150982 | 3631.78 | 480.000 | PASS |

At 16,777,216 bits each pentlet has 671,088,640 independent coefficient bits of raw storage (80 MiB); six carriers have 4,026,531,840 bits (480 MiB). The largest case passed before the memory guard stopped the sweep. Peak RSS 3,631.78 MiB = 3.55 GiB; raw seeds are only 13.2% of this peak because this is a Python/NumPy object implementation with live, saved and reference arrays. From 4,194,304 to 16,777,216 bits, width increases by 4, measured transport by 3.861 and recovery by 4.059. The sweep observed approximate linear scaling at high widths under this fixed workload. No assertion that arbitrary large operand multiplication is linear.

## Independent arithmetic modes at width 4,194,304

Dense composite modulus is formed by choosing random low bits with high two bits set and forcing even parity. It is not selected for primality or special sparse form. Power-of-two case uses m=2^w (w-bit residues; the modulus itself has w+1 binary digits). Exact integer case has no modulo or width truncation. All four modes use the identical route length, observation model and independent matrix reference.

| Mode | Transport s | Recovery s | Max end coefficient bits | Peak RSS MiB | Status |
|---|---:|---:|---:|---:|---:|
| near | 6.316993 | 0.756575 | 4,194,304 | 955.99 | PASS |
| integer | 4.277301 | 0.723279 | 4,194,326 | 952.92 | PASS |
| dense | 5.408042 | 0.813090 | 4,194,304 | 954.00 | PASS |
| pow2 | 5.128483 | 0.795986 | 4,194,304 | 953.49 | PASS |

Exact integer maximum width at each matched block: 4,194,304, 4,194,309, 4,194,311, 4,194,313, 4,194,316, 4,194,318, 4,194,322, 4,194,324, 4,194,326. Over eight blocks growth of the largest magnitude is 22 bits. This is a measured finite trajectory, not a uniform bound for all possible initial states or long times. For fixed-step integer linear maps with fixed coefficients, each step's magnitude can grow at most by the max absolute row sum; therefore the bit-growth bound is additive per step. Residue mode simply reduces in the selected ring.

## Ceiling and interpretation

The proven integer left-inverse identity D O = I is independent of bit width, so no algebraic width limit follows from the model. Reversible native transport and seam frames preserve full data; the degree of freedom remains 40 per pentlet (not a compression of arbitrarily large independent information into 40 small values). The large integers must be stored. A ten-GiB-class host cannot run arbitrary widths indefinitely. Extrapolating the high-width working RAM (subtracting ~61 MiB fixed overhead) gives roughly 7 GiB for 33,554,432-bit coefficients and 14 GiB for 67,108,864-bit coefficients, for this same reference-plus-verification workload. Neither extrapolated width was run. It is a resource estimate, not a demonstrated failure threshold. At 16,777,216 bits all operations pass. The guard prevents a deliberately excessive memory allocation; there is no tested mathematical break.

The next practical hardware step would be a limb-streaming/packed representation of the same signed add and permutation operations, avoiding large transient object arrays and separating validation storage from the running carrier. The current results do not specify FPGA area, clock frequency, physical propagation, factorization speed, or an arbitrary-operation complexity bound.

## Reproduction

Python 3, NumPy, SymPy. All runtime source modules and exact certificates are included. Run:

    python benchmark_width.py --bits 1048576 --mode near
    python benchmark_width.py --sweep --max-bits 16777216 --budget 140
    python benchmark_width.py --bits 4194304 --mode integer
    python benchmark_width.py --bits 4194304 --mode dense
    python benchmark_width.py --bits 4194304 --mode pow2

Start small on memory-limited machines. The sweep is sequential and stops before the next width if the preceding worker's peak exceeds the guard of 1,800 MiB. The final tested case is intentionally below the resource capacity of this host (~9.7 GiB total). Individual --bits runs do not impose a memory guard; choose them according to available memory. Every case runs actual full-width seeds and complete exact comparisons, with deterministic seeds and logs. The short seed fingerprints are illustrations only, not correctness certificates; the full equality assertions determine the results. width_results.json and additional_modes.json contain every measured case; logs preserve actual output. No repository changes were made.

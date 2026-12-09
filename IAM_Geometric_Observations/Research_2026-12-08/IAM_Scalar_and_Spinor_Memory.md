# IAM — Scalar addresses, lifted holonomy and geometric memory

2026-12-08. Continuation of the dynamic-memory study. Preserve the stipulated center-out prograde tick, native A/B/C phase selector, scalar band bounds 2s/phi and 2s phi, and current projective seam eligibility. The 40D tensor transport is the previously implemented mathematical reference. Distinguish exact existing frame geometry from candidate sign-retaining information operations. No physical coupling or hardware capacity claim is made.

## 1. Native geometric address identifiability

In B-arrival state, the golden arms are s A_n and -s phi^-1 P_n, with A and P from the established folded tracks. Compare exact direction reads on all 60 ordered B states:

| Observer | Distinct read words | Multiplicity |
|---|---:|---|
| B_plus | 30 | 30 classes of size 2 |
| B_minus_direction | 30 | 30 classes of size 2 |
| B_ordered_two_arm_directions | 60 | 60 classes of size 1 |
| two_consecutive_P | 60 | 60 classes of size 1 |
| unsigned_P_axis | 15 | 15 classes of size 4 |
| unsigned_P_two_consecutive | 60 | 60 classes of size 1 |

In particular, two consecutive *unsigned* equatorial axes distinguish all 60 ordered frames. No signed phase label is required by that two-read observation. The 15 individual unsigned axes are fourfold ambiguous. The signed single axis is twofold ambiguous. The full pair of arms resolves the ambiguity at one matched phase.

Choose scalar center s=phi^(2m) with integral m; then the actual B scaled arms are (phi^(2m) A, -phi^(2m-1) P). The squared actual norm of the first arm is phi^(4m). For an exact even golden unit power, phi^k=(F[k-1],F[k]) at nonnegative k; golden conjugation handles negative even k. The pair decodes the signed band m by exact integer comparisons and binary search, without approximate logarithms, and the direction pair identifies the B-state. Algebraically removing the known exact scale factor is a read-coordinate conversion, not numerical normalization of the running carrier.

Test every combination of 25 consecutive bands, m=-12..12, and 60 phases: 1,500 distinct two-arm codewords, all recovered; seam-only single-arm data has 750 distinct words with multiplicity two. A further 120 randomized phase/scale delays with m in [-8192,8192], delay 0..63, pass the initial-band read m=(current band)-elapsed matched blocks. The finite address range is a test choice, not a hard band limit. The two golden embeddings encode the same unit exponent, with norm 1. They do not supply two independent band addresses. Absolute geometric scale read is assumed; if only scale-free shapes are available, all 25 bands collapse into the same 60 directional states. A common initial band is an address label, not independent writable storage per packet. Deterministic phase and scale progression retain their initial labels given known elapsed tick; freely changing these labels would require an additional allowed write mechanism.

## 2. Scalar exchange eligibility

For each of 120 directed distinct-plane projective seams, compare the source C-upper ray at band's center phi^(2(m-1)) and destination B-lower ray at center phi^(2n). Because the seam's positive P representatives satisfy P_source=-P_dest, the two signed geometric ray values agree if and only if m=n. All 5,880 phase/scale equality tests over m,n=-3..3 verify this. The scalar-address code does not make arbitrary-band exchange possible; under a common cadence distinct initial unit offsets persist. This concerns the stipulated scalar-labelled construction, not measured physical distance or time.

## 3. Lift the projective frame

Full 2I consists of 120 native icosians; 60 projective conjugation frames identify +/-q. Across all 60 B reference states, 3,600 antipodal pairs of full lifts have identical ordered phase observations. They act identically on the existing 5D and tensor frame permutations. Hence the spinor sign is absent from ordinary projective readout, regardless of payload width.

At each of 120 seams the unique projective half-turn k has pure representative with k²=-1. Consider the following explicit candidate lift convention: of the two signs select the one having positive dot product with the imaginary part of source g. This bisector dot is nonzero; the lift also has positive dot with destination h. It is the same signed quaternion for either direction, and kg=hk exactly. The arbitrary reference pose sign at each clock is a gauge, but the product around a closed lifted loop is not changed by vertex sign gauges once the edge lifts are fixed.

Advance full poses by the original positive-scalar g each matched block; every pose changes sign at five blocks and returns at ten. Using the chosen same-lift rule, compare two routes from the same packet/clock at phase 0: stay for six matched blocks, or cross the eligible seam [0, 2] at slot 0 and cross the *same* recurring seam at slot 5. Both end at the same clock and elapsed tick; their exact quaternion poses are negatives, with identical conjugation and projective tensor frame. The sign change is from k²=-1. No reverse tick occurs. This is a conditional spinor memory mechanism; the original exchange did not prescribe such a lift sign.

## 4. Signed arrangement alphabet and readout

Fix the verified six-clock seven-edge contact schedule and pose frame f_i(t). The sign of k_ij f_i(t) relative to f_j(t) is sigma_ij; choosing the same half-turn lift for both directions gives sigma_ji=-sigma_ij. These signs repeat on the five-block contact cadence. A signed arrangement of six distinguishable markers is written by exchanging at a chosen subset of eligible disjoint contacts and then advancing all clocks. The corresponding signed swap on marker coordinates has determinant +1. Thus sign product equals permutation parity; maximum alphabet size is 6! 2^5=23,040 (14 whole bits, log2 about 14.49). The sixth sign is not independent.

| Starting phase | Blocks to all 23,040 | Reachable arrangements at 0..final |
|---:|---:|---|
| 0 | 16 | 1, 4, 8, 32, 64, 128, 448, 806, 2387, 3790, 6173, 13093, 17070, 22226, 22816, 23034, 23040 |
| 1 | 15 | 1, 2, 8, 16, 32, 128, 240, 806, 1360, 2404, 6149, 9235, 17135, 20685, 22611, 23040 |
| 2 | 16 | 1, 4, 8, 16, 64, 124, 441, 773, 1408, 3860, 6045, 13210, 17358, 20803, 23014, 23037, 23040 |
| 3 | 15 | 1, 2, 4, 16, 32, 124, 229, 444, 1404, 2346, 6064, 8970, 13155, 20809, 22641, 23040 |
| 4 | 16 | 1, 2, 8, 16, 62, 122, 236, 776, 1350, 3761, 5801, 9031, 16849, 20126, 22770, 22969, 23040 |

All 23,040 states reachable at a common read tick 16 from phase 0, and worst-case 16 from any phase. Replay all 23,040 using the full exact quaternion multiplication table, including 190,812 actual lifted exchanges, native g advancement at every block, and full pose sign readout.

Further test whether the sign can be carried without an extra state register in the existing arithmetic payload. Work over F3 (sign is distinguishable; F2 cannot distinguish +/-). Use six native marker basis vectors, indices [10, 11, 12, 13, 14, 15], chosen to have distinct nonzero signatures up to sign under the ten-channel native comparison read at the common final tick. Define a *new candidate lifted information gate* by multiplying the ordinary projective contrast relabel by the relative signed lift sigma_ij in each direction. On the two payloads the signs are opposite. The gate is invertible of order four, not the previous reciprocal involution; two applications flip both payload polarities. Phase selector and scale labels remain untouched. Generate exact transition tables from the existing signed-add/relabel arithmetic on these finite signed marker codewords, checking all 1,152 native tick and 552 seam transitions against the independent tensor-state expression. Replay all 23,040 using actual 40-coordinate ternary tuples as table keys, not marker identity labels. Read the marker/sign from the native ten comparative coefficients. Then replay 128 random words directly through the native signed-add kernel without using the compiled tables. All pass. The readout requires no separate spinor register in this code; however sign is encoded in the existing payload values and the six markers remain distinguishable. This is not 5 independent bits in addition to arbitrary existing full-capacity payloads.

## 5. What if the information gate must be an involution?

The ordinary projective swap is reciprocal. If the signed quaternion lift on return is chosen as k^-1=-k, the two relative signs are equal; paired exchange is an involution. Under the literal bisector-forward/inverse-back convention on the selected seven edges, both independent cycle signs are +1. Its arrangement alphabet remains 720, and there is no independently written sign bit. This is a necessary negative control, not a reason to override the chosen signs.

The schedule graph has 6 vertices, 7 edges and 2 independent cycle signs. Exhaust all 2^7 assignments of reciprocal edge signs (these correspond to choosing one of the two signed lifts at each edge). Vertex sign gauge accounts for 2^5 assignments per class. For the fixed spanning tree [[0, 2], [0, 3], [0, 5], [1, 3], [1, 4]], the chords are [[2, 4], [4, 5]]. Four gauge-invariant cycle classes result:

| Cycle sign pair | Assignments | Reachable signed words | Blocks to saturation from slot 0 |
|---|---:|---:|---:|
| [-1, -1] | 32 | 23040 | 17 |
| [-1, 1] | 32 | 23040 | 16 |
| [1, -1] | 32 | 23040 | 16 |
| [1, 1] | 32 | 720 | 13 |

A nontrivial cycle holonomy supports the enlarged even-sign arrangement alphabet even with involutive local exchanges. For reciprocal gates sign product remains +1; unlike the same-lift rule, it is independent of permutation parity. This exact dynamic-programming result is conditional on the chosen signed reciprocal lifts. The projective geometry alone does not choose among the four classes; the literal reciprocal convention tested is balanced. Establishing a forced native nontrivial lift requires a separate sign/handedness derivation, not deliberately picking a desired answer. The all-word actual quaternion and ternary payload readouts above test the same-lift convention, not every unbalanced reciprocal class.

## 6. Connection with the five 24-cells

The fifteen axis-local V4 frame families lift to exactly five distinct Q8 groups in full 2I. Every pair intersects in the two central signs +/-1. Compute normalizers directly by conjugation over all 120 icosians: each Q8 normalizer is a subgroup of order 24, and all five are distinct; every pair of such H24s intersects in six elements. These agree with the existing five binary tetrahedral 24-cell structure. The sign distinction occurs on these already native orthogonal fibres, not on invented additional projective axes.

## 7. Implications and limits

We can now distinguish scalar band address, directional phase and lift-sensitive arrangement. Phase-only and scale-only reads have explicit aliases. A signed native information layer can retain a central spinor distinction in ordinary signed contrast data (conditional gate above), and at equal elapsed tick the routing placement alphabet increases by a factor 32, from 720 to 23,040. The prior flat projective exchange remains valid in its own layer. This is geometric state encoding, not unlimited storage without precision or state cost. No physical lift operation, RTL implementation, or independent simultaneous scale/phase/arrangement capacity of the full IAM has been established. All scripts preserve the original S evolution. No repository edits.

## Reproduction
Python 3, NumPy, SymPy. Run python audit_geometric_memory.py in the extracted audit directory. Full exact certificates and logs are included. Audit runtime 6.803019 s excluding imported native geometry reconstruction. The state count replays are exhaustive on the listed finite code alphabets; randomized large-band and direct signed-add replays are explicitly sampled.

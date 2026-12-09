# IAM — Four Successive, Four Simultaneous
Date: 2026-12-08

Continuation of IAM Where = What, signed quaternion pentlet, and live mass/dynamic memory.

## Objective and scope

Test four successive native inputs and four simultaneous inputs in one pentlet carrier. A four-vector is one input; four such vectors provide 16 independent scalar stimulus components. Simultaneous means four distinct geometric response shapes enter in a single state update before one ordinary forward block. This is not an assertion that four distinct h30 clocks have already been physically wired this way, nor a timing claim about parallel RTL.

The runtime retains only current projected phase and the current 8x5 signed icosian coefficients. No mutable payload lookup, elapsed-time addressing, word identifiers, side sign or time registers, or stored pulse history. Fixed geometry operators and temporary arithmetic are used. Software necessarily uses ordinary host registers/memory for the state. The existing scalar fold, prograde tick, signed seam, L, U and V_B are unchanged.

## Four folded geometries

Let v=(0,0,0,0,1)^T, mu=(-1,-1,0,1,1)^T and mu^T V_B=mu^T, mu^T v=1. Generate four shaped folded vectors v_j=V_B^j v for j=0,1,2,3. In contrast coordinates,

    Q = [v_0 v_1 v_2 v_3]
      = [[0, 1, 3, 5],
         [0,-1,-2,-1],
         [0, 0, 1, 3],
         [0,-1, 1, 2],
         [1, 2, 1, 3]].

The Smith invariants are 1,1,1,1. Rows 0,1,2,4 have determinant +1. The primitive four-dimensional lattice completes to a unimodular folded basis with e_3=(0,0,0,1,0)^T (indices zero-based). A fixed integral dual is

    R = [[-10,-8,13,0,1],
         [  5, 4,-7,0,0],
         [ -3,-3, 4,0,0],
         [  1, 1,-1,0,0]].

R Q=I and R e_3=0. The four independent four-vector inputs X (4x4) can be injected into the folded stream as X Q^T. Contraction by the dual recovers the four inputs in this shape submodule. One ordinary forward tick moves the folded geometry to V_B Q and the four vectors to L X. R V_B^(-1) is the fixed integral dual of that specific post-tick geometry. Signed orientation follows the raw frame. This is a local shape read, not an arbitrary historical recall mechanism.

The original mass projection observes only the sum of the four input vectors, since mu^T Q=(1,1,1,1). Four signals in the same single v-mode are indistinguishable beyond their sum (rank 4, not 16). A fifth consecutive orbit column V_B^4 v gives determinant -10 rather than a unimodular basis. A fifth independent integral complement exists as e_3, but the fifth *consecutive* orbit shape does not behave as the first four over every residue ring. This is an algebraic observation, not a universal width ceiling.

## Companion direct response: derived from forward evolution

Use the existing integral chain a,b,c with U a=a+b, U b=b+c, U c=c. The state update with local coupling is

    T(X_U,X_V) = (L (X_U+(X_V mu)a^T) U^T, L X_V V_B^T).

An isolated injection P(x)=(0,x v^T) has response after r blocks:

    T^r P(x) = ((L^r x) d_r^T, (L^r x) v_r^T)
    d_0 = 0; d_(r+1) = U(d_r+a)
    d_r = r a + binom(r+1,2)b + binom(r+1,3)c.

For the four simultaneous geometries, form D=[d_0 d_1 d_2 d_3], and choose the exact integer type-coupling H=D R, with H Q=D, H e_3=0.

    H = [[ 3, 2, 0,0,0],
         [-3,-2, 1,0,0],
         [ 4, 2,-3,0,0],
         [ 0, 0,-1,0,0],
         [-2,-1, 1,0,0]].

Given four simultaneous four-vectors X in the common current injection frame, inject the shaped folded delta X Q^T and its direct response X Q^T H^T in one state commit. The standard local mass-to-active coupling and standard tick follow. H is a proposed additional finite-horizon type-coupling explicitly derived from the existing tick response. The maps use only integer shifts/adds and fixed signed geometry. H is NOT an intertwiner (U H != H V_B); it is applied to the incoming impulse delta once, not the entire historical folded state at each tick. This distinction prevents repeatedly counting old response.

## Full-state equivalence theorem

For an initial state X0 and four successive input impulses P(x_j), j=0..3, with coupling and ordinary forward tick each block,

    X4 = T^4 X0 + sum_(j=0)^3 T^(4-j) P(x_j).

Run the same unforced background evolution for three blocks. At the start of the fourth block, inject the single combined shaped response

    Delta = sum_(j=0)^3 T^(3-j) P(x_j).

One ordinary block gives T^4 X0+T Delta, exactly the same full state. This is a linear identity over Z and every residue ring. The shaped inputs have to be expressed in the common injection frame, including forward L transport and actual quaternion seam signage. The equivalence also holds if the intervening routes are signed resident exchanges, carrying the corresponding impulses along with their residents, as tested here. It does not imply identical intermediate states or equal interaction with a feedback operation that reads those intermediate states. It is not claiming that information is advanced backward in time or that future inputs are available early.

For arbitrary targets in mass plus three dynamic moments, the response coefficient matrix is

    B = [[1,1,1,1],
         [1,2,3,4],
         [1,3,6,10],
         [0,1,4,10]].

det B=1; det L=1. The 16-component target is independently reachable. Simultaneous input shaping accounts for one remaining tick only, not reconstruction of elapsed time.

## Audit A — full-state equivalence and target controllability

All 60 projected phases, 6 rings (Z, mod 2, mod 3, mod 5, mod 2^64, mod (2^256-189)).
- 360 equivalent arbitrary 16-component targets, each exercised via both approaches.
- 11,520 target checks, 14,400 elementwise comparisons of full raw signed states.
- 11,520 independent folded shape checks before and after single forward tick.
- All 360 same-geometry negative controls collapsed as expected.
- 3.138 s.

Live mixed backgrounds, six carriers, actual eligible signed swaps; compare complete raw states at the end of every four-block group. The external verification driver propagates the four fixture inputs along the route into a common preterminal frame. It is not part of the runtime or a proposed RAM backing store.

| Ring | Blocks | Successive inputs | Quad batches | Swaps | Raw checks | Seconds |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Binary | 80 | 480 | 120 | 112 | 4,800 | 1.795 |
| Ternary | 80 | 480 | 120 | 112 | 4,800 | 2.457 |
| Mod 2^64 | 160 | 960 | 240 | 224 | 9,600 | 4.207 |
| Mod 2^256-189 | 1080 | 6480 | 1620 | 1512 | 64,800 | 22.088 |
| Exact 4096-bit inputs | 80 | 480 | 120 | 112 | 4,800 | 1.872 |
| Total | 1480 | 8880 | 2220 | 2072 | 88,800 | 32.418 |

All passed, audit including target checks 35.557 s. No external payload history serves the runtime.

## Audit B — true continuous four simultaneous inputs

Four independent new stimuli arrive at every forward block in each of six carriers, with arbitrary full mixed initial data and no serial precursor required. Independent audit oracle uses the closed-form d_j and v_j, current reference state and signed quaternion route, then compares all 40 raw coefficients at every block. No H or Q used by the oracle to form the response.

| Ring | Blocks | Quad batches | Swaps | Raw checks | Seconds |
| --- | ---: | ---: | ---: | ---: | ---: |
| Binary | 61 | 366 | 86 | 14,640 | 0.729 |
| Ternary | 61 | 366 | 86 | 14,640 | 0.699 |
| Mod 2^64 | 180 | 1080 | 252 | 43,200 | 2.675 |
| Mod 2^256-189 | 1080 | 6480 | 1512 | 259,200 | 15.418 |
| Exact 4096-bit inputs | 80 | 480 | 112 | 19,200 | 1.578 |
| Total | 1462 | 8772 | 2048 | 350,880 | 21.100 |

35,088 independent four-vector inputs (140,352 scalar components) processed in continuous live runs. All checks passed. Main A+B audits total 56.657 s, excluding geometry imports. Across A+B: 454,080 full-state scalar comparisons, plus 23,040 target/folded-read comparisons.

## Audit C — fair software kernel benchmark

Three repetitions over all 60 projected phases at each width, for 180 equivalent cases per width (540 total). Both sets of shaped inputs prepared before timing; alternate execution order. End results compared exactly.

| Width | Serial aggregate sec | Simultaneous aggregate sec | Serial median ms | Quad median ms | Aggregate speedup |
| --- | ---: | ---: | ---: | ---: | ---: |
| 64-bit mod | 0.434829 | 0.161764 | 2.040856 | 0.714769 | 2.688x |
| 256-bit mod | 0.468222 | 0.167332 | 2.114870 | 0.739166 | 2.798x |
| 4096-bit exact | 0.623061 | 0.216783 | 2.938025 | 1.058707 | 2.874x |

This measures a Python execution kernel, not RTL clock timing, I/O bandwidth or application throughput. Input preparation and comparison excluded. The rough timing in the initial target audit differs in scope (serial preparation still included); use benchmark C for comparison.

## Interpretation, constraints and next direction

- Full-state equivalence is stronger than matching the selected mass/dynamic output. The entire raw folded remainder and direct coefficients agree, including arbitrary background data.
- Four independent geometry channels can carry 16 independent scalar components in one batch. This does not imply unlimited independent payload capacity: the carrier still has 40 coefficients. As recurrent inputs overwrite or superimpose, arbitrary historical values cannot in general be recovered independently.
- Fixed local geometry selects the mode; no logical address is resolved, and no elapsed-tick inverse power is required in the runtime.
- Distinct native response shapes need distinct coupling paths in real hardware. H is derived from forward impulse geometry but is a newly proposed combinational injection coupling; resource mapping and physical realization remain open.
- Actual intervening observable feedback could distinguish the successive and simultaneous trajectories before their common endpoint. The equivalence is the stated endpoint relation, not a claim about all possible interactions.
- Further natural target: engineer these four primitive folded response geometries into the four-clock/h30 and h6/h5 interfaces, and determine which response interactions are actually native to the clock/orthogonal geometry without an additional pulse shaper. Test whether the fifth consecutive orbit obstruction relates to binary/five-fold gluing or can be resolved by a native orthogonal completion.

## Reproduction

Requires NumPy and SymPy. Run from the extracted archive:

    python audit_fourfold.py
    python audit_continuous_quad.py
    python benchmark_quad.py

Includes the exact fixed geometry certificates, reference code, scripts and executed logs/results. Test harnesses regenerate deterministic stimuli; no historic injected-payload dataset is included.

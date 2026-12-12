# IAM native live folded observation — 2026-12-12

Additive continuation of [two-block folded observation](IAM_Native_Two_Block_Folded_Observation.md), retaining its exact matrices, native matched-block cadence, and signed frame. The earlier checkpoint's reported test count had been written before independent execution in the new instance; the present fresh execution verifies 9,600 write-free scalar comparisons and the determinant and inverse, in addition to the live tests below. A fresh separate exact enumeration also verified all 15 single-root and 105 two-root schedules and the three unit determinants previously reported. No old files changed.

## 1. Opening-state memory while the carrier works

Let X be the opening folded 4x5 array, V the existing B-arrival folded map, L the existing boundary map, epsilon the actual relative chart sign, and A and B the sum of additive folded writes in the opening frame before and closing frame after the matched step, respectively. Then the actual closing state is

    Y = epsilon L (X+A) V^T + B.

Let H consist of the mass row mu and the two contrast rows R, and O=[H; R V]. Use exactly the existing determinant-one O and L. The opening observations are E=X H^T. The live write corrections are

    Cpre = A V^T R^T
    Cpost = B R^T.

The corrected closing observations are

    F = epsilon L^-1 (Y R^T - Cpost) - Cpre
      = X V^T R^T.

Thus X=[E | F] O^(-T) over Z and every integer residue ring. The proof is substitution; no elapsed-time inverse, data snapshot in the resident, reverse tick, additional resident phase, or address map is required. The observer must see the actual additive write increments (including the true delta of replacements) and the actual signed frame transition. Arbitrary invisible writes cannot be corrected. This is a two-boundary observation contract, not a claim about an arbitrary intra-block timing schedule.

For a rank-one write delta=u v^T the projected correction is simply u (R V v)^T before transport and u (R v)^T after. Fixed small contrast covectors suffice. For a batch, addition gives the same correction as successive injections, independent of order when the deltas are specified. If multiple replacements derive deltas from stale state, that condition need not hold; no replacement arbitration is assumed.

For whole folded readback, a co-moving correction can be transported and combined at the boundary into one 4x2 array, epsilon L Cpre+Cpost. Thus eight logical correction scalars suffice (in addition to the observer's opening samples). The test implementation explicitly keeps two separate arrays for independent verification; it does not test the combined-register implementation.

## 2. Selective reading instead of reconstructing 20 coefficients

Let I=O^-1 and let i denote a boundary lane, j a contrast. Then the opening scalar is

    X[i,j] = sum_(k=0..2) I[j,k] E[i,k] + sum_(k=0..1) I[j,k+3] F[i,k].

Equivalently let w be the closing contrast weight row I[j,3:5]. Accumulate the opening contraction, subtract e_i^T Cpre w^T and epsilon e_i^T L^-1 Cpost w^T, then add epsilon e_i^T L^-1 Y R^T w^T. All correction terms are linear functions of the observed write delta. If the relative sign is known when needed (or the signed observer is co-transported), a single requested output requires a scalar accumulated correction rather than reconstructing A, B, X or holding full history. This is a derivation; the executed test checks the selective contractions of corrected observations, not a physically streaming implementation or its register count. If the sign is unknown until closing, pre/post contributions may need separate accumulators or a suitable co-moving frame.

## 3. Exact information limit

The two closing rows R V and R each have a unit 2x2 minor on columns 0 and 1. Therefore arbitrary folded increments can produce arbitrary four-by-two corrections, over every residue ring. Since H I[:,3:5]=0 and (R V) I[:,3:5]=I_2, for any 4x2 J choose D=J I[:,3:5]^T. Then D H^T=0 and D V^T R^T=J.

The two scenarios X with closing write B versus X+D with closing write B-epsilon L D V^T have identical opening observations and identical closing full state, for identical pre-write A. Thus even access to all closing coordinates cannot recover opening memory under arbitrary unobserved writes. The lost family has eight free scalars; for full readback over a finite ring of size m, distinguishing it requires at least m^8 side-observation possibilities in this worst-case model. This bound does not apply to restricted writes, known writes or a different observation contract. It is not eight new resident memory words.

## 4. Fresh executed audit

Python/SymPy, seed 20261212. Thirty cases per domain and sign (480 total), random signed 256-bit coefficients, exact Z and mod 2,3,4,5,25,2^64,2^256-189. Four rank-one orientation-shaped increments before the matched block and four after, generated from the six-contrast lift (sixth contrast is the negative sum). The root covectors are used as candidate injection shapes, not asserted existing physical ports.

Actual stdout:
    PASS {'states': 480, 'write_free_scalar': 9600, 'live_scalar': 9600, 'selective_scalar': 9600, 'projected_corrections': 7680, 'collision': 480, 'wrong_sign': 419, 'uncorrected_fail': 478}

All positive assertions and collision witnesses passed. Omitting the write correction produced wrong readback in 478/480 cases (the remaining two are aliases, not failures of the theorem). Deliberately using the wrong closing sign in write-free readback produced wrong readback in 419/480 cases; 60 binary cases necessarily alias since +1=-1 mod 2. One additional sampled case aliases. The sign was explicitly supplied by the test, not inferred from arbitrary payload. This is fresh local execution, not a physical IAM benchmark.

## 5. Reproduction

    python iam_live_folded_observation.py

The accompanying source reproduces the exact matrix tests, randomized comparisons and negative controls.

## 6. Next research

Integrate this observation with actual eligible signed seam exchanges and direct/folded coupled mode evolution. In particular preserve Corrective Revision 13's quadrature contribution, and distinguish its 36-coordinate invariant quotient from terminal-write-sensitive results. Verify admissible geometric input/output ports, simultaneous replacement semantics, chart signs, fixed-width bounds and actual resource cost. No new resident storage, extra clock or physical memory density claim is made. This checkpoint is a mathematical observation result under the stated write model; it does not yet establish an RTL datapath or autonomous seam routing.

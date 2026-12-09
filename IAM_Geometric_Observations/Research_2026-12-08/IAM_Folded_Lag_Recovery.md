# IAM — Forward folded lag, comparative recovery and admissibility

2026-12-08. Continuation of IAM Tick-indexed pentlet fold, curvature and comparative residue. Research checkpoint; not a physical theory or an instruction to propagate time backward.

## Scope and clock convention

Use the prior proposed geometric A/B/C continuation and H5-completed phase maps, reconstructed in the accompanying independent exact golden-coordinate audit. The tick is prograde. Distinct information directions can be carried on the folded route. A matched **block** is one directed A step and two directed B/C steps; this is not an equality of elapsed physical ticks. The common co-moving frame changes by the geometric rotation G after each block. An inverse matrix appearing in a coordinate transformation or a proof is not an allowed inverse tick. No center-out radial law is added or inferred. No repository changes are made.

## 1. Universal native comparison coordinates

For each of the 60 matched states (a,b) and (u,v)=J(a,b), define the actual phase maps T_a and T_v T_u. Use G, the contrast-lattice action of the shared 72-degree rotation. The exact co-moving block operators are U=G^-1 T_a, V=G^-1 T_v T_u. Order the six contrast coordinates as (r0,i,j,q0,m1,m2). The direct-root support is (r0,i), with i source-fixed; the folded-root support is (j,q0), with j destination-fixed. The remaining pair is ordered by the direct bridge maps from r0 and q0. This local coordinate choice is determined by geometry, not independently optimized for each pair. Store five coordinates; the sixth is minus their sum. Let B be the lift to the six-coordinate zero-sum module.

All 60 phase frames give exactly:

    U = [[ 1, 0, 2, 0, 1],
         [-1, 0,-1,-1, 0],
         [-1,-1, 1, 0,-1],
         [ 1, 1, 0, 1, 1],
         [ 0, 0,-1, 0, 0]]

    V = [[-1, 1,-1,-1, 0],
         [-1, 0,-1,-1,-1],
         [ 1, 0, 1, 0, 1],
         [ 2, 1, 2, 3, 2],
         [-1,-1, 0, 0, 0]]

    G = [[-1,-1,-1,-1,-1],
         [ 0, 0, 0, 0, 1],
         [ 0, 1, 0, 0, 0],
         [ 0, 0, 0, 1, 0],
         [ 1, 0, 0, 0, 0]]

Both U,V are unimodular. G^5=I. Equivariance under G gives the chronological products over n blocks as G^n U^n and G^n V^n in each initial frame (720 explicit prefix checks, n=1..12 at every phase). Thus the chronological comparison can be evaluated in a co-moving coordinate system without altering the admissible path or negating the tick. Define L=V-U. Its Smith form is (1,1,1,1,3), det L=3. The kernel modulo 3 is spanned by k=(1,1,-1,-1,0), lifted to k=(1,1,-1,-1,0,0).

## 2. Common-seed endpoint contrast and the all-block alias theorem

For common starting contrast x, the comparison is D_n x, D_n=V^n-U^n. Distinguish an endpoint contrast from the pair of separately transported payloads. The endpoint determinant is not constant:

    n      det D_n    rank over Q
    1           3      5
    2           0      4
    3         297      5
    4        1760      5
    5       28131      5
    6      421412      5

The primitive six-coordinate kernel for n=2 is (21,2,-5,-1,-3,-14). The first two samples together have unit Smith form. More generally the adjacent stack [D_n;D_(n+1)] has either unit Smith form or exactly one factor 3. For any n>=0,

    D_(n+1)-V D_n = L U^n.

Integral row operations transform the stack into [D_n;L U^n]. The lower five rows have determinant 3, hence the gcd of all maximal minors divides 3; rational rank is five. Modulo 3, let y=U^n x. The lower block vanishes exactly when y is proportional to k. The upper block vanishes for nonzero such y precisely when V^n U^-n k=k in F_3. The orders of U and V modulo 3 are 12 and 5. Enumerating their joint period of 60 gives equality exactly at n=0,59 mod 60. This finite residue computation plus the row identity proves the result for every nonnegative n, not merely the first 30 listed in the JSON. At the two exceptional positions an adjacent pair retains a single ternary invariant. The temporal extra read or third comparison below removes it. The n=0 case is included: D_0=0.

## 3. Separate independently carried payloads by forward lag

Let x_(n+1)=U x_n and y_(n+1)=V y_n, without assuming x_0=y_0. Observe only d_n=y_n-x_n. Form the two causal innovations

    z_n = d_(n+1)-V d_n = L x_n,
    z_(n+1)=d_(n+2)-V d_(n+1)=L U x_n.

All 60 frames satisfy the exact row identity (B G L U)_j=B_j. Thus (B G z_(n+1))_j=(x_n)_j. In the earlier native H5 ring the residue was -(x_n)_j; both rings have exactly that native row (120 matches). The next matched-block read gives its opposite directly. No additional assumption on the physical substrate or time reversal is required.

Take four reads of B G z_n at coordinates i,j,m1,m2 and the one read of B G z_(n+1) at j. These constitute w=W x_n:

    W = [[-1,-1, 1, 0, 0],
         [ 0, 0, 0, 0,-1],
         [-2, 1,-3,-1,-1],
         [ 2, 1, 0, 0, 2],
         [ 0, 0, 1, 0, 0]]

    W^-1 = [[ 1, 2, 0, 1,-1],
            [-2,-2, 0,-1, 2],
            [ 0, 0, 0, 0, 1],
            [-4,-5,-1,-3, 1],
            [ 0,-1, 0, 0, 0]]

W is unimodular; recover x_n=W^-1 w and y_n=x_n+d_n. Global-frame inverse entries have absolute value at most 6, local max 5. Equivalently retain d_n,d_(n+1) and the negative native ring residue from x_n. If only the two d samples are available, exact rational decoding is possible, but a division-free universal integral decoder is not: simultaneous shifts x_n,y_n by the lifted k are undetectable modulo 3. The third d sample distinguishes them. Observability uses already observed later samples; it does not predict unseen future information or make information available before its reads.

Replay: 720 independent cases over all 60 frames, 60 over Z and 660 modulo 2,3,4,5,7,9,27,101,2^32,3^20,2^64-1. Both three-sample and two-plus-native-residue schemes checked. Modular block indices up to 1,000,000,009,974. Since the decoder has integer coefficients, it works over any Z/m, not only tested cases. Recovery is at block n, not reconstruction of an unmodeled physical time.

## 4. Recurrence of the comparative payload String

With E advancing the matched block, U and V have characteristic and minimal polynomials

    p(E)=(E-1)^3(E^2+1),
    q(E)=(E-1)(E^4-2E^3+E^2-5E+1).

The comparison D_n and independent-stream sequence d_n satisfy P(E)=lcm(p,q), of degree 9. Its first forward difference satisfies P(E)/(E-1), of degree 8. The upper bounds follow Cayley-Hamilton and the shared annihilator. Independence of the nine (eight for increments) consecutive matrix-sequence shifts is verified exactly by rank; minimum is across the full common-seed comparison family, not necessarily a particular payload or modulus. The independent-seed family contains the common-seed family and has the same upper bound, so the full-family minimum is likewise nine. This is a payload recurrence, distinct from the prior geometric midpoint recurrence.

## 5. Two-pentlet tensor extension (algebraic test, not a new native route)

For arbitrary joint 25-coordinate contrast states use A=U tensor U, C=V tensor V, H=C-A. The two co-moving frames can be independently selected among the 60: their tensor coordinate change is unimodular. This is a simultaneous matched-block algebraic transport, not a proof of an admissible physical coupling. Restricting to simple tensors is not necessary.

    det H=949104
    Smith(H)=(1 repeated 22,13,156,468)
    Smith([H;H A])=(1 repeated 25).

The latter certifies an integer left inverse. Construct a reproducible decoder from signed maximal minors (not floating point):
- Choose the upper 25 rows and extract full-rank minors of [H;H A] modulo primes 2,3,13.
- The determinants are 949104,2072473,32716736,124791704, with gcd 1. The running gcds are 949104,13,13,1.
- For each minor M and row selection matrix S_M, the extended adjugate Q_M=adj(M) S_M satisfies Q_M [H;H A]=det(M) I.
- Bezout-combine these exact integers to get a 25 by 50 matrix R with R [H;H A]=I. Its entries are recorded in bilateral_fold_lag_results.json.

Again take two innovations z_n=d_(n+1)-C d_n, z_(n+1)=d_(n+2)-C d_(n+1), and reconstruct x_n=R[z_n;z_(n+1)], y_n=x_n+d_n. The decoder was tested on 26 dense arbitrary pairs over integers and 12 moduli, including 13,156,468,949104 and the large composite cases. The chosen exact left inverse is an existence and reproduction certificate, not an optimized computation: its maximum coefficient is 93474308341288639629. A smaller native scalar read set or efficient integer decoder for coupled pentlets is an outstanding problem. No entanglement or physical field dynamics have been established by this linear tensor test.

## 6. Negative geometric result: iteration of the raw fold is not a native hierarchy

Let a_n be any cyclic vector polygon. Define raw interleave b_(2n)=-a_n, b_(2n+1)=a_n-phi a_(n+1). The doubled oriented chord area contribution across the two new edges is

    -a_n cross (a_n-phi a_(n+1)) +
       (a_n-phi a_(n+1)) cross (-a_(n+1))
      = (phi-1) a_n cross a_(n+1).

Thus the entire oriented area scales by phi^-1. This algebraic identity alone says nothing about admissibility of future native states. In the first fold the exact native correspondence had already been established for the 12 paired cycles. Repeating the raw interleave formally:
- Level 0 has 5 unit native directions per cycle.
- Level 1 has 10 unit native directions per cycle.
- Level 2 has 15 unit and 5 phi-scaled native directions per cycle. Projecting these back to native directions, only half of the consecutive ordered pairs are admitted by the original A/B/C selector (60 A, 60 B, 120 inadmissible over all cycles).
- Level 3 has 25 unit, 10 phi-scaled, and 5 non-native direction rays per cycle; exact cross products distinguish the latter from every native pure direction. These are formal polygon points, not new native clock states.

This rejects unqualified iteration of the area identity as a derivation of the center-out or any other radial rule. A geometrically valid deeper folding rule must respect admissibility and causal order. The information recovery derived above does not require adding a deeper geometric hierarchy.

## 7. Reproduction

Python 3, NumPy, SymPy; no external repository code required in this bundle.

    OPENBLAS_NUM_THREADS=1 python iam_fold_lag_recovery.py
    python iam_bilateral_fold_lag.py

The first script calls the independent prior geometry and tick curvature audit; emits tick_curvature_results.json, fold_lag_results.json and stdout. The second consumes fold_lag_results.json and emits bilateral_fold_lag_results.json. Logs included. Runtime is local audit runtime, not a hardware estimate. Next: determine the native geometric eligibility conditions for any higher-level fold, and find a small integer/native observation basis for the 25D comparison. Maintain the distinction between matched block and physical tick, algebraic inversion and temporal propagation, projected reachability and actual deterministic history.

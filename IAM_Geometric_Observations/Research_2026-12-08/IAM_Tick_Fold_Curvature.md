# IAM — Tick-indexed pentlet fold, curvature and comparative residue

2026-12-08. Continuation of IAM Native Holonomy Connection and the December 1 Pentlet from Reachability Diamonds to Native Reversible Carriers.

## Scope and governing distinction

The research instruction is to treat the tick as an outward, unidirectional causal progression. Counter-directed information on a folded carrier does not constitute backward temporal propagation. An inverse algebraic action does not automatically determine an admissible one-tick route.

Here the finite event index always advances. The model uses the previously proposed geometric lag selector for the computational pentlet, not a new arbitrary generator alphabet. It does not model radial physical propagation, physical time, frustration dynamics, or a force law. The geometric midpoint and chord comparisons below are exact finite observations; the shortest-spherical-geodesic comparison is an optional mathematical reference and does not replace any physical or original native small-circle trajectory.

The source of the existing continuation rule is KromeMint/icosian-lattice-computer, branch research/iam-pentlet-native-clocks, path research/iam_pentlet_native_clocks/IAM_pentlet_phase_history_verify.py. We read that specific verifier and README and reproduced its geometry independently in the sorted 120-vertex golden coordinate construction. No existing repository code or files were changed. The source's atlas numeric vertex IDs are not used in this audit. The two optimal polarity rules, the geometric A/B/C continuation, and the native H5 phase completion were reconstructed. The earlier rule was a proposed computational choice certified reversible; neither it nor its lift was claimed unique or physically forced.

Notation: actual unit quaternions and their imaginary vectors are used in the equations; code stores doubled coordinate pairs (a,b) representing (a+b phi)/2, with phi^2=phi+1.

## 1. Native phases equal the thirty signed orthogonal directions

Let H be the twelve nearest neighbors of 1, with real coordinate phi/2. In the vertex figure a phase is the union of the two triangular faces sharing an edge (h,k). Their shared edge has h·k=phi/2 in the unit 600-cell metric.

Let a=Im h, b=Im k. Then
    ||a||²=||b||²=(3-phi)/4,
    a·b=(phi-1)/4.
Therefore
    u=a+b, ||u||²=1.
The quaternion u is pure, and conjugation by u is the 180-degree rotation about u. Since a,b have equal norm and sum along u, this exchanges h and k. It is the C4 reflection about the phase's shared edge (u²=-1).

All 30 shared edges map bijectively to the 30 native pure vertices U. The map is exact in doubled coordinates without normalization. The code also finds that the unique projective quaternion exchanging both central edge ends is represented by ±u. Thus the phase of the pentlet is intrinsically indexed by the same signed orthogonal direction carrier used in the comparative curvature checkpoint.

Using the six decagonal orientations, phase sums, source-fixed and destination-fixed orientations, and the H5 completion as in the earlier verifier, reconstruct all 30 determinant-one matrices T_u on the five-dimensional zero-sum contrast module. Check all 180 signed-root routes. Here T_u is a 5×5 *payload* operator; it is not assumed to be equal to the three-dimensional midpoint rotation or a unit quaternion.

## 2. A tick advances a lagged event

The event state is an admitted ordered pair (p,q) of phase masks (identified with U). The family definition uses overlaps of their four-direction supports and the two C4-fixed orientations:

    A: overlap 3 and destination-fixed(p)=source-fixed(q);
    B: overlap 3 and source-fixed(p)=destination-fixed(q);
    C: overlap 2 and source-fixed(p)=source-fixed(q).

The next admitted pair (q,r) has family A->A, B->C, C->B respectively. The support overlap between p and r is 2,2,3 respectively. These constraints select exactly one r on all 180 pairs. This is the already certified pentlet selector, now applied through the signed midpoint correspondence. There are 60 states of each family. The successor S is a permutation with twelve 5-cycles and twelve 10-cycles. Full causal event states have one forward successor; the inverse permutation is used only for mathematical comparisons or eligibility, not as a permitted temporal tick.

Both original root-polarity selectors induce exactly this S on phase pairs. All 360 root-history mappings (180 per polarity) pass. The two polarity choices reverse the signs of both roots in each directed root arc at the same phase-pair state and do not reverse the tick.

For the midpoint-only observation at the current phase q, there are six possible initialized lag states. At duration k, use the forward S action on those six states and group by the resulting midpoint. The reachability diamond consists of events (lag-state,tick) that satisfy both ancestor and descendant observations; a full initialized lag state follows one deterministic path, and a projected midpoint can be the endpoint of several distinct initialized histories.

The per-origin projected destination multiplicities, identical for all 30 origins, are:
    elapsed tick mod 10     multiplicities across distinct endpoints
    0                       6
    1                       1,1,1,1,1,1
    2                       1,1,2,2
    3                       1,1,1,1,1,1
    4                       1,1,1,1,1,1
    5                       2,2,2
    6                       1,1,1,1,1,1
    7                       1,1,1,1,1,1
    8                       1,1,2,2
    9                       1,1,1,1,1,1.
At tick 5 the two A histories return to the original midpoint; the other four split between two other endpoints. At tick 10 all six return. Counts through tick 30 are in JSON; the period of S proves repetition thereafter. These are projected lag-state histories, not unrestricted graph walks or the original 600-cell nearest-neighbor diamonds.

## 3. Exact co-moving clock pairing

For each 5-cycle find the unique projective rotation g carrying its ordered state to the next state. For each 10-cycle find the unique projective rotation carrying its state two ticks ahead. Existence and uniqueness are verified for every state, using all 60 projective rotations. The positive-scalar lift has Re g=phi/2:
    g^5=-1, g^10=1.
This is the positive 72-degree spatial rotation convention from the prior pentlet work. There is exactly one 5-cycle and one 10-cycle for each of the twelve oriented H5 axes g. For a 10-cycle the lift is a **two-tick** co-moving rotation, not an independently invented one-tick quaternion map through B/C.

The five-cycle midpoint sequence a_n has a single circular ring under g. The ten-cycle interleaves two circular rings under the same g. Their exact squared transverse radii (relative to the unit H5 axis) are
    r_small²=(3-phi)/5,
    r_large²=(2+phi)/5,
which add to one. The five-cycle has r_small². One of the ten-cycle arms is precisely the antipodal copy of the five-cycle.

## 4. Native folded tick correspondence

Align the 10-cycle so its first component is -a_0. At every paired position n,
    b_(2n)   = -a_n,
    b_(2n+1) = a_n - phi a_(n+1).
There are 60 matched ordered positions across the twelve clocks. The second identity is a golden pair of actual unit directions: since a_n·a_(n+1)=phi/2, its norm squared is 1+phi²-2phi(phi/2)=1. Membership of all intervening directions in U and their selection by the existing continuation are verified, not inferred from unit norm alone.

In terms of lagged event pairs, define
    J_C(a,b)=(-a,a-phi b).
It maps the 60 A states bijectively onto the 60 C states. Define J_B=S J_C; it bijects A onto B. Then
    J_C S = S² J_C,
    J_B S = S² J_B.
Thus the two folded arms are related to the direct phase through an exact forward two-to-one cadence; no negative temporal increment enters. The formula uses the admitted pair (a,b), already present as a lagged geometric state. It does not require an unknown future payload. A scalar tick number without an initialized event or common phase reference is still insufficient to identify the carrier.

Negative controls: midpoint antipodality alone maps only 120 of the 180 states back into the admitted state set, and commutes with neither S nor S^-1 on those tests. Lag-order swapping maps all states back into the set but does not commute with S or anti-intertwine with it. The combination of antipodality and lag swap reverses S on the 60 A states only, not the entire carrier. Thus the complete fold above should not be replaced by a naive global inversion.

## 5. Tick-resolved ordered area and curvature

Let C_n=a_n×a_(n+1). The fold implies directly by bilinearity
    b_(2n) × b_(2n+1) = phi C_n,
    b_(2n+1) × b_(2n+2) = -C_n.
The two forward ticks carry opposite oriented swept-chord contributions. Their exact sum is (phi-1) C_n = phi^-1 C_n. This identity holds on each segment pair, not only after cycle closure. All 60 cases are verified. For the signed polygonal vector area S=1/2 sum_i x_i×x_(i+1), conclude
    S_10 = phi^-1 S_5.
For the positive H5 lift g, the vector formula is S_5=(sqrt(5)/2) Im(g), S_10=phi^-1 S_5 and hence
    ||S_5||² = 5(3-phi)/16,
    ||S_10||² = 5(7-4phi)/16.
The code's area8 is eight times the actual area; squared norms printed in the JSON are 64 times actual squared norms.

Successive direct midpoint dots are phi/2. Folded consecutive dots alternate (phi-1)/2 and phi/2. Thus the two folded chord lengths squared are 3-phi and 2-phi respectively. The counter-directed term is a geometric observation about the *information* sequence, not reverse time. It does not establish any physical coupling constants or continuous swept-area equivalence for the original paths.

The actual co-moving 5-point ring and both interleaved rings of the 10-cycle have a specified constant-axis 72-degree prograde orbit per co-moving block. Their radii give the corresponding circular curve curvatures 1/r_small, 1/r_large if that circular interpolation is used. We do not prescribe continuous interpolation between the alternating arms themselves.

### Optional comparison to geodesic transport

Use L(v,u)=1-vu with positive scaling equivalence as in the previous native connection checkpoint. Set u=-a_n, w=-a_(n+1), v=a_n-phi a_(n+1)=-u+phi w. Both cross products are in the same plane: the shortest-spherical-geodesic arc u->v is 72 degrees, v->w is a 36-degree turn in the opposite sense, with net 36 degrees u->w. The exact positive-ray equation is
    L(w,v)L(v,u) ~_+ L(w,u).
All 60 identities pass, preserving the spin-lift sign. Since L(-b,-a)=L(b,a), after alignment the two closed signed comparison products represent the same ambient quaternion ray, but their reference axes are antipodal and their axial coefficient ratios are opposite. For a whole five-cycle about a_0, the ratio beta/alpha is (33-25 phi)/19; for the aligned ten-cycle about -a_0 it is its negative. Both scalars are positive. This is independently checked using direct link products. The geodesic phase is not the same observable as polygonal vector area: it is unchanged in ambient quaternion ray, whereas swept-chord area is scaled by phi^-1.

## 6. Native comparative Strings in the forward tick

The direct midpoint trajectory obeys a constant-plus-golden-rotation recurrence
    P(E) a = 0,
    P(E)=(E-1)(E²-(phi-1)E+1)
         = E³-phi E²+phi E-1,
where E always advances the tick. For its forward increment Delta a, the quadratic rotation factor is sufficient:
    (E²-(phi-1)E+1) Delta a =0.

For the folded midpoint trajectory both interleaved arms have the same co-moving recurrence, so
    P(E²)b=0.
For its one-tick difference Delta b the annihilator is
    (E+1)(E⁴-(phi-1)E²+1).
The exact relation for the one-tick folded difference follows from the simple root E=1 of P(E²); alternatively project the period-10 trajectories onto their constant and rotational components. The minimal degrees across the full clock family are 3 and 2 for direct midpoint and difference, 6 and 5 for folded midpoint and difference. Lower bounds use finite-field nonzero minor certificates on the arrays of vector observations in every golden split realization at primes 101 and 109. Upper bounds follow the exact identities of the recurrence. These refer to vector midpoint observations, not all nonlinear curvature observables. The script verifies 540 instances of the two co-moving recurrences (each instance checks both the midpoint annihilator and its co-moving increment). These do not replace the separate previously established 5D payload monodromy and 25D bilateral String recurrences.

## 7. Arithmetic difference between the folded and direct carriers

Take the actual H5-completed phase maps T from §1, not just geometrical midpoint operators. At a matched pair s=(a,b) in A and J_C(s)=(u,v) in C, compare one direct operation and two folded operations:
    U=T_a, V=T_v T_u,
    D=V-U.
Every one of the 60 comparisons gives
    det D=3,
    Smith(D)=diag(1,1,1,1,3).
Consequently the two maps never agree on a nonzero rational payload passed to both. The comparison itself is injective over Q but has integer lattice index 3. In mod 3 it has rank four; the same obstruction is one ternary invariant factor. These conclusions are about the 5D contrast lattice, not about elapsed tick equivalence or a generic modular inverse.

For both prior polarity choices, the two transported signed roots at matching source positions, and their respective destination positions after the matched block, have dot product zero (120 cases). Their two-orientation supports are disjoint. Thus the fold couples geometric relationships but retains distinct information directions.

Let the two support pairs be R (direct root), Q (folded root), and let M be the remaining two orientation coordinates. The mod-3 null direction is exactly
    k=1_R - 1_Q
in the six-coordinate zero-sum frame: (1,1,-1,-1,0,0) in the grouped frame. Since Smith(D) contains exactly one factor 3, this nonzero vector spans the full kernel in mod 3. All 60 exact checks pass.

### Reuse of the existing native H5 residue, without division

Write i=source-fixed(a) and j=destination-fixed(a). In the paired support partition, i lies in R and j in Q. Let the remaining pair be M={m1,m2}. Choose four comparative output coordinates from the six-coordinate result y=D x, retaining
    y_i, y_j, y_m1, y_m2.
Use the previously established H5 ring about the destination-fixed axis j. Either native five-arm ring supplies
    r=-x_j.
Reconstruct the native ring sums directly: all six axes, both rings, own-axis row -x_j on the contrast lattice.

For every comparison stack these four rows of D with the ring row r, using the five independent zero-sum coordinates. Each of the 120 resulting 5×5 matrices has determinant ±1. Their exact inverses have integer entries of absolute value at most 6 (20 cases max 5, 100 cases max 6 in the deterministic basis). Thus the comparative observation can be made integer-reversible using the same existing H5 residue read. No replacement of T_a or T_v T_u themselves is required. This retains four output degrees plus the residue rather than all five original output degrees separately. It does not claim that a ternary field/force arises from this arithmetic index or that the resulting observation circuit has been synthesized.

## 8. Reproduction and limits

Run:
    OPENBLAS_NUM_THREADS=1 python iam_tick_curvature.py

Requires Python 3, NumPy and SymPy. The companion native_geometry.py constructs the 120 vertices and exact golden operations independently. No repository source is needed to run this new script. The audit writes tick_curvature_results.json; the captured log is included. Instrumented runtime about 0.41 seconds on this host, not hardware performance. The finite enumeration checks the full phase graph, both polarity root histories, 24 paired clocks, all matched positions, all native H5 residue cases, exact recurrence identities and modular rank witnesses. The directed folded comparisons are mathematical tests under the prior proposed pentlet continuation; no physical temporal law, radial scaling law, or generation of an externally specified field is claimed.

The most useful result for the next checkpoint is that the pentlet already supplies a forward-tick fold with a negative information contribution, a golden net vector area, and a nontrivial ternary arithmetic difference in otherwise reversible native payload transport. Geometric return, elapsed ticks, spinor return and payload return must remain distinct.

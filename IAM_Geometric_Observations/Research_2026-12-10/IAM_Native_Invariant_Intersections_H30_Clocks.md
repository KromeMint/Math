# Native invariant intersections and H30 clock classification — Checkpoint X

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Builds on [invariant differential transport](IAM_Native_Invariant_Differential_Transport.md) and [native inverse-angle phase recovery](IAM_Native_Inverse_Angle_Phase_Recovery.md). Existing files and licensing unchanged.

## 1. Reduce a nonlinear trajectory by its invariant intersection

For x'=yz, y'=-2xz, z'=xy, exact Lie derivative cancellation establishes C=x²+y²+z² and D=x²-z² as invariants. Thus x²=D+z², y²=C-D-2z². Differentiating z'=xy gives

    z''=(C-3D)z-4z³.

An additional exact relation is (z')²=(D+z²)(C-D-2z²). Both sides differentiate to the same expression along the reduced equation and agree initially. The reduced polynomial field for (z,v) is z'=v, v'=(C-3D)z-4z³; v(0)=x(0)y(0). The full solution maps to a solution of this reduced field by the preceding derivation, so uniqueness of the reduced polynomial initial-value problem gives exact equality on their common interval. The converse reconstruction needs branch information; squares alone do not encode signs.

## 2. Global branch for nonzero D

If D>0, x never vanishes and its initial sign s is preserved. Reconstruct

    x=s sqrt(D+z²), y=v/x.

The sign of y is carried by v, including y=0, so no independent sign decision is needed at a turning point. The reduced first integral implies y²=C-D-2z². Differentiate x=s sqrt(D+z²): x'=zv/x=zy. Differentiate y=v/x and substitute the reduced acceleration and first integral: y'=-2xz. The third equation holds by construction. These identities establish the converse on the entire admitted reduced interval.

If D<0, interchange x and z (the original field is symmetric under this interchange), set d=-D>0, propagate u=x and v=x'=yz with v'=(C-3d)u-4u³, and reconstruct z=s sqrt(d+u²), y=v/z using the initial sign of z. This is the same native branch operator, not a new vector field solver. Uniformly for D!=0, choose the larger squared coordinate as nonvanishing anchor, d=|D|; propagate the other coordinate and its derivative, recover the anchor by signed square root and y by comparison-certified division. No full three-coordinate solution is needed for this reconstruction. If D=0, x=±z; on a nonstationary branch uniqueness preserves that relation and a nonzero x,z cannot reach x=z=0 in finite time. The stationary case must be treated separately. The independent branch executable deliberately rejects D=0; the earlier general reduction test covers it using endpoint signs from the full enclosure. A lower anchor magnitude bound sqrt(d)>0 justifies division for D!=0; at insufficient grid precision the branch code rejects rather than divide by an interval containing zero.

## 3. Simultaneous invariant contractor

For coordinate enclosures, let U,V,W be intervals for x²,y²,z² respectively. Intersect W with U-D, (C-D-V)/2, and the global admissible interval [max(0,-D),(C-D)/2]. Then intersect U with D+W, V with C-D-2W, and repeat. Every operation preserves all true feasible points. Recover signed square-root enclosures and intersect the original coordinate intervals; if both signs are possible retain the containing interval. The finite grid uses outward rounding for halving and square roots. The contractor rejects detected inconsistent constraints (e.g. |D|>C), but nonempty interval intersections alone are not a proof of simultaneous feasibility. Contracted boxes are additional enclosures, not recentered propagated states. Lower dimensional propagation may have a less favorable numerical enclosure due to the reduced cubic field and Lipschitz constants; no universal accuracy or speed advantage is claimed.

## 4. A complete scalar invariant of the native clock orbit

Let a=j+(phi-1)k, b=i+j+k be the unnormalized pure quaternion axes. Define K(q)=a q b and chi(q)=<q,K(q)> for real Euclidean quaternion inner product. The existing H30 transport is T(q)=g5 q g6 with g5=(-phi+j+(phi-1)k)/2, g6=(1+i+j+k)/2. Left and right actions commute and each axis commutes with its corresponding generator. Thus KT=TK. T is orthogonal, so chi(Tq)=chi(q).

The operator K is self-adjoint: left multiplication by pure a and right multiplication by pure b are skew adjoint and commute. Their squares are -||a||² I and -||b||² I. Therefore K²=(9-3phi)I. The unnormalized differential generator A=L_a+R_b has A²=-(6-phi)I+2K and is skew. Hence for unit q,

    ||Aq||²=6-phi-2 chi(q).

The exact enumerated four H30 orbits have representatives -1,-i,-j,-k. Each has length 30, returns antipodal at 15 and exactly at 30. The four values of chi, expressed on unit coordinates, are:

    representative    chi          unnormalized squared speed    count
    -1                -phi         6+phi                        30
    -i                 phi         6-3phi                       30
    -j                 phi-2       10-3phi                      30
    -k                 2-phi       2+phi                        30

The four invariants are distinct in the real embedding. Exact enumeration verifies closure, disjointness, coverage and no earlier orbit repeat. Consequently on the 120 vertices, equality of chi is equivalent to membership in the same T orbit. This is a complete invariant of clock membership on that finite carrier, not of individual tick, arbitrary continuous points, or all independently indexed holonomies. The representatives are not mapped to external named node/clock indices.

## 5. Continuous two-plane geometry and actual H30 rate formulas

Put c=sqrt(9-3phi)>0, J=K/c, P_plus=(I+J)/2, P_minus=(I-J)/2. From J²=I and self-adjointness these are complementary orthogonal projectors. Each is a rank-two projector: the trace of K is zero, which follows by expanding the pure left/right Hamilton matrices (or checking all nine basis products L_i R_j). For unit q the squared radii in the two planes are (1+chi/c)/2 and (1-chi/c)/2. Neither vanishes for the four enumerated chi values. The result is a product of two circles at fixed radii in the continuous unit 3-sphere; the one-parameter H30 curve is not the whole torus.

Use the actual principal H30 lift, parameter theta=2pi t/30, with normalized axes a/||a||, b/||b||. Its generator is H=12 L_(a/||a||)+5 R_(b/||b||), so

    H²=-169 I+120 J.

On P_plus the harmonic frequency magnitude is 7; on P_minus it is 17. The squared speed in theta units and squared acceleration are

    S=169-120 chi/c,
    Q=338 S-14161.

The latter identity follows from (H²+49I)(H²+289I)=0. Thus each clock's continuous length over one 30-tick cycle is 2pi sqrt(S), and its squared curvature is Q/S². The actual physical-tick speed has the extra factor 2pi/30; the curvature is independent of this constant reparameterization. These formulas use native root, division, and pi constructors in principle and follow exactly from the projector algebra. This checkpoint did not separately implement or numerically benchmark the actual-rate speed, length, curvature, or fractional-tick phase transport. The exact test uses the unnormalized generator and the discrete H30 permutation.

## 6. Executed tests and reproduction

Run Node.js with the previous golden_native_differential.js and golden_native_invariant_transport.js in the same directory:

    node golden_native_invariant_intersections.js
    node golden_native_invariant_branch.js

Previous dependencies were fetched directly from GitHub at commits a6d8b1032e56b55ed378b057ed00978c6d2c796e and be5cc4bd70d787368183326a9581fcd5500c4680. Their module footer was excluded when evaluating the definitions in the research environment. An initial invocation attempted to execute the Node-specific require footer and failed; the subsequent run excluded it, without changing the dependency function definitions. Both new executables were serialized from the actually executed function definitions. The independent branch test also fetched the new intersection module directly at 00ef44780326634fb8a0753400d952de7368a36a. Core arithmetic is exact BigInt golden pairs and comparisons, not floating-point math; numerical displays and the independent analytic special-case reference use conventional Math.

Intersection audit:
- 175 exact golden points (x integer -3..3, y=j(phi-1), z=k phi for j,k=-2..2), each enclosed in a box of radius phi^-5. All 525 coordinate containment/subset assertions passed, and 357 coordinate intervals contracted strictly.
- Three full and reduced trajectories, each with eight steps h=phi^-10, N=12, p=80, tube radius 1. Initial values (1,1,0), (1,0,1), (phi,1,phi-1). All 72 additional contractor subset assertions passed; 96 exact interval intersection checks between full and reduced/reconstructed coordinate results passed. The D=0 special trajectory x=z=sech(sqrt(2)t), y=-sqrt(2)tanh(sqrt(2)t) was independently checked with four numerical reference comparisons at the final endpoint. Here the signs used by recoverEuler came from the certified full endpoint box; this first test alone does not establish independent branch recovery.
- The contracted z width in the D=0 example was approximately 5.7294117544e-17 versus 6.1113725381e-16 before contraction (10.67-fold). The three reduced radii were larger than their corresponding full radii at the chosen common settings. Smaller state dimension did not yield a tighter certificate at this setting.
- One inconsistent invariant request rejected.
- All 120 native T edges verified with six exact grouped checks per vertex (720): closure, cross invariant, speed invariant, norm, K² identity and speed formula. Four full orbit traversals verified disjoint coverage, exact speed class persistence, 15-tick antipodes and 30-tick returns. Doubled coordinate cross values in the listed order are -4phi, 4phi, -8+4phi, 8-4phi; divide by four for unit coordinates.

Independent nonzero-D branch audit:
- Six initial states (2,0,1), (1,0,2), (-2,0,1), (1,0,-2), (2,1,1), (1,1,2). Twelve steps each, h=phi^-12, N=12, p=80, R=1; 72 reduced and 72 full reference steps.
- All 216 reconstructed-coordinate interval intersections with the full solver passed, and all anchor sign checks passed. Four starts at y=0 verified a definite outgoing y sign at the first step. The reconstruction uses only the reduced state, initial invariant constants and anchor sign; full solver is comparison only. Overlapping enclosures are consistency tests, not equality proofs; the differential reduction and reconstruction identities establish equality under the stated hypotheses.

No physical pentlet implementation, measured hardware speed, universal invariant discovery, or novelty over classical reduction theory is asserted. This is a particular native golden String realization of invariant reduction, interval contraction, and a finite exact clock census.

## 7. Next

Use the complete clock invariant and the two plane projectors to construct direct native phase-state reconstruction and exact all-clock geometry. Investigate recovering within-clock tick labels from two complementary phase observations, and carry multiple invariants as native structural constraints on other polynomial systems. Preserve sign/branch continuity rather than selecting a root by magnitude alone.

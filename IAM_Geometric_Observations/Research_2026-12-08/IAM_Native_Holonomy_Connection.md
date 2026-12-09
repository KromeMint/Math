# IAM — Native holonomy connection and curvature/axial decomposition

2026-12-08. Continuation of IAM_Noncommuting_Comparative_Calculus and the native continuous elliptic transport checkpoints.

## Scope and conventions

Study the adjoint transport of the thirty signed pure unit icosians U, and the fifteen axes A = U/{±1}. The 120 unit icosians V form the exact group of unit quaternions used throughout this work. The finite generator sets are (1) g5, g6 and their inverses and (2) all 12 conjugates of g5 and all 20 conjugates of g6, a 32-element inverse-closed alphabet. The code independently constructs V and its full multiplication table in doubled golden coordinates, phi^2=phi+1. In the formulas below, u,v,g denote **actual** unit quaternions (not their doubled coordinate arrays). Products are applied rightmost first. A chronological word g1,...,gn therefore has product gn ... g1.

There are two distinct connections in this checkpoint: the native generator-labelled connection and a comparison connection on shortest spherical geodesic links. The latter is selected geometrically and not asserted to be the same as the original continuous small-circle generator paths. In particular, the equality of curved and polygonal *swept vector area* over complete commutator cycles from the preceding checkpoint is a different statement from this spherical geodesic spin-phase decomposition.

## 1. Quotient and orthogonal phase groups

Conjugation g:u -> gug^-1 acts transitively on U and A. At any u, the stabilizer of the signed direction consists of the icosians commuting with u:
    H_u = {1,u,-1,-u}, u^2=-1.

To fix the axis [u] but not its sign, one can also anticommute with u. The other four elements are the pure unit icosians perpendicular to u. They form two signed axes [v],[w] with w=uv after orientation selection. Thus
    H_[u] = {±1,±u,±v,±w} ≅ Q8.
    uv=w, vu=-w, uvu^-1v^-1=-1.

The stabilizer order follows also from orbit-stabilizer: 120/30=4 and 120/15=8. The pure directions partition into five disjoint perpendicular triads of axes, verified explicitly. Every group H_[u] associated with one of the three axes of a triad is the same group. Their intersections consist of ±1 for distinct triads. In a native full group-product state (left regular action), a return to the full state implies product 1. On the signed-direction quotient nontrivial phase remains, and on the unoriented quotient a genuinely noncommutative stabilizer remains. In the adjoint rotation representation the central sign is invisible: the Q8 stabilizer projects to the Klein four group. Retention of the quaternion lift is essential to the statement about noncommuting returns.

The 120-element group BFS proves minimal chronological return lengths for every stabilizer element, with explicit word witnesses in the JSON. With all 32 allowed generators:
- both noncentral signed-direction returns ±u require exactly two steps, at every signed direction;
- both axial and all four orientation-flipping noncentral axis returns require exactly two steps, at every axis;
- central -1 requires exactly three steps (g6^3=-1);
- identity has shortest length zero.

With only the two fixed generators and their inverses, noncentral quarter-phase returns can require 2–8 steps, and -1 still requires exactly three. This is word length in the chosen generator alphabet, not geometric distance.

At every axis both loops representing u and v return to that axis, yet their order reversal changes the sign of the complete quaternion product. This is established with explicit minimal-word lifts for all fifteen roots under both alphabets.

## 2. Native connection and exact loop prediction

For a root r, select an actual native group element s(x) carrying r to each quotient state x and s(r)=1. The implementation selects the section by a breadth-first spanning tree, with a deterministic generator ordering. The section is a choice of reference frames, not extra physical geometry.

For an edge g:x->y, define
    c(g,x)=s(y)^-1 g s(x).

By construction c(g,x) fixes r in the chosen quotient, i.e. is an element of H_r or H_[r]. For the reverse edge c(g^-1,y)=c(g,x)^-1. Reconstruction holds edgewise:
    g=s(y)c(g,x)s(x)^-1.

For a walk gamma from x0 to xn with ordered product K:
    K=s(xn) [c(gn,x_(n-1)) ... c(g1,x0)] s(x0)^-1.

All internal section factors telescope. For x0=xn=r the bracket is exactly the loop return product. It is not necessary to reconstruct a 120-element quaternion product during online replay if one has the quotient address and the local phase label. A section change s'(x)=s(x)t(x), t(x) in the root stabilizer, gives
    c'(g,x)=t(y)^-1 c(g,x)t(x).
Thus the loop product at an arbitrary basepoint transforms by conjugation in the new frame; a fixed-root gauge with t(r)=1 preserves the product exactly.

A spanning-tree edge has identity residual. The finite fundamental cycles consist of non-tree edges closed using their tree paths. Their residuals predict arbitrary generator-labelled walks using the ordered product above; the algorithm is exact for **all lengths** by telescoping, not just the sampled tests. This is a connection on the labelled quotient graph, not a claim of nonzero field strength for a pure-gauge connection on the full group. A continuum or a cell-complex curvature tensor requires an additional choice of faces/connection; one cannot infer it merely from the group action.

For signed directions, residual e=u^a is a two-bit mod-4 accumulator. For axes represent Q8 by u^a v^b, a in Z4, b in Z2. From v u = u^-1 v and v^2=u^2:
    (a,b) * (c,d) = (a + (-1)^b c + 2bd mod 4, b+d mod 2).
This is a three-bit phase accumulator with conditional negation and a conditional two-tick correction. Composition order matters. For a given local address and generator one must still obtain its residual from the reference section or a lookup table; this does not eliminate the address, generator selection or table. No hardware timing, resource, power or throughput claim is made.

## 3. Endpoint path and area are not sufficient

At each signed direction, enumerate all ordered pairs from the 32-element alphabet. There are 1,440 two-edge closed walks aggregated over 30 roots:
    960 product 1, 240 product u, 240 product -u.
They occupy 720 distinct directed endpoint paths (root, middle, root). For 480 such endpoint paths the only possible product is 1; for 240 paths there are three possible products {1,u,-u}. Both alternatives trace the same retracing polygon, with zero chordal swept vector area. An exact inverse walk always exists. The alternative generators need not follow the same original small-circle arcs. This result refutes prediction from the endpoint sequence, chord geometry, and chordal area alone; it is not a counterexample to every possible continuous geometrical holonomy law.

One witness, in actual unit quaternion notation:
    u=-i
    middle=(-phi i+(phi-1)j-k)/2
    a=(-phi-i+(phi-1)j)/2
    b=(1+phi i+(phi-1)k)/2
    b a=u.
The alternative chronological word a,a^-1 has product 1 and the same middle and final directions. The JSON records the exact doubled tuples.

## 4. A normalization-free spherical comparison connection

For pure unit u,v, v != -u, set
    L(v,u)=1-vu = (1+u·v) + u×v.
Then L(v,u)u = vL(v,u), real L > 0, and L(u,v)=bar L(v,u). Its squared norm is 2(1+u·v)>0. Thus this is a positive multiple of the shortest-arc spin lift. Its adjoint rotation is parallel transport of tangent frames along the spherical short geodesic: the plane normal is fixed by the rotation and the tangent along the arc is rotated into the new tangent; both are parallel along the sphere. The coincident-point case is the identity ray. Antipodes do not determine a unique shortest arc and are excluded; none of the 960 tested native generator transitions is antipodal.

Let g be a native generator from u to v. Define
    D=bar L(v,u) g = alpha + beta u.
D commutes with u because L and g carry u to the same endpoint. Moreover L D = ||L||^2 g, a positive scalar multiple of g. No normalization or division is needed to compose the oriented rays; positive scale is explicitly distinguished from negative scale, preserving spinor signs. In the actual implementation L is represented by 4-v_d u_d (u_d=2u,v_d=2v) and D has another positive scalar factor. The axial expansion coefficients are recovered exactly in Q(phi). Positive-ray equality is checked cross-multiplicatively, with an exact sign test for the chosen real golden embedding.

All 960 wide directed edges give only the nine ratios:
    beta/alpha in {0, ±1, ±phi, ±phi^-1, ±phi^-2}.
The scalar alpha is never zero on these edges. Multiplicity of each signed ratio:
    0:240
    +1/-1:120 each
    +phi/-phi:60 each
    +phi^-1/-phi^-1:120 each
    +phi^-2/-phi^-2:60 each.
The sign of alpha must accompany that ratio: for g5-family generators it is negative, for g6-family positive. In the zero-ratio class the counts are 120 negative and 120 positive. Across both families, 720 edges have nonzero imaginary axial component.

For a signed direction path u0,...,un, let G=L(un,u_(n-1)) ... L(u1,u0). Define pairs D_i=(alpha_i,beta_i) for the corresponding native edges. Rebase them all to the root pure axis u0, using the fact that each transport maps the previous axis to the next. These factors then commute in the same axial algebra:
    (a,b) (c,d) = (ac-bd, ad+bc).
With R=product_i(alpha_i+beta_i u0) we have
    K ≃_+ G R
where ≃_+ means equality up to strictly positive real scale.
Proof by induction: if previous native product is positive-proportional to G_old R_old and G_old u0 = u_(i-1) G_old, then D_i G_old = G_old (alpha_i+beta_i u0). Multiplying by the next L yields the recurrence. This works for arbitrary signed native words, including open paths. It is not the same compact group accumulator as the mod-4 or Q8 return-phase connection because the individual residuals here need not be unit icosians.

For the two-edge paths of §3, G is positive-proportional to 1 independently of the choice of native generator, so the distinction lies entirely in R. All 1440 route instances were checked.

## 5. Exact triangular curvature of the comparison connection

Let u,v,w be signed unit directions with no antipodal adjacent pair. Form
    T(u,v,w)=L(u,w)L(w,v)L(v,u).
This fixes u. Direct quaternion expansion, using the unit pure identities u^2=v^2=w^2=-1, gives
    T(u,v,w)=2 [1+u·v+v·w+w·u + det(u,v,w) u].
(For doubled-coordinate implementation the positive factor changes.)

Define A=1+u·v+v·w+w·u, B=det(u,v,w). The oriented triangle spin phase is the positive ray (A,B), retaining the sign of A and of B, including A=0. This is the geodesic curvature phase, not the swept vector area of the previous checkpoint. The corresponding SO(3) tangent rotation angle is 2 atan2(B,A) modulo 2pi; the spin lift retains the half-angle modulo 2pi. No transcendental evaluation is required for composition.

Derivation: using the pure relations, expand
    (1-uw)(1-wv)(1-vu)
    = 2 - vu - uv - wv - uw - wu + uwvu
and write wv=s+p, with s=-w·v, p=w×v. Since u(wv)u = -s + p - 2(u·p)u,
    -wv + uwvu = -2s - 2(u·p)u
                 = 2(v·w) + 2 det(u,v,w)u.
The remaining -vu-uv=2u·v and -uw-wu=2u·w. This yields the stated expression.

The audit covers **all** 24,390 ordered triples of signed native directions with no antipodal pair, including repeated vertices:
- 5,070 give positive scalar ray;
- 840 give negative scalar ray (central sign retained even though determinant zero);
- 18,480 give a noncentral phase, including 720 with A=0.
Every triangle passes both cross-multiplied phase equality and the positive-ray sign check.

## 6. Loop curvature synthesis from local triangles and axial factors

For an arbitrary closed signed path gamma=(u0,...,un=u0) choose an auxiliary direction c not antipodal to any visited vertex. Form oriented triangles (c,u_i,u_(i+1)). Each contributes an axial factor at c:
    F_i = (1+c·u_i+u_i·u_(i+1)+u_(i+1)·c, det(c,u_i,u_(i+1))).
Their ordered product about c, using the two-component multiplication from §4, predicts the geodesic product G as a positive ray about u0 after rebase. Proof: each triangle product of L links has outgoing and incoming radial links. Adjacent radial links cancel up to their positive squared norm, leaving L(c,u0) G L(u0,c); since that radial lift maps the axes, the scalar and imaginary coefficients are unchanged by rebase. Axial factors commute after rebasing, but the original edge order remains needed to form the triangles and their native residuals.

The native loop phase then satisfies:
    H_native ≃_+ (product_i F_i)(product_i R_i)
with both products represented in the common axial plane about u0. This is the sought local curvature-plus-twist reconstruction, for signed closed paths with a valid fan anchor. If no native fan anchor exists (e.g. a path visits the whole direction set), direct ordered L-link composition and axial factor multiplication remain valid, or a different admissible auxiliary direction outside U can be used for the comparison. The latter is an analytical option, not tested here. The 15-axis Q8 transport retains ordering via §2; do not use the commutative signed formula on orientation-flipping words as if they were signed closed loops.

For 600 seeded random closed native walks, up to 18 edges, two different admissible native fan anchors per walk were chosen. All 1,200 reconstructions agreed in positive ray with the direct geodesic product and with the direct native product after multiplying by the edge residuals. 12,450 triangle factors were evaluated. These are exact algebraic tests and not statistical evidence of a physical dynamics.

## 7. Audit and reproduction

Run with Python 3.12+ standard library:
    python iam_holonomy_connection.py
    python iam_geodesic_comparison.py

Both scripts are standalone apart from the included native_geometry.py and write their JSON results. The first includes deterministic shortest-word witnesses, closed-word length counts through depth eight, and reference-section label censuses for each alphabet and quotient. The second independently evaluates the unnormalized geodesic links and local triangle reconstruction in golden arithmetic.

The connection audit tests 180,000 arbitrary prefix products, all local connection edges and their gauge changes (40,500 each aggregated across roots and alphabets), all compact subgroup products (2,880), and 480 minimal phase word replays. The two noncommuting witness sweeps cover 15 axes each. Independent geodesic audit tests all 960 edge decompositions, 10,800 path prefixes, 374 closed prefixes, 1,440 two-edge returns, 24,390 triangle identities, and 1,200 fan reconstructions. Actual timings are in the logs (about 0.46 s and 6.1 s on this host).

These counts are categories of algebraic assertions, not necessarily independent observations. All arithmetic is exact; no floating-point geometry or numerical fitting is used. No physical Yang-Mills law, dynamics, probability law, quantum advantage, or hardware feasibility has been established by this checkpoint. The outcome is a mathematically explicit distinction between quotient holonomy, geodesic curvature and axial residual, with predictive exact composition algorithms.

No repository publication was performed.

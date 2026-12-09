# IAM: exact geometric transport, curvature and signed quantum-style readouts
2026-12-08 — continuation of the exact curve geometry investigation.

## Scope and native geometry

This is a mathematical carrier/observation audit, not a derivation of physical
quantum probabilities, dynamics, nonlocality or a general quantum computer.
It investigates exactly how curvature-related quadratic strings, signed
quaternion phases, and squared overlaps relate on the native carrier.

The standalone probe independently enumerates the 120 unit icosians in
doubled golden coordinates and constructs four 30-position orbits of
T(q)=g5 q g6, where

    g5 = (-phi,0,1,phi-1)/2,
    g6 = (1,1,1,1)/2,
    phi^2 = phi+1.

The native unit norm is given by the geometry; no floating-point or length
renormalization is used in the tests. Orbit numbers 0..3 are sorted geometry
orbits, not a claim about external viewer labels. All elimination uses exact
rational golden pairs. No repository changes.

## Signed and quadratic recurrence theorem

The linear map T has two real rotation planes with angles alpha+beta and
alpha-beta, where cos(alpha)=-phi/2, cos(beta)=1/2. Their characteristic factors
give

    P1(E)=E^4+phi E^3+phi E^2+phi E+1.

The symmetric square has a repeated invariant mode and four conjugate pairs
at twice the plane angles and their sums/differences. The annihilator is

    P2(E)=(E^3-1)(E^6+phi E^3+1)
         =E^9+(phi-1)E^6+(1-phi)E^3-1.

The exact probe verifies P1 on all vertex trajectories and P2 on all ten
quadratic coordinates at every tick. Linear vertex span has rank 4; global
quadratic vertex span rank 10, so these checks also verify the operator identity
on the full respective representations. Each single orbit has linear
trajectory rank 4 and quadratic trajectory rank 9. The global quadratic
representation is 10-dimensional; the second invariant direction does not
increase the minimal-polynomial degree.

Every fixed quadratic observation F_n of a transported quaternion follows P2.
For the comparative string G_n=F_(n+3)-F_n,

    G_(n+6)=-phi G_(n+3)-G_n.

This is a second-order native golden recurrence in the three-tick phase
classes. P1 is reciprocal and P2 anti-reciprocal; reverse-time strings obey
the same recurrences. T^15 q=-q and T^30 q=q. Quadratic states return at 15.
Nonlinear curvature itself need not obey P2: for a suitable ellipse embedding,
its quadratic denominator does, and curvature squared is a nonlinear readout.

## Two complementary adjoint readouts

Take A=imag(g5), B=imag(g6). Define U=q B qbar and V=qbar A q.

Directly:
    U(Tq)=g5 U(q) g5bar,
    V(Tq)=g6bar V(q) g6.

All four clocks have periods 30 (carrier), 15 (full quadratic tensor),
5 (U), 3 (V), 15 (joint U,V). The joint fibers over all 120 vertices are
exactly 60 sets of size two, each {q,-q}.

Reconstruction is stronger than counting. For the rotation R_q:x->q x qbar,

    R_q B=U, R_q V=A, R_q(B cross V)=U cross A.

The three inputs form a basis if its determinant is nonzero. The probe uses
doubled coordinates for both axis vectors; in that coordinate convention,
the Gram determinant ||B cross V||^2 is exactly 4 on 60 nodes and
8-4 phi=4 phi^(-2) on 60 nodes. Each has golden field norm 16.
These nonzero values prove invertibility in the exact field. Because their
norms are powers of two, their residues are units throughout the golden
quadratic ring modulo every odd prime, even at the ramified prime. This
extends the algebraic reconstruction (conditional on valid native reductions)
without requiring field splitting or normalized axes.

The full rotation is reconstructed using a reciprocal basis, then the ten
entries q_i q_j are recovered from R_q by standard quaternion product
identities. No square roots or sign choices required. The residual q -> -q is
necessarily invisible in the quadratic tensor.

For example, in actual unit quaternion coordinates
4 q0^2=1+tr(R), 4 qi^2=1+2 Rii-tr(R), 4 qi qj=Rij+Rji for i,j>=1 distinct,
and 4 q0 qi=R_kj-R_jk for cyclic i,j,k. These were checked explicitly.

Twenty odd prime characteristics and 29 residue-field realizations were tested,
including p=3, p=5, split roots and inert fields. All retained 120 distinct
vertices, 60 joint classes, two states per class, zero singular reconstruction
Gram determinants. The full golden quotient rings were also checked directly
at all 20 characteristics. At p=5 the full ring is nonreduced; the separate
field-realization test uses the repeated-root residue field.

## Signed quantum-style overlaps

For unit real quaternions q,r and nonzero pure-imaginary B, let
d=q dot r and e=(qB) dot r, and U(q)=qBqbar. Exact identity:

    2(||B||^2 d^2+e^2)=||B||^2+U(q) dot U(r).

Dividing by 2||B||^2, when it is nonzero, yields the usual squared complex
overlap for the compatible right complex structure. The left analogue uses A,
e=(Aq) dot r and V. This is an algebraic squared-overlap identity, not a physical
Born-rule postulate or a proof of the full measurement law. The two choices
of complex structure are distinct, not two measurements in a single fixed
qubit structure.

The cross-multiplied identities hold without normalizing A or B. In modular
characteristic 3 or 5 the individual axis norm may be zero or a nonunit, so
the corresponding divided readout need not be defined. Joint rotation
reconstruction uses the different Gram determinant and remains invertible.

Both d and the antisymmetric e remain invariant under a synchronized native
clock tick. Signed quaternion comparisons transport on complementary adjoint
channels. One antipodal shift reverses the signed comparison, while squared
overlaps discard its sign. The exact polarization identity
||q+r||^2-||q-r||^2=4(q dot r) makes relative sign visible to an interference
comparison. Simultaneously negating both inputs leaves that comparison
unchanged.

## Completed audit

| Test | Checks |
|---|---:|
| Linear recurrence entries | 480/480 |
| Quadratic recurrence entries | 1200/1200 |
| Reverse recurrence entries | 1680/1680 |
| Third-tick difference string entries | 1200/1200 |
| Adjoint readout transport | 240/240 |
| Squared-overlap identities, both axes | 28800/28800 |
| Signed relative quaternion transports, both axes | 28800/28800 |
| Signed antipodal/interference checks | 14400/14400 |
| Joint rotation-basis reconstruction | 360/360 |
| Joint quadratic-tensor reconstruction | 1200/1200 |
| Golden quotient rings, 20 odd characteristics | 20/20 |
| Residue field realizations | 29/29 |

Host runtime approximately 1.63 s; individual check categories overlap and are
not independent statistical trials. No silicon resource/performance claims.
The actual result JSON and complete source are included.

## Reproduction

Run Python 3.12+ (standard library only):
    python iam_quantum_geometry.py

The standalone script writes iam_quantum_geometry_results.json.

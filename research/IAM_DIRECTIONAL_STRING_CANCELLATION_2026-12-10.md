# IAM directional string cancellation
2026-12-10. Extension of the mixed-string termination frontier. Existing IAM clocks and carrier definitions unchanged. Exact arithmetic reference, not a hardware benchmark.

## Identities and native directional conditions

For Hamilton quaternion strings A=a+u, B=b+v over Z[phi], with scalar parts a,b and vector parts u,v:
S=AB+BA=2(ab-u dot v + a v + b u).
K=AB-BA=2(u cross v).
S+K=2AB. No division required to carry S and K as scaled projections. For fixed pure quaternion directions U,V with central strings P,Q, S(UP,VQ)=-2(U dot V)PQ and K(UP,VQ)=2(U cross V)PQ. Hence exact orthogonality cancels the entire symmetric branch; exact collinearity cancels the entire antisymmetric branch. For mixed inputs the scalar-vector terms must be retained. A zero branch does not imply zero ordered product. The identities follow by expansion of the Hamilton multiplication table.

For unit icosian vertices q,r, Re(qbar*r)=q dot r and qbar*r+rbar*q=2(q dot r). Thus the relative quaternion qbar*r is pure precisely for an orthogonal vertex pair. In the exact enumeration the coordinates are doubled; the corresponding raw products are scaled by four, which does not affect zero tests. Do not confuse arbitrary orthogonal 4D vertices with two pure 3D vector directions.

## Golden and Hamilton conjugation

Golden sigma(a+b phi)=(a+b)-b phi is a multiplicative automorphism of the coefficient ring. Hamilton bar is an anti-automorphism; it preserves symmetric interactions and reverses antisymmetric interactions when both operands are conjugated. The two operations commute. Simultaneous golden conjugation preserves exact zero dot products; conjugating just one operand need not. Witness U=(phi,1,0), V=(1,-phi,0): U dot V=0 while U dot sigma(V)=2phi-1. Trace z+sigma(z)=2a+b, anti-trace z-sigma(z)=b(2phi-1). These are integral scaled projections; division by two not assumed.

## Early branch termination

Use the established four-direction Newton string basis. For each coefficient pair (A_alpha,B_beta), compute S or K directly. If the coefficient interaction is zero, skip all its binomial overlap children before constructing them. Otherwise emit exactly the same overlap weights as the prior string product engine. Different surviving pairs may cancel in the final sum; normalize then compute the maximal nonzero frontier. Translation commutes with both interactions because it acts on the common polynomial argument; previously proved frontier evolution is reversible. No claim of a universal reduction or an actual carrier instruction schedule.

## Executed tests

Deterministic Python reference seed 20261210; reused prior coupled product and termination modules, and exact 600-cell vertex generator. Input golden coefficients 32,128,512,2048 bits. Sixteen cases, four each: dense degree-three scalar strings on orthogonal directions U,V; parallel U,U; degree-three directed string plus degree-one scalar component against orthogonal degree-three string; unstructured degree-two quaternion control. For each, compare both interactions to full AB and BA, verify reconstruction 2AB, golden and Hamilton conjugation, independent pointwise evaluation and translated/reversed frontier evolution.

Per coefficient width: orthogonal symmetric branch zero, antisymmetric order 6; parallel symmetric order 6, antisymmetric zero; mixed symmetric order 4, antisymmetric order 6; unstructured both order 4. In the mixed symmetric case 1050 of 1225 coefficient pairs terminate, 2160 of 2395 overlap contributions skipped (90.19%), 235 emitted. Unstructured controls prune zero pairs. Across both interactions and all 16 cases: 31200 coefficient pair checks, 14000 zero pairs, 32360 emitted overlap contributions, 27800 skipped (46.21%). These counts exclude cost of forming coefficient interactions, not end-to-end speedup. 384 point checks, 64 conjugation checks, 32 translation checks, 32 reverse checks, 1000 golden trace tests, no assertion failure.

Carrier census: all 14400 ordered vertex pairs satisfied relative quaternion identity; 3600 orthogonal ordered pairs. All 900 ordered pairs of the 30 pure directions: 120 symmetric-zero, 60 antisymmetric-zero, 720 both nonzero, none both zero. Includes equal and antipodal directions. CPU wall 4.4247 s for full test, not an IAM hardware measurement.

Reference source IAM_directional_string_cancellation.py and raw output IAM_directional_string_cancellation_results.txt supplied separately. No preexisting repository file modified. Numbered atlas alignment and physical execution not asserted.

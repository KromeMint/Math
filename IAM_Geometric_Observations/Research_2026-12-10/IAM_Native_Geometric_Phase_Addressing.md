# Native clock-and-phase addressing — Checkpoint XI

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Builds on [invariant intersections and H30 clocks](IAM_Native_Invariant_Intersections_H30_Clocks.md) and [native inverse-angle phase recovery](IAM_Native_Inverse_Angle_Phase_Recovery.md). Existing files and licensing unchanged.

## 1. Scope and conventions

The native unit carrier is the 120 vertices of the 600-cell, with T(q)=g5 q g6, g5=(-phi+j+(phi-1)k)/2, g6=(1+i+j+k)/2. The four 30-orbit representatives selected in Checkpoint X are -1,-i,-j,-k. These are explicit coordinate anchors, not an asserted mapping to an external node-numbering convention. Set a=j+(phi-1)k, b=i+j+k, K(q)=a q b. Write chi(q)=<q,K(q)> in unit coordinates. The exact clock membership invariant takes the four values -phi, phi, phi-2, 2-phi respectively. Each orbit has 30 distinct states, with T^15=-I and T^30=I.

The implementation takes exact native coordinates, represented as doubled quaternions in Z[phi]. Its dot product on doubled coordinates is four times the unit-coordinate inner product. It is not a general detector of membership for arbitrary noisy or off-carrier inputs. No address array of 120 vertices or orbit lookup table is used in the decoder. Four fixed anchor formulas and exact phase-comparison constants are part of the coordinate convention.

## 2. Complementary observations of the same state

For unit quaternions define U(q)=q b qbar, V(q)=qbar a q. Both are pure. The axes commute with their corresponding generators. For q=T^n r,

    U(q)=g5^n U(r) g5^(-n)
    V(q)=g6^(-n) V(r) g6^n.

The left adjoint rotates around a by 8pi/5 per tick, equivalent to -2pi/5. The right adjoint rotates around b by -2pi/3 per tick. Thus the two observations carry n modulo 5 and n modulo 3, respectively. Both lose the antipodal sign. Neither requires a transcendental evaluation to classify its discrete phase.

For a nonzero pure axis w and pure observations u,v with the same axial component and transverse radius, define

    B=||w||² ||u||²-(w dot u)²
    C=||w||² (u dot v)-(w dot u)(w dot v)
    s=sign(w dot (u cross v)).

When B>0, C/B is the cosine of the oriented transverse angle. This follows from orthogonal projection onto the plane normal to w; the triple product gives the orientation. The executable computes all three comparisons in the native golden ring, without division or unit-axis normalization. The quaternion product u v has imaginary part u cross v. With doubled q the two adjoints returned by the code have a common factor of four, which cancels from the comparisons. The exact tests show B>0 for both observations on all four native clocks; by rotation invariance it holds for every relative anchor within each clock.

The fivefold classifier uses the known cosines and orientation:

    residue    comparison       s
    0          C=B              0
    1          2C=(phi-1)B      -
    2          2C=-phi B        -
    3          2C=-phi B        +
    4          2C=(phi-1)B      +

The threefold classifier:

    residue    comparison       s
    0          C=B              0
    1          2C=-B            -
    2          2C=-B            +

These are fixed geometric relations, not a stored table of vertex addresses or a sequential search.

## 3. Combine the fivefold, threefold and antipodal observations

Let f=n mod 5 and t=n mod 3 be the decoded residues. Since 6=1 mod 5 and 0 mod 3, and 10=0 mod 5 and 1 mod 3,

    n0=(6f+10t) mod 15.

The remaining possibilities are n0 or n0+15. Construct p=T^n0 r by binary quaternion exponentiation, reducing the two exponents modulo 5 and 6. Then q=p or -p. The exact sign of <p,q> distinguishes the two, since for unit inputs this inner product is +1 or -1. With doubled coordinates it is +4 or -4. The code requires one of these values. It does not try the 30 possible states. Return n=n0+15 if the comparison is negative, otherwise n=n0.

The absolute decoder first determines the clock from chi and takes its explicit coordinate anchor. The relative decoder accepts any exact native r,q on the same clock, without assigning an absolute tick first. Cross-clock requests are rejected. The forward map T^n r reduces signed BigInt indices modulo 30 and uses only bounded exponentiation of the two generators. This is a fixed-size native addressing procedure for the 120-state carrier, not a complexity result for arbitrary groups or growing discrete logarithm problems.

## 4. Continuous master phase from the two harmonic planes

Let u=sqrt(3-phi), v=sqrt(3), c=uv. Define J=K/c and P_±=(I±J)/2. Let L=L_a/u be the normalized left complex structure, L²=-I. On the P_plus plane, normalized right multiplication R_b/v equals -L; on P_minus it equals L, because J=L R_b/v. The chosen continuous generator H=12L+5R_b/v therefore acts as 7L and 17L on the two planes.

For reference r and target q on the same continuous clock, define W_±=c r±K(r)=2c P_± r. The oriented phase observations are complex numbers

    z_± = [u <W_±,q> + i <a W_±,q>] / [u <W_±,r>].

The nonzero plane radii on each native reference clock ensure the denominator is nonzero. Orthogonality of the planes and <L P_±r,P_±r>=0 imply that q=exp(theta H)r gives z_plus=exp(7i theta), z_minus=exp(17i theta). Both have unit modulus. The identities hold also using doubled coordinates for r,q, since the common factor cancels.

The Bezout relationship 5*7-2*17=1 gives the master phase

    z=z_plus^5 conjugate(z_minus)^2=exp(i theta).

There is no need to calculate individual angles first. This gives theta modulo 2pi, not the winding count of an unwrapped path. The formula does not produce a physical time without the specified phase convention. If only one plane has nonzero radius, this two-plane formula is not defined.

A useful compatibility condition on a pair of unit-modulus observations is

    z_plus^17 = z_minus^7.

It is necessary for a common master phase. It is also sufficient: for z=z_plus^5 z_minus^(-2), z^7=z_plus (z_plus^17/z_minus^7)^2=z_plus and z^17=z_minus (z_plus^17/z_minus^7)^5=z_minus. Thus the one-parameter curve on the two-plane torus is characterized by the phase relation, not merely by its two squared radii. This compatibility result is an algebraic derivation; a separate test of deliberately incompatible continuous points was not run.

## 5. Exact harmonic observation audit in the native radical extension

The discrete decoder uses Z[phi] only. To independently evaluate the complementary-plane formula, the second executable uses the explicit ordered-positive radical extension generated by u and v with u²=3-phi and v²=3. Every expression is carried on the basis 1,u,v,uv with golden coefficient pairs. Multiplication uses these two square relations. All comparisons in this audit are exact coefficient identities after clearing denominators. No numerical sine, cosine, pi, square root, or angle is supplied. This is a declared algebraic extension of the native ring, not a claim that u or v is itself a golden integer or a physically implemented new carrier.

For the generator angles alpha5=4pi/5 and alpha6=pi/3, their unit complex representations are

    E5=(-phi+i u)/2, E6=(1+i v)/2.

At every exact native state the code constructs both phase observations from W_± and the actual quaternion q. It independently checks z_plus=E5^n conjugate(E6)^n and z_minus=E5^n E6^n, reducing the generator exponents by their known orders. It verifies unit modulus by cross multiplication. It then constructs the Bezout master phase from the observed values, comparing it exactly to (E5^3 conjugate(E6)^7)^n. The base is exp(i pi/15), because 3 alpha5-7 alpha6=pi/15. This comparison uses the recovered integer n and exact algebraic powers, not a supplied trigonometric value or a precomputed phase table.

## 6. Executed tests and reproduction

Run with Node.js in the directory containing golden_native_differential.js:

    node golden_native_phase_address.js
    node golden_native_phase_planes.js

The arithmetic dependency was fetched directly from GitHub at a6d8b1032e56b55ed378b057ed00978c6d2c796e. For the second test, the new decoder was fetched at 45eb1f18f257fd8fac3de505870f658b24f79f6a. Node-specific module footers were omitted only when evaluating the function definitions in the research environment. Both new source files were serialized from the actually executed functions. The tests do not use floating-point real arithmetic.

Decoder audit:
- 120/120 absolute clock-and-tick decodes and exact forward reconstructions, enumerated against independently iterated T orbits.
- 3,600/3,600 ordered same-clock relative decodes and exact reconstructions (4*30*30), including equal states.
- 120/120 antipodal offset checks.
- 240/240 large signed index checks using +/- (30*2^1024+n).
- 240/240 nonzero transverse observation checks, two per vertex.
- 10,800/10,800 ordered cross-clock requests rejected (120²-3600).
- All 120 enumerated states distinct, covered once, and all four clock returns verified.

Complementary-plane audit:
- 240/240 exact phase identities, both 7 and 17 modes for every vertex.
- 240/240 exact unit-complex norm identities.
- 120/120 exact master-phase reconstructions.

The exhaustive finite tests support the discrete decoder; the commutation, projection and integer residue identities give the mathematical proof under the stated domain. Continuous harmonic formulas are established by the projector algebra, but fractional-tick numerical evaluation and actual-rate length/curvature enclosures were not separately tested in this checkpoint. The tests are software, not physical pentlet execution. The program counts checks rather than measuring speed or hardware cost.

## 7. Next

Use the master-phase compatibility condition as a geometric constraint for fractional phase transport. Investigate a certified interval decoder that distinguishes a nearby native vertex from an off-carrier point, and preserve ambiguity rather than selecting a tick when uncertainty crosses a boundary. Apply the phase operators across independent orthogonal fiber indices and the four clock families of other orientations. No inference about arbitrary-group addressing, security, or computational complexity is made from this finite carrier result.

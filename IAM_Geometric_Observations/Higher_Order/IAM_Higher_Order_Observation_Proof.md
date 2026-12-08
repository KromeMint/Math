# IAM: higher-order native observations and exact address selectors

## Scope
A finite algebraic audit of the native unit-quaternion 600-cell carrier V (120 points), with φ² = φ + 1. This extends the native geometric transport and quadratic adjoint observation construction, not the factorization program. All arithmetic in the exact audit is in Z[φ], using doubled coordinates. No external repository is modified; this is a standalone reproducible calculation. Nothing here assumes a physical quantum model or demonstrates computational speedup.

## 1. Carrier and clock
The doubled-coordinate vertices are the eight signed coordinate-axis vectors of length 2, the sixteen sign choices of (1,1,1,1), and the ninety-six independently signed even permutations of (0,1,φ,φ−1). Divide each by 2 to obtain a unit quaternion. Quaternion multiplication closes on this set.

Use
- g5 = (−φ,0,1,φ−1)/2,
- g6 = (1,1,1,1)/2,
- T(q) = g5 q g6.

T has eigenphase exponents {7,13,17,23} modulo 30, i.e. eigenvalues exp(2π i k/30) for these k. Indeed its left and right quaternion angles are 4π/5 and π/3, and the 4D rotation angles are their sum and difference, up to sign. T^15 = −I and T^30 = I. The vertex set splits into four 30-tick clocks.

For homogeneous degree d, observe all coordinate monomials of total degree d, in doubled coordinates. Their number is binomial(d+3,3). A homogeneous observation has antipodal parity (−1)^d. Its possible clock phases are repeated sums of the four native eigenphase exponents. Let E denote a one-tick forward shift. The exact minimal common annihilators for these homogeneous observation spaces on each clock are:

- d = 0: E − 1.
- d = 1: E^4 + φ E^3 + φ E^2 + φ E + 1.
- d = 2: (E^3 − 1)(E^6 + φ E^3 + 1).
- d = 3: E^12 − E^9 + E^6 − E^3 + 1 = (E^15 + 1)/(E^3 + 1).
- even d ≥ 4: E^15 − 1.
- odd d ≥ 5: E^15 + 1.

The phase supports at degrees 0 through 3 are respectively {0}, {7,13,17,23}, {0,4,6,10,14,16,20,24,26}, and {1,3,7,9,11,13,17,19,21,23,27,29}. At d = 4 and 5 the supports fill all even and all odd residues respectively; adding one native odd exponent preserves completeness in the opposite parity for every subsequent degree.

## 2. Observation rank certificates

| d | Monomials | Rank per clock | Global rank |
|---:|---:|---:|---:|
|0|1|1|1|
|1|4|4|4|
|2|10|9|10|
|3|20|12|20|
|4|35|15|35|
|5|56|15|56|
|6|84|15|60|
|7|120|15|60|
|8|165|15|60|
|9|220|15|60|

The code verifies the annihilator exactly at every tick, for every homogeneous monomial, over all four clocks (85,800 individual identities). For each row in the table the lower bound is independently certified by modular elimination over both embeddings of φ into F61 and F151. A nonzero modular minor is a nonzero characteristic-zero minor, because all entries lie in Z[φ]. Upper bounds follow from monomial count, parity, and the exact annihilator. These matching bounds prove the displayed ranks over Q(φ), and also over R or C.

The even and odd subspaces intersect only at zero in characteristic zero. Since the norm is fixed, lower degrees of the same parity are contained in larger homogeneous spaces (homogenization by powers of the norm).

| Mixed degrees | Rank per clock | Global rank |
|---|---:|---:|
|2 + 3|21|30|
|4 + 5|30|91|
|6 + 7|30|120|

Thus degree ≤5 spans all functions on any one clock; degree ≤7 spans all functions on the full 120-point carrier. These are distinct thresholds. Full rank at the respective parity persists at every larger degree of that parity by homogenization. The quadratic tensors may already distinguish all pairs; rank measures the dimension of the linear space of scalar readouts, not the number of different points that can be told apart.

## 3. Explicit native selectors (characteristic zero)

For arbitrary reference vertex r and running vertex q write 2 r̄q = (x,v) with scalar x and three-vector v. Then x² + v·v = 4. Let N be the twelve doubled imaginary parts of vertices with doubled scalar φ (the nearest-neighbor shell of the identity). Define
    J6(v) = Σ_{b∈N} (v·b)^6.

The even pair selector and odd signed selector are

    P_r(q) = [2560 + 960 x² − 3600 x⁴ + 1100 x⁶ − (3+4φ) J6(v)] / 19200,
    S_r(q) = x (x⁶ − 4x⁴ + 4x² − 1) / 30.

P_r is 1 on {r,−r} and 0 elsewhere. S_r is +1 at r, −1 at −r, and 0 elsewhere. The polynomial signed selector follows directly from the exact shell values: x² is one of 0, 1, φ², φ^−2, 4, and u³−4u²+4u−1 = (u−1)(u−φ²)(u−φ^−2). At x=±2 the numerator is ±30.

For the pair selector the following exact shell table supplies a direct verification by substitution:

| x² | Number of vertices | J6(v) |
|---|---:|---|
|0|30|3584−2048φ|
|1|40|1428−816φ|
|1+φ|24|3380−2080φ|
|2−φ|24|260|
|4|2|0|

The entries are finitely enumerated by the doubled-coordinate construction, using integer golden arithmetic. The numerator of P vanishes in every noncentral shell and equals 19200 in the central pair. The numerator of S vanishes off the central pair. Group closure makes the same identities hold about every reference vertex. Homogenize P to degree six, S to degree seven by multiplying lower-degree monomials by the required powers of (x²+v·v)/4.

The single-vertex selector is
    D_r(q) = (P_r(q) + S_r(q))/2 = δ_{r,q}.

Every function f: V → Q(φ) has the exact native polynomial representation
    f(q) = Σ_{r∈V} f(r) D_r(q).
The same construction works with any larger characteristic-zero coefficient field.

The audit checks P, S and D at all 14,400 ordered pairs (43,200 identities). No division or floating-point tolerance is required for the verification: use the integer numerator identities 19200P, 30S, and 38400D.

Minimality: the even degree-four space has dimension 35 < 60, and the odd degree-five space has dimension 56 < 60. If a lower-degree pair selector or signed selector existed at even one reference vertex, left translation, a linear change of quaternion coordinates, would produce all 60 independent parity selectors, contradicting these dimensions. Thus the respective least degrees are exactly six and seven; the least degree of a single-vertex selector is seven.

## 4. The special characteristic-five geometry

The rational selector denominators are divisible only by 2, 3, and 5. For every prime p > 5, the identities reduce directly modulo p in the full ring Fp[φ]/(φ²−φ−1), so the complete address-selector construction survives outright. The test census verifies ranks through degree nine in seventeen additional odd-prime residue fields (p=3,5,7,11,13,19,23,29,31,37,41,43, using both roots when split).

All tested residue-field ranks match characteristic zero except in characteristic 5, where φ²−φ−1=(φ−3)². In the residue field F5 with φ=3, the 120 distinct doubled native coordinates exhaust the entire norm-four quadric
    Q = {x∈F5⁴ : Σ x_i² = 4}.

| Degree | Characteristic-zero global rank | F5 residue global rank |
|---|---:|---:|
|4|35|35|
|5|56|52|
|6|60|59|
|7|60|60|
|8|60|60|

The degree-five defect is accounted for exactly by four independent Frobenius identities:
    x_i^5 − x_i (Σ_j x_j² / 4)^2 = 0, i=1,2,3,4.
The script verifies them at every quadric point and checks independence in the 56-dimensional coefficient space. Rank 52 makes them a basis for the degree-five evaluation kernel.

The sextic obstruction is different: every sextic homogeneous monomial sums to zero over the 60 antipodal representatives in F5. The even sextic image has rank 59, so it is exactly the hyperplane of even readouts whose sum over the pairs vanishes. A Kronecker pair selector sums to one, hence cannot be sextic even over the residue field. Consequently no sextic pair selector exists over the full ramified ring either (reduction would give one).

To avoid treating nilpotent nonzero elements as invertible, the second script solves interpolation in the full ring Fp[φ]/(φ²−φ−1), accepting only unit pivots. At p=3 it finds a ten-term even degree-six selector and an eight-term odd degree-seven selector. At p=5 it finds a fourteen-term even degree-eight selector and a nine-term odd degree-seven selector. Coefficients in the JSON are pairs (a,b) meaning a+bφ modulo p, and exponents refer to doubled relative coordinates. Each full-ring combined selector is checked on all 14,400 ordered vertex pairs. In particular the minimal full-ring even selector degree at characteristic five is eight, whereas the odd degree remains seven. This conclusion is not based merely on treating φ as 3 in the ramified ring.

For p=3, minimality follows from the dimensions at degrees four and five. For p=5, the lower-degree obstructions follow from the residue-field ranks and sextic codimension-one image. No assertion is made about characteristic two, where parity separation and doubled-coordinate normalization change.

## 5. Interpretation for geometric transport
The native T clock supplies a 30-dimensional phase observation space (15 even, 15 odd). Quartic/quintic observations exhaust it; sextic/septic observations exhaust the full four-clock carrier space, including arbitrary address-dependent readouts. Characteristic five shifts one such geometric closure threshold exactly, in a way related to the golden polynomial's discriminant. The results are finite geometric and algebraic statements. They do not by themselves confer additional physical states, establish a quantum dynamical law, or prove a computational advantage. The selectors do offer explicit test functions for later transport or curvature experiments.

## 6. Reproduction
Python 3; standard library only. Run:
    python iam_higher_observations.py
    python small_characteristic_selectors.py

Both scripts use native_geometry.py; its golden arithmetic keeps pairs of integer coefficients rather than floating-point values. The first generates higher_observations_results.json; the second generates small_characteristic_results.json. Captured logs are included. Initial measured runtimes in this workspace were 5.156 s and 1.099 s respectively; these are reproducibility timings, not computational-complexity claims.

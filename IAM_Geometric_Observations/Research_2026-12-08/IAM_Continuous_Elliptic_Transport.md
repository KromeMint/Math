# IAM — Continuous elliptic transport: phase lifts, exact curvature and seven-observation area

## 1. Scope and assumptions

This checkpoint extends the higher-order native observation audit (Math repository, IAM_Geometric_Observations/Higher_Order, commit 03b59631a5bc0575be1f8aacf78709e87864fa47). It is a mathematical study of the 120-vertex 600-cell carrier and its four H30 clocks. The continuous lift is a specific, stated choice: preserve the native left/right axes and use their principal quaternion angles. Integer tick data alone would not uniquely determine a continuous lift, and a different logarithm of the 4D rotation could yield other unwrapped frequencies.

We study fixed invertible real linear deformations of the continuous carrier, including scale, ellipticity, shear, and changes of basis. No arbitrary nonlinear or time-dependent deformation is assumed. This calculation does not introduce novel physical laws or establish a quantum dynamical model.

Use φ²=φ+1, native unit generators
    g5 = (−φ,0,1,φ−1)/2,
    g6 = (1,1,1,1)/2,
and T(q)=g5 q g6. Let a,b be the unit directions of their imaginary parts. Write θ=2πt/30 and define
    q(θ)=exp(12θ a) q0 exp(5θ b).
Then q(2πn/30)=T^n(q0) for every integer n, since the generator angles are 4π/5 and π/3.

## 2. Continuous two-plane structure and nondegeneracy

Let A and B be the doubled imaginary parts of g5 and g6. Their squared norms are 3−φ and 3, respectively. The operator K(q)=a q b is a symmetric orthogonal involution; its two eigenspaces have dimension two. On K=−1, the two complex structures agree and the generator H=12 L_a+5 R_b has rotation rate 17; on K=+1, they oppose and the rate is 7. H is skew-adjoint in the undeformed Euclidean metric.

For doubled native coordinates Q=2q, compute
    u = Q · (A Q B),
    D = ||A||² ||B||² = 9−3φ.
Then
    r² = (1−u/(4√D))/2,
    s² = (1+u/(4√D))/2,
where r is the radius of the frequency-17 plane and s the radius of the frequency-7 plane. The four clocks have u=−4φ, +4φ, 8−4φ, −8+4φ in the deterministic enumeration used by the accompanying code. These are exact golden evaluations constant on each native clock. Their nondegeneracy numerators 16D−u² are 128−64φ for the first two and 64 for the others, strictly positive, so both eigenplanes occur on every clock. These clock indices are not a claim about the user's independently named node-order arrays.

For each anchor there are orthonormal plane bases e1,e2,e3,e4, with phases chosen relative to that anchor, such that
    q(θ)=r(e1 cos17θ+e2 sin17θ)+s(e3 cos7θ+e4 sin7θ).
In particular q(θ+π)=−q(θ). All homogeneous polynomial observations retain antipodal parity (−1)^degree between ticks, not merely at the sampled antipodes.

For any fixed invertible L, gamma=Lq; the induced coordinate change on the homogeneous degree-d polynomial space is invertible, hence neither continuous nor discrete observation ranks change. Native selectors on the deformed vertices can be transported by composing with L^{-1}. They remain exact Kronecker selectors on those vertices, not necessarily cardinal or nonnegative observations throughout the continuum.

## 3. The phase fold and how to lift it

On the natural continuous lift the signed linear frequencies are ±7,±17. On integer ticks they reduce modulo 30 to ±7,±13. Higher-degree frequency sets F_d satisfy
    F_0={0}; F_{d+1}=F_d+{−17,−7,7,17}.
Equivalently a frequency is 17a+7b with integers |a|+|b|≤d and a+b congruent to d modulo 2.

There are (d+1)^2 distinct such integer pairs. A collision between two pairs requires their difference to be a nonzero multiple of (7,−17), of Manhattan length at least 24. Thus for d≤11 each pair gives a distinct frequency. At d=12 the first continuous collisions occur. Because both eigenplanes are nonzero on each clock, each available frequency is realized by some complex monomial in an eigenbasis, and the frequency count equals the dimension of the continuous polynomial observation space on a clock. Restriction to native ticks folds frequencies modulo 30.

Example: degree three contains 21 and 51, which have exactly the same integer-tick phase and differ between ticks. Quartic and quintic observation closure of the finite 30-tick clock is not full continuous-mode closure.

| d | Continuous | Native tick modes | Minimum aligned uniform sample count | Minimum full-clock staggered sample count |
|---:|---:|---:|---:|---:|
|0|1|1|30|30|
|1|4|4|30|30|
|2|9|9|30|30|
|3|16|12|60|60|
|4|25|15|60|60|
|5|36|15|180|120|
|6|49|15|210|180|
|7|64|15|210|180|
|8|81|15|210|180|
|9|100|15|240|240|
|10|121|15|360|360|
|11|144|15|360|360|
|12|161|15|390|390|

The uniform column restricts sampling to a full grid of size 30M, containing all native ticks. Its minimum is found by the exact criterion that distinct true frequencies remain distinct modulo 30M. It is not a lower bound for arbitrary nonequispaced samples.

For staggered sampling, let m be the largest alias class size modulo 30. Pick the smallest M for which the grid of size 30M is alias-free; use m whole native clocks offset by j/M tick, j=0,...,m−1. At each residue, a 30-point DFT gives one sum per offset, and the sums form a Vandermonde system with distinct nodes exp(2πi f/(30M)). At least m offsets are necessary to resolve the largest class in this whole-clock design; this m-offset construction attains that lower bound. For degree five the four offsets 0,1/6,2/6,3/6 resolve all 36 modes; uniformly taking every quarter tick would still alias, so aligned uniform sampling needs 180 rather than 120 positions. For degree six use six offsets j/7, giving 180 observations rather than the full 210-node grid.

Exact audits: for each degree through 12 the alias block matrices are checked in a suitable finite field containing a primitive (30M)-th root of unity. Degrees 0 through 8 additionally evaluate all homogeneous monomials directly at native and staggered sample positions across all four clocks, before and after the common invertible shear/scale L(w,x,y,z)=(2w+x,x,φy,z). Each of these degrees has 120 direct tick matches and 16 observation-rank checks. The field embeddings are explicitly built from the chosen root and the exact golden generator relation; tests use modular elimination, not a tolerance-dependent floating-point SVD. These provide nonzero-minor certificates for the corresponding characteristic-zero cyclotomic rank statements.

## 4. Exact curvature via thirteen samples

Let v=gamma'=LHq and a2=gamma''=LH²q (derivatives in θ). Set
    S(θ)=v·v,
    N(θ)=S(a2·a2)−(v·a2)²=||v∧a2||²,
    κ²(θ)=N(θ)/S(θ)³.
The speed S is quadratic in q. Since L is invertible and the native H has no zero eigenvalue, S is strictly positive over the real curve; a finite-field S may be zero, which is why the exact tests reconstruct S and N separately rather than divide by S in the field.

S has at most nine modes:
    {0,±10,±14,±24,±34}.
All nine are distinct modulo 30. Hence nine consecutive native observations uniquely determine S (ordinary Vandermonde inversion).

For v∧a2, the same-eigenmode products vanish because the wedge of a vector with itself is zero. Distinct eigenmode sums can only be
    W={0,±10,±24}.
The squared norm of the wedge, N, therefore has at most the thirteen modes
    W+W={0,±10,±14,±20,±24,±34,±48},
rather than the twenty-five unrestricted quartic modes.

The only collisions modulo 30 in this set are the pairs (10,−20) and (−10,20). All thirteen modes are present in the tested non-isometric shear/scale on each clock, certified by nonzero coefficient reductions in F181. The native sample rank of this Fourier evaluation space is 11. Eleven consecutive native observations recover the 11 folded coefficients via an invertible Vandermonde matrix. Let z=exp(2πi/60), and put the folded coefficients of the two ambiguous groups at frequencies ±10 initially. At a half-tick k/2 for odd k, the remaining error is
    −2(c_{−20} z^{10k}+c_{20} z^{−10k}).
Two half-ticks, k=1 and k=3, therefore suffice: the residual system has determinant 4(z^−10−z^10), nonzero. The thirteen sample positions
    {0,1,...,10, 1/2, 3/2}
uniquely determine the entire thirteen-dimensional Laurent-polynomial space. This is optimal for reconstructing an arbitrary element of that Fourier space from scalar samples; it is not a lower bound when the particular curve and L are known or further constraints on coefficients are available.

Use the first nine samples for S, the full thirteen for N, and evaluate κ² anywhere S is nonzero. No numerical differentiation or quadrature is involved. Algebraic phases (including rational ticks) allow exact arithmetic in an appropriate algebraic extension, and arbitrary real phases are represented symbolically by the trigonometric/Laurent expression. The curvature magnitude is the nonnegative square root of κ². We do not claim that the rational expression κ² itself generally has finite Fourier support, or that every evaluation belongs to Q(φ).

The code verifies the reconstruction over a 180-position validation grid in F181 for the native axes and common invertible L(w,x,y,z)=(2w+x,x,φy,z). For each clock the 60-grid coefficients of S and N reconstruct all 180 positions; independently the 13-position formula for N and 9-position formula for S recover the same coefficients and every validation value, including 167 positions not in the 13-sample set (668 across four clocks). The frequency and Vandermonde arguments prove the continuous identities; this test is an independent exact algebraic check, not a claim to have numerically sampled all real phases.

### A plane-aligned elliptic deformation example

Choose semiaxis scale factors (2,1) and (φ,1) in the anchor-aligned frequency-17 and frequency-7 planes:
    gamma=(2r cos17θ, r sin17θ, φs cos7θ, s sin7θ).
Here the native undeformed κ² is constant:
    κ_native²=(17⁴r²+7⁴s²)/(17²r²+7²s²)².
The elliptically deformed κ² at θ=0 is
    (4·17⁴r²+φ²·7⁴s²)/(17²r²+7²s²)²
and at θ=π/2 is
    (17⁴r²+7⁴s²)/(4·17²r²+φ²·7²s²)².
The first strictly exceeds the second because r,s are nonzero and φ>1. This exact expression establishes variable curvature without a numerical approximation to a derivative. The JSON includes illustrative decimal comparisons, not substitutes for the symbolic expressions. This anchor-aligned example and the common original-coordinate shear used in the finite field are distinct deformation examples.

## 5. Seven native observations for oriented area

The signed area bivector of a differentiable closed curve gamma in four dimensions is
    A = (1/2) ∫_0^{2π} gamma ∧ gamma' dθ.
Its coordinate components are the oriented areas of planar coordinate projections, counted with winding multiplicity. Any fixed linear projection gives the corresponding projected oriented area. This is not the union area of a self-intersecting curve or arclength of an arbitrary curve.

F=gamma∧gamma' is quadratic in q but antisymmetry removes same-eigenmode terms, leaving only W={0,±10,±24}. For native ticks the ±10 modes have order three and ±24 modes have order five.

At reference tick zero, form
    C3 = [F(0)+F(5)+F(10)]/3,
    C5 = [F(0)+F(3)+F(6)+F(9)+F(12)]/5,
where F(t) means evaluation at θ=2πt/30 and its derivative is still with respect to θ. C3 annihilates the order-three modes and retains the order-five modes and constant. C5 annihilates order-five modes and retains order-three modes and constant. Subtracting F(0) therefore cancels all remaining nonconstant modes and gives exactly the constant Fourier coefficient:
    A = π [C3+C5−F(0)].
Only seven distinct native samples are required: 0,3,5,6,9,10,12. The coefficient of the shared sample at zero is −7/15, the nonshared order-three average coefficients are 1/3, and the nonshared order-five coefficients are 1/5. This is a signed exact quadrature on the stated Fourier space, not polygonal integration or an approximation to area. No claim is made that seven is the minimum under all possible sample schemes.

The rule holds for all fixed L, even singular L for area alone. More generally directly integrate the two-plane representation to obtain
    A=π [17r² (Le1∧Le2)+7s² (Le3∧Le4)].
For the aligned ellipse, the two projected plane areas divided by π are 34r² and 7φs². Cross-plane terms have zero integrated contribution. Exact area is π times an algebraic bivector; π is retained symbolically. The code independently verifies the seven-observation result against the 15-, 30-, and 180-position averages, in the native and deformed geometries across all four clocks (8 cases), modulo a suitable cyclotomic prime.

## 6. Parity and relation to negative transport

For the natural continuous lift, gamma(θ+π)=−gamma(θ), and the derivative and second derivative have the same sign reversal. Thus S, N, κ² and F are invariant across the half-cycle; the signed odd address channel is negated. Under fixed invertible L the homogeneous observation spaces and their phase ranks are unchanged, but Euclidean metric geometry and curvature can vary. The continuous phase aliasing is a property of sampling the chosen lift, not a loss of native address distinctions. This analysis does not assert the same formulas for a nonlinear or time-dependent deformation; such deformations may add frequencies and change the sample requirements.

The result suggests direct native evaluator primitives:
- PHASE_LIFT(d): resolve the folded homogeneous phase modes by a stated sub-tick design.
- CURVATURE_READ: exact rational curvature-square expression from nine speed observations and thirteen numerator observations (the sample sets are nested).
- AREA_BIVECTOR: seven-observation signed quadrature exploiting native three/five channels.

These are algebraic observation schemes, not demonstrated FPGA latency results; the derivative generator is used explicitly.

## 7. Reproduction

Python 3 plus NumPy (tested NumPy 2.3.5). In this folder run:
    python iam_continuous_transport.py
The code uses native_geometry.py and creates continuous_transport_results.json. The accompanying run log records the ranks, field choices, reconstruction counts, and elapsed wall time (about 1.2 seconds in the local audit). The exact calculations are independent of the earlier factorization program.

# Invariant-bearing native differential transport — Checkpoint IX

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Existing rights and licensing unchanged. Builds on [Root String differential equations](IAM_Native_Root_String_Differential_Equations.md) and [coupled differential geometry](IAM_Native_Differential_Geometry.md).

## 1. Exact polynomial invariant certification

For the autonomous field X'=F(X), a polynomial invariant I satisfies the chain-rule identity DI=grad(I) dot F. The implementation expands this polynomial in Z[phi], using phi^2=phi+1. For each occurrence of a coordinate in a monomial of I, omit that factor and multiply by the corresponding component of F. Collect monomials by sorted variable-index lists (repeated indices retain their multiplicities). Every collected coefficient must vanish exactly to certify the global polynomial identity. The identity then guarantees I(X(t))=I(X(0)) on any existing solution interval. Failure of this sufficient global test does not rule out conservation on a restricted invariant subset.

Examples verified: the polynomial Euler-type field F=(yz,-2xz,xy) conserves x^2+y^2+z^2 and x^2-z^2, but not x. The linear field F=(x,-y) conserves xy, even though it is not isometric. Conservation of an individual invariant alone does not imply nonamplification of distances between solutions.

## 2. Isometric differential Root String

For a constant real skew-symmetric matrix A, X'=AX has global flow U(t)=exp(tA). Differentiating U(t)^T U(t) gives zero, hence U(t)^T U(t)=I. Every two solutions preserve their Euclidean distance. For quaternion transport q'=a q+q b with constant pure imaginary a,b, the real four-coordinate matrix is skew-symmetric. This follows from the Hamilton multiplication signs, or from the orthogonality of left and right unit-quaternion multiplication. The code verifies the matrix transpose condition exactly before using the specialized certificate.

Given a golden center x, step h, Euclidean initial error radius delta, and order N>=1, define
    J_0=x, J_(j+1)=h A J_j,
    P_N=sum_(j=0)^N J_j/j!.
Construct the numerator H_0=x, H_j=j H_(j-1)+J_j; then H_N/N!=P_N. For exact initial x the integral Taylor remainder of U(hu)x on u in [0,1] is the integral of (1-u)^N U(hu) J_(N+1)/N!. Orthogonality gives
    ||U(h)x-P_N||_2 <= ||J_(N+1)||_2/(N+1)!.
Equivalently the truncated polynomial residual is a single highest-order term and variation of constants transports it isometrically. For an unknown exact initial state within delta of x, triangle inequality and isometry give
    delta_next <= delta + ||J_(N+1)||_2/(N+1)! + epsilon_round.
There is no amplification multiplier on the inherited Euclidean radius. No hL<1 restriction is needed. This result holds for the constant skew system, not arbitrary nonlinear norm-conserving fields or arbitrary time-dependent skew fields with the same Taylor recurrence. A large step can have a large truncation remainder; the certificate is not a guarantee of a prescribed accuracy.

Every J and H is in the native ring for A,x,h in Z[phi]. Square-root comparison on the golden grid brackets the defect: compare t^2 ((N+1)!)^2 to sum J_(N+1,i)^2. Each endpoint coordinate H_N,i/N! is rounded downward by exact comparison on phi^(-p) Z. Bound Euclidean rounding by the square root of the sum of squared coordinate rounding widths. Add outward-rounded defect and rounding bounds to the inherited radius. The code tracks the two cumulative contributions and verifies their exact sum equals the final radius for exact initial data. The earlier general solver used the infinity norm and a multiplier 1/(1-hL). Euclidean and infinity radii are not identical quantities; the Euclidean radius also bounds each coordinate, but no universal numerical improvement at fixed order and precision is asserted.

## 3. Constraint contraction without modifying the state

For a certified box X_i in [l_i,u_i] and exact invariant sum X_i^2=C>=0, square the other coordinate intervals, using zero lower bound when they cross zero. Denote those intervals [L_j,U_j]. Then
    max(0,C-sum_(j!=i) U_j) <= X_i^2 <= C-sum_(j!=i) L_j.
Take outward square-root bounds and intersect with the original coordinate interval. Where the sign is already known, use the lower magnitude to tighten the appropriate signed bound. If both signs remain possible, keep the containing interval (the feasible set may be disconnected). Iterate across coordinates. Each operation preserves all feasible points from the original box; a nonempty resulting box is not a proof that a feasible point exists. The contracted box is an additional observation enclosure; the propagated Euclidean ball is not replaced by a recentered contracted box in this implementation.

For a unit circle near (1,0), start with x in [1-w,1+w] and y in [-w,w] for 0<w<1. Exact constraint contracts the positive x coordinate to [sqrt(1-w^2),1], intersected with the initial interval. Its ideal width is
    1-sqrt(1-w^2)=w^2/(1+sqrt(1-w^2)) <= w^2.
The outward grid rounding allowance must be included in the finite implementation. The exact values zero and one are returned directly by the square-root predicate (they are not both necessarily integer multiples of phi^(-p)). With w=phi^(-8), p=96, the test's x interval width decreased from approximately 0.04257247250441637 to 0.00022657759559582404 (about 188-fold). It does not follow that all coordinate boxes contract by this factor. For the three rotating trajectories tested, the maximum coordinate width was unchanged after contraction.

## 4. Measure geometry from invariants, not traversal

For the same constant skew-symmetric A, V=AX and acceleration B=A^2 X each obey the same skew differential equation because A commutes with its own flow. Therefore the following scalars are constant:
    C=||X||^2,
    S=||AX||^2,
    Q=||A^2 X||^2.
Moreover V dot B=V^T A V=0. For S>0, the Euclidean arc length over duration t and squared curvature are exactly
    length=|t| sqrt(S),
    kappa^2=Q/S^2.
For S=0, the solution is stationary and the regular-curve curvature formula is undefined. The code returns exact golden invariants and the numerator/denominator pair for squared curvature, not a computed quotient at zero. A numerical display or output String can use the prior certified root and quotient constructors.

This eliminates the chord-versus-energy enclosure gap of Checkpoint VIII for this class: the arc length is reconstructed directly from the initial geometric invariant, no time subdivision or speed quadrature required. The result applies in the specified Euclidean coordinates, not to an arbitrary projected trajectory whose projected speed need not be constant.

## 5. Actual verification and reproducibility

Executable [golden_native_invariant_transport.js](golden_native_invariant_transport.js). Run Node.js in the directory containing golden_native_differential.js:
    node golden_native_invariant_transport.js
The previous differential module was fetched at commit a6d8b1032e56b55ed378b057ed00978c6d2c796e and executed directly. The final executed new function definitions were serialized to the committed executable. The core uses only ordered BigInt golden pairs, integer loop/index operations and exact comparison; numerical Math functions appear in the reference harness only. No hardware execution is claimed.

Executed results: 39 numerical reference comparisons (nine Euclidean endpoint comparisons and 30 coordinate comparisons after sphere contraction), 36 exact assertions (30 subset checks and six additional contraction/stationary checks), seven exact geometry assertions, four candidate polynomial-invariant tests (one deliberately false), three linear norm identities, rejection of a nonskew generator, and 120 exact doubled-coordinate vertex norm/orthogonality checks. There were 51 specialized transport steps for the three main trajectories, plus five stationary steps, eight general nonlinear steps and 24 general-solver baseline steps. Each specialized run also asserted exact additive budget identity. The numerical checks use independent analytic references and a 3e-14 tolerance to accommodate display conversion; they are not independent validation of 19-digit accuracy. The rigorous radii follow from the exact arithmetic and the Taylor remainder proof.

Three main trajectories: unit circle; q'=i q+q j; and q'=a q+q b with a=j+(phi-1)k and b=i+j+k. All start at the unit scalar anchor (or (1,0) in the plane). Base: eight steps h=phi^-6, N=12, p=64. Refined: same steps and duration, N=18, p=96. Large step: one step h=2, N=48, p=96. These native golden axes are unnormalized: their rates are not the H30 physical tick angles of Checkpoint IV. No claim of H30 endpoint recovery in this run.

All three specialized cases returned final Euclidean radii about 1.01158473168e-12 (base), 2.07681483668e-19 (refined), and 2.59601854585e-20 (large step). They coincided because the outward grid-rounded defect and rounding contributions were identical at the chosen settings. The baseline general solver infinity radii were 6.74389821120e-13 (circle), 8.85136640220e-13 (quaternion), 1.89672137190e-12 (golden axes). The new base certificate is not uniformly tighter than the old one: its norm and rounding bounds differ. The structural improvement is additive propagation and removal of the local Picard step restriction; the large-step cases demonstrate this. Changing order and precision together accounts for the refined radii. No speed benchmark was measured.

The exact speed-squared and curvature-squared invariants of the unit circle are both 1; of the two-axis unit quaternion are both 2. The golden-axis scalar-anchor speed-squared is 6+phi, curvature-squared approximately 1.10530739996437. The Euler-type nonlinear example was propagated with the prior general solver (eight phi^-8 steps, N=12, p=80); the sphere contraction only adds a valid constraint enclosure and is not a new nonamplifying nonlinear solver. Its final general infinity radius was approximately 4.20156861991e-16.

Enumerate 120 distinct doubled 600-cell coordinates (8 signed axes, 16 sign patterns of (1,1,1,1), 96 signed even permutations of (0,1,phi,phi^-1)). For all anchors verify doubled norm squared 4 and V dot A V=0. The unnormalized native golden-axis generator above gives the following exact doubled-coordinate squared-speed census:
    24+4 phi       30
    24-12 phi      30
    40-12 phi      30
    8+4 phi        30
For unit coordinates divide by four. The census is a finite exact result, not a claim that these four classes coincide with the four H30 orbit labels; the unnormalized continuous transport need not follow those discrete clocks.

Two preliminary runs failed the near-axis contraction test because its assertion omitted outward rounding and incorrectly required the upper root of 1 to equal 1 on the integer-multiple golden grid. The final version explicitly returns exact roots for 0 and 1 and includes the outward grid allowance in the contraction-width assertion. The final full run passed. No existing files were changed.

## 6. Next direction

Prove and implement nonamplifying or contracting transport for broader classes using a certified symmetric Jacobian or metric bound. Extend the constant skew method to certified interval generator coefficients: for skew A and A_hat, variation of constants bounds the extra solution error by |h| ||A-A_hat|| ||x||, with the appropriate operator norm, since both flows are isometric. This could bring the native transcendental H30 angle rates into the same certificate. Investigate invariant-guided precision control and phase-family speed/curvature classification. Physical pentlet execution remains a distinct engineering target.

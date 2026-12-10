# Native differential geometry — Checkpoint VIII

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Builds on [Root String differential equations](IAM_Native_Root_String_Differential_Equations.md) and [Golden String arc length](IAM_Native_Golden_Arc_Length.md). Existing rights and licensing unchanged.

## 1. Generate trajectory and geometric measurements in the same differential hierarchy

Let X'=F(X) be an autonomous polynomial vector field over the ordered golden ring Z[phi], phi^2=phi+1. An explicitly time-dependent polynomial field can be made autonomous by adjoining a clock. Select distinct coordinate indices I for the observed geometric trajectory gamma=(X_i)_(i in I), so auxiliary clock and measurement coordinates need not count toward length or curvature.

Augment the governing field with a squared-speed accumulator E and antisymmetric doubled swept-area accumulators W_ij:

    E'=sum_(i in I) F_i(X)^2
    W_ij'=X_i F_j(X)-X_j F_i(X), i<j in I.

Start the new accumulators at zero at each local step. These are polynomial fields in the original coordinates; they introduce no additional dependence on the accumulator variables. They enter the same binomial product and factorial Root String recurrence as the state, and the same existence tube and residual certificate validate them simultaneously. Physical time is used in these equations; the prior solver internally rescales each field by its golden step h.

The final area bivector components are A_ij=(1/2) sum W_ij. These are oriented swept areas relative to the origin, not necessarily positive enclosed areas; close an open curve by adding the chord term (gamma_end wedge gamma_start)/2 if a closed-loop area is desired. The implementation returns doubled areas to retain the native ring without a real division.

## 2. Arc length from the differential energy String

For a local step of length h>0 let C=gamma(t+h)-gamma(t), and let E be the integral of squared speed over that step, obtained by the augmented field above. The true traversal length satisfies

    ||C|| <= length <= sqrt(h E).

The first inequality is the integral triangle inequality; the second is Cauchy–Schwarz. If the solver certifies endpoint boxes and an energy enclosure [E_low,E_high], take the lower norm of the interval chord and the upper square root of h E_high. Nonnegative energy permits clipping its lower endpoint at zero. Sum the local length intervals over consecutive steps; no assumption of monotone position or nonzero speed is needed.

The local upper estimate includes the actual velocity variance rather than a globally conservative acceleration bound. With a certified M-Lipschitz velocity, the exact variance identity of Checkpoint VI gives
    h E - ||C||^2 <= M^2 h^4/12.
Thus the ideal width of the local energy-based length enclosure is at most M h^2/sqrt(12), and for a chord lower bound ||C||>=v0 h with v0>0 it is at most M^2 h^3/(24 v0). The same golden subdivision contraction bounds therefore apply to exact measurements. The energy-based estimate can be strictly tighter than the prior acceleration-based enclosure. Finite solver and grid errors are additional: this checkpoint does not establish an automatic controller guaranteeing a target width over arbitrarily many steps.

## 3. Curvature directly from the governing field

The observed velocity and acceleration at any state are
    v=(F_i(X))_(i in I),
    a=((DF(X) F(X))_i)_(i in I).
Differentiate the polynomial field by omitting one factor from each monomial and counting repeated factors. The identity follows by the chain rule on the autonomous augmented state (the clock, if present, is included when differentiating).

For nonzero speed the squared Euclidean curvature in any dimension is

    kappa^2 = sum_(i<j) (v_i a_j-v_j a_i)^2 / (sum_i v_i^2)^3.

This is Lagrange's identity for the squared norm of the velocity/acceleration wedge, followed by the standard curvature formula. It avoids subtracting two nearly equal nonnegative norms. For dimension one the wedge sum is empty and curvature is zero where speed is nonzero.

Evaluate v, DF and a with exact interval golden products over the certified state box. Square intervals with a zero lower bound if they cross zero. If the lower squared-speed endpoint is strictly positive, divide the nonnegative wedge interval by the positive cubed speed interval through comparative multiplication on the golden grid. Otherwise do not divide: report stationary when the upper squared-speed endpoint is zero, or unresolved speed when the interval includes both zero and positive values. This does not identify a unique curvature at a stationary point, nor prove actual zero speed when the result is unresolved. The executable returns squared curvature; ordinary curvature can be enclosed by a further nonnegative square root.

## 4. Native construction and limitations

The program [golden_native_differential_geometry.js](golden_native_differential_geometry.js) uses the existing nativeODE module directly. The constructive path uses BigInt golden pairs, exact interval endpoint products, polynomial field augmentation, and comparison-based square-root/quotient bracketing on the phi^(-p) grid. Real-valued floating-point reference calculations occur only in verify. The measurement accumulators reset to zero on each step; the prior common radius is conservatively used for the entire augmented initial box, including these exact zero accumulators. This overestimates their uncertainty but remains valid. State radii from each step are propagated to the next; area and length intervals are summed.

The method certifies only admitted local steps for polynomial fields with exact golden coefficients. It does not yet implement interval transcendental coefficients, automatic step/order/precision control, or actual H30/pentlet hardware execution. The reference quaternion trajectory is a unit-rate two-axis example, not a claim of all-vertex H30 verification. Classical integral inequalities, field differentiation, and curvature formulas are established mathematics; the contribution is their coupled certified native String implementation.

## 5. Executed tests and reproducibility

Run with Node.js, in the same directory as golden_native_differential.js:

    node golden_native_differential_geometry.js

The previous differential module was fetched from GitHub at commit a6d8b1032e56b55ed378b057ed00978c6d2c796e (blob 668feaf7497525d26eef712b3b7ef46222201492) and executed directly in the research environment. The new nativeGeometry and verify function definitions were serialized from the executed functions into the committed source; no manually transcribed dependency was used. The constructive path and numerical reference harness are separate.

Six trajectories were each evaluated twice over the same physical duration T=8 phi^(-8) (approximately 0.1702898900176655). Base: eight steps, order 8, grid 64. Refined: split each step into phi^(-1) and phi^(-2) fractions, giving sixteen steps, order 12, grid 96. Tube radius R=1. Since all three controls change together, differences cannot be attributed to subdivision alone. The test compares independently known analytical values, using a 1e-12 numerical reference tolerance in the display conversion, and also exact ring containment assertions. The tested cases:

- Straight line (3t,4t), length 5T, doubled area 0, squared curvature 0.
- Stationary origin, length and doubled area zero; stationary curvature status.
- Unit circle (cos t,sin t), length T, doubled swept area T, squared curvature 1.
- Parabola (t,t^2), length T sqrt(1+4T^2)/2+asinh(2T)/4, doubled area T^3/3, squared curvature 4/(1+4T^2)^3 at the endpoint.
- One-dimensional reversal observed as the position coordinate t^2, clock from -T/2 to T/2; length T^2/2. The clock is excluded from geometric measurements.
- Four-dimensional unit quaternion exp(it)exp(jt), length sqrt(2)T, squared curvature 2. Its i and j coordinates agree, so their doubled area is zero.

Actual output: 144 admitted propagation steps, 7,680 exact residual cancellations, 30/30 numerical reference comparisons, 25/25 exact assertions (including known length/area/curvature containments and stationary/unresolved speed classifications). Exact assertions overlap some numerical comparisons. The uncertain-speed check uses a box around zero for x'=x and correctly refuses curvature division. No hardware timing was measured.

Representative results (decimal display only; rigorous values are the exact interval pairs returned by the program):

    trajectory       base length width      refined length width
    line             8.893515766e-12       7.623641130e-18
    stationary       3.371949106e-13       1.384543224e-19
    circle           3.214949301e-6        9.381104749e-7
    parabola         1.262374302e-5        3.685899642e-6
    reversal         2.417247135e-4        8.243031925e-5
    quaternion       1.892387566e-5        5.306723852e-6

The refined quaternion state radius is about 2.100179004e-16, compared with 2.873077665e-7 in the base run. Its refined squared-curvature interval displays as [1.9999999999999893,2.000000000000011]; exact ring comparisons certify containment of 2. Circle and parabola area/curvature bounds are much narrower than the length bounds; length is still dominated by the chord-vs-energy geometric gap. Decimal endpoints may round inward or coincide even for a nonzero exact interval; do not treat displayed decimals as outward-rounded certificates.

## 6. Next research

Exploit the common native field for an invariant-aware solver, locally integrate speed using a certified nonzero-speed expansion, use chord/energy bounds at zeros, and implement automatic precision allocation. Separately derive certified coefficient intervals for the H30 generator and verify unwrapped fractional phase transport. This checkpoint establishes coupled mathematical software measurements, not physical hardware execution or new claims about computational complexity.

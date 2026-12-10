# Native Root String differential equations — Checkpoint VII

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Builds on [general arc length](IAM_Native_Golden_Arc_Length.md) and [native golden arithmetic](IAM_Golden_Stream_Arithmetic.md). Existing rights and licensing unchanged.

## 1. Domain and native derivative strings

Let F:R^d->R^d be a polynomial vector field with coefficients in Z[phi], phi^2=phi+1. Let h>0 be a golden step and normalize u=t/h. The differential equation becomes X'=h F(X) where the derivative is in u. A time-dependent polynomial system is handled by adjoining the physical time coordinate with derivative 1 before normalization.

The local derivative hierarchy at a golden center x is J_0=x, J_(k+1)=h [F(J)]_k, where the product of derivative strings has coefficient
    (AB)_k=sum_(j=0)^k binom(k,j) A_j B_(k-j).
This is Leibniz's rule. Repeated products evaluate each monomial of F, including repeated coordinate factors. A constant monomial has derivative zero at positive order. The recurrence uses only golden ring operations and integer binomial coefficients; each J_k lies in Z[phi].

The polynomial vector field has a local analytic solution. The formal Taylor series sum J_k u^k/k! agrees with it inside its convergence neighborhood for initial condition x. The numerical certification below does not assume that the full series converges on the chosen step.

Define D=N! and H_i(u)=sum_(k=0)^N (N!/k!) J_(i,k) u^k. Thus the finite polynomial P=H/D carries a common integer Root String denominator, with all H coefficients in the native ring. No rational arithmetic package is required.

## 2. Certified existence tube

Use the infinity norm on R^d and a box of radius R>0 centered at x. The true initial state is within delta>=0 of x. Put Q_i=|x_i|+R. For a monomial c product_(j in list) X_j, its absolute magnitude is bounded by |c| product Q_j. Its contribution to the sum of absolute partial derivatives is bounded by |c| times the sum of products formed by omitting one factor from the list (counting repeats). Sum over each row of F and take the maximum row bound to obtain B>=sup ||F||_infty, and likewise L>=sup ||DF||_infty. By the mean value inequality L is a Lipschitz bound on the convex box.

Require
    delta+h B<=R,
    h L<1.
The Picard map Y -> X(0)+h integral_0^u F(Y(s)) ds maps continuous paths in the closed box to themselves and contracts in the uniform infinity norm. Banach's theorem proves a unique solution on the entire normalized step in this tube, for every initial state in the specified delta box.

Separately certify P lies in the same tube: for each coordinate require sum of the absolute nonconstant H coefficients <= D R. This suffices for all u in [0,1]. A failed certificate rejects the step; it does not prove nonexistence of a solution. For fixed polynomial order and delta<R, reducing h eventually satisfies both tests, since all positive-order jets scale with positive powers of h.

## 3. Residual String and error certificate

Let m=max(1,total degree F). Define the polynomial numerator residual
    R_num = D^(m-1) H' - h sum over monomials c D^(m-degree) product H_j,
    R = P' - h F(P)=R_num/D^m.
All coefficients are in Z[phi]. The first N coefficients of R_num (orders 0 through N-1) vanish by the derivative recurrence. The implementation checks these cancellations exactly in each coordinate.

Let rho be the maximum, over coordinates, of the sum of the absolute residual numerator coefficients of orders >=N. For every u in [0,1],
    ||integral_0^u R(s) ds||_infty <= rho/[(N+1)D^m].
Proof: integrate each polynomial term; the denominator j+1 is at least N+1 and 0<=u<=1. Take the coordinatewise triangle inequality.

Subtract the integral equation for P from that for X:
    X(u)-P(u)=X(0)-x+h integral_0^u [F(X(s))-F(P(s))] ds - integral_0^u R(s) ds.
Using both tube certificates and the Lipschitz bound,
    E <= delta+h L E+rho/[(N+1)D^m],
where E=sup ||X-P||_infty over [0,1]. Since hL<1,
    E <= [delta+rho/((N+1)D^m)]/(1-hL).
This is an a posteriori polynomial-defect certificate, derived using established Picard and residual inequalities. The particular denominator-cleared Root String construction is the implementation under investigation, not a claim to originate Taylor methods, Picard iteration or validated ODE integration.

## 4. Native propagation and rounding

Every bound is evaluated by exact ordered golden pairs. To produce a finite endpoint, round H_i(1)/D downward to the grid phi^(-p) Z, using comparison of candidate times D with the numerator. The error radius is rounded upward similarly, using
    numerator = delta (N+1) D^m + rho
    denominator = (N+1) D^m (1-hL).
The output radius is this upper grid value plus the maximum coordinate endpoint rounding width. This box contains the actual endpoint for every admitted initial state. Use its center and radius as the input to the next step, checking the new tube rather than assuming error bounds reset.

The implementation uses BigInt integer coefficients, comparisons and integer loop/index operations. No floating-point values, rational library, external ODE solver, exponential or trigonometric evaluator appear in the constructive core. It uses integer multiplication and exact integer quotient for factorial ratios, so it is not an addition-only hardware claim. This standalone JS implementation consumes golden pairs and returns a certified box, not the earlier Python signed-digit Stream interface. Its output can be represented by that interface in a future integration.

## 5. Actual executed tests

Executable: [golden_native_differential.js](golden_native_differential.js). Run with Node.js:
    node golden_native_differential.js

The same JavaScript function definitions executed in the research tool were serialized into the committed file using Function.toString(). The constructive nativeODE function is separate from verify. Independent reference calculations use conventional Math only in verify; golden pairs are converted for display with a 110-decimal-place fixed-point square-root-of-five bracket. The numeric reference comparison allows 3e-14 for floating-point error. For known golden exact solutions the checks use ring comparisons with no numeric tolerance.

All runs used 8 forward steps, h=phi^-6, tube radius R=1, grid precision p=64, and orders N=6,12,18. Total physical time 8 phi^-6 is approximately 0.44582472. Initial states are exact golden pairs. Ten systems: stationary constant, affine clock, polynomial chain t,t^2,t^3, exponential growth, exponential decay, harmonic oscillator, logistic growth, Riccati growth, nonautonomous cubic (clock plus x'=t^2+t), and a four-coordinate quaternion two-axis generator q'=i q+q j with q(0)=1.

Actual result: 51/51 scalar numerical reference comparisons, including 15 additional exact golden reference containment checks for the constant, affine clock and polynomial chain; 4,896 exact low-order residual cancellation checks; one deliberately oversized Riccati step rejected by the Picard tube test. The 51 counts are components at final endpoints, not the number of independent ODE runs. There were 30 trajectories (10 systems x 3 orders), each with eight steps. Exact reference tests overlap the numerical comparisons.

Final certified infinity-norm radii (decimal display, not rounded-outward endpoints; consult the exact returned pairs for rigorous comparisons):
    system                    N=6                 N=12                N=18
    constant                  4.2149364e-14       4.2149364e-14       4.2149364e-14
    affine clock              3.3719491e-13       3.3719491e-13       3.3719491e-13
    polynomial chain          1.0958835e-12       1.0958835e-12       1.0958835e-12
    exponential               4.8050275e-12       6.7438982e-13       6.7438982e-13
    decay                     4.4779484e-10       8.8513664e-13       8.8513664e-13
    oscillator                4.0041896e-12       6.7438982e-13       6.7438982e-13
    logistic                  4.1727870e-12       1.8545720e-12       1.8545720e-12
    Riccati                   2.6132606e-11       1.1380328e-12       1.1380328e-12
    nonautonomous cubic       1.1380328e-12       1.1380328e-12       1.1380328e-12
    quaternion two-axis       2.7590974e-10       8.8513664e-13       8.8513664e-13

Increasing order from 12 to 18 produced no improvement at the fixed grid precision in these runs. The certified propagated rounding budget dominates at this setting, motivating separate order and precision controls. No hardware runtime or comparison against optimized solvers was measured.

The quaternion test uses independent left and right pure axes with unit rate. Its analytic reference is exp(i t) exp(j t)=cos^2(t)+i sin(t)cos(t)+j sin(t)cos(t)+k sin^2(t). This is a two-axis example, not a new all-vertex H30 carrier audit. The earlier H30 angle generators contain transcendental coefficients, outside the exact golden-coefficient polynomial field assumed in this implementation.

## 6. Next research

Adaptive step, order and precision selection using residual and propagated uncertainty budgets; certified interval coefficients for transcendental vector fields and H30 generators; geometric invariants to sharpen the component box; and coupling local velocity/acceleration bounds with the arc-length constructor. Neither arbitrary non-polynomial ODEs nor global solutions past singularities are established by this checkpoint. Physical pentlet execution remains to be demonstrated.

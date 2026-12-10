# Native Golden String arc length — Checkpoint VI

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Builds on [native ellipse perimeter](IAM_Native_Inverse_Angles_Elliptic_Perimeter.md), [harmonic Strings](IAM_Native_Harmonic_Log_Quaternion_Strings.md), and the native ordered golden arithmetic. Existing research and licensing unchanged.

## 1. Chord–acceleration enclosure

Let gamma:[a,b]->R^d be continuously differentiable, with M-Lipschitz velocity v=gamma'. For example, a twice continuously differentiable curve with ||gamma''||<=M satisfies this assumption. Write h=b-a>0, C=gamma(b)-gamma(a), and u=C/h. Its oriented displacement is C, while its nonnegative arc length is L=integral_a^b ||v(t)|| dt.

The theorem is
    ||C|| <= L <= sqrt(||C||^2 + M^2 h^4/12).

Proof: the lower inequality is the integral triangle inequality. The mean velocity is u, and the variance identity is
    (1/h) integral ||v-u||^2
      = (1/(2h^2)) double_integral ||v(t)-v(s)||^2 dt ds.
By the Lipschitz bound, this is <= M^2 h^2/12, since the double integral of (t-s)^2 over an h by h square is h^4/6. Expand the variance to obtain (1/h) integral ||v||^2 <= ||u||^2+M^2 h^2/12. Cauchy–Schwarz gives L^2 <= h integral ||v||^2. Combining proves the upper inequality. The result is also valid for h=0 by direct evaluation.

The theorem needs no lower speed bound and remains valid for stationary curves, reversals and vanishing tangent. It applies in any finite Euclidean dimension, including four quaternion components. This is a derived enclosure based on established integral inequalities, not an independently established novelty claim.

## 2. Golden subdivision and convergence

In the ordered golden ring phi^2=phi+1, choose c=a+phi^(-1)(b-a). Child lengths are phi^(-1)h and phi^(-2)h. For exact endpoints in Z[phi], every recursive split stays in Z[phi].

Apply the theorem on each of the 2^n child intervals after n uniform subdivision levels and add their bounds. If B is an individual chord length and A=M h_child^2/sqrt(12), then sqrt(B^2+A^2)-B<=A. Hence the ideal total width obeys
    U_n-L_n <= M h^2/sqrt(12) * (phi^(-2)+phi^(-4))^n.
The factor is approximately 0.527864. The lower sum increases under refinement by the triangle inequality. Upper sums need not be assumed nested; intersect successive valid enclosures when monotonic tightening is desired.

A finite implementation also encloses the endpoints and square roots. If each endpoint vector has coordinate enclosure width at most epsilon, with fixed dimension d, its contribution to each chord enclosure width is O(sqrt(d)*epsilon); the function sqrt(B^2+A^2) is 1-Lipschitz in nonnegative B. Outward square-root rounding contributes O(phi^(-p)) per leaf on the grid phi^(-p) Z. For endpoint constructors whose widths are O(phi^(-p)), the extra width is O(2^n phi^(-p)) for fixed d and curve scales. Taking p>=2n+c with fixed c makes it tend to zero because 2/phi^2<1. Exact endpoints are an important special case. This is convergence, not a polynomial-in-output-digit complexity claim: uniform subdivision has 2^n leaves. The present code accepts a requested depth and precision rather than providing a fully automatic adaptive tolerance controller.

A tighter bound is available on intervals for which a certified positive constant v0 satisfies ||C||>=v0 h_child: the ideal local width is at most M^2 h_child^3/(24 v0), by rationalizing the upper-minus-lower difference. This stronger estimate must not be used at reversals or whenever the chord bound fails. It is derived here but not a separate implemented mode.

## 3. Constructive golden implementation

The standalone [golden_native_arc_length.js](golden_native_arc_length.js) uses BigInt pairs (a,b) for a+b phi, with exact addition, multiplication and comparison by squared magnitudes when the two terms in (2a+b)+b sqrt(5) have opposing signs. Golden powers and subdivision are exact. Integer loop indices and counters are ordinary host integers. Real-valued floating-point arithmetic is not used in the constructive path.

The local chord is an interval vector formed from endpoint enclosures. Each squared interval component uses zero as its lower bound if the interval crosses zero; otherwise use the minimum endpoint square. Summing gives a squared-norm interval [Q_low,Q_high]. For the upper bound, compare 12 t^2 to 12 Q_high+M^2 h_child^4. For the lower bound compare t^2 to Q_low. Integer bisection on t=k phi^(-p) encloses the roots without a conventional real division or square-root operation. All local bounds and sums are exact golden pairs.

Polynomial endpoint values are evaluated exactly by a coefficient recurrence. The included harmonic endpoint constructor uses the earlier denominator-cleared sine/cosine Root String recurrence for |t|<=1: H_0=P_0=1; P_j=-t^2 P_(j-1); H_j=(2j+o)(2j+o-1)H_(j-1)+P_j, where o=0 for cosine and o=1 for sinc. The denominator is (2j+o)!. The alternating tail on |t|<=1 is at most 1/(2j+o)!, so the numerator interval H_j+/-1 suffices. Multiply the sinc enclosure by t for sine. All quotient comparisons are cross-multiplied on the exact golden grid. This standalone implementation does not yet depend on or return the earlier Python signed-digit Stream object; its native golden interval outputs provide the bridge for that integration.

An arbitrary curve can be passed as a certified endpoint oracle together with a valid acceleration bound M. This is an explicit precondition; the routine does not infer M from arbitrary black-box samples. A harmonic curve outside the included local |t|<=1 chart requires the previous range-lifting constructor or a separate certified endpoint oracle.

## 4. Executed verification

Run with Node.js:
    node golden_native_arc_length.js

The exact same JavaScript function definitions executed during this checkpoint were serialized by Function.toString() into the committed source. The constructive core and independent reference test harness are separated into nativeArc() and verify(). Reference calculations use Math, a 100-decimal-place fixed-point sqrt(5) for displaying golden pairs, closed-form lengths, and composite Simpson numerical comparison. The reference tolerance is 1e-10 in ordinary numeric units; those numerical comparisons are not the mathematical certificate.

Nine examples tested at subdivision depths 0,4,8, with 32 golden grid digits (harmonic endpoints 40 digits): straight 3-4-5 line, stationary path, quadratic turnaround t^2 on [-1,1], parabola (t,t^2), asymmetric golden cubic (t-t^2,phi(t^2-t^3)), unit circle arc, ellipse (5 cos(t),sin(t)), collapsed ellipse (cos(t),0), and four-dimensional harmonic (cos(t),sin(t),cos(t),sin(t)). All other intervals are [0,1]. Supplied acceleration bounds, respectively, are 0,0,2,2,12,1,5,1,2. These bounds follow from the stated coordinate formulas; the general theorem requires them to be independently valid.

Actual run: 27/27 numerical reference comparisons, including 12 exact golden containment checks against known lengths (line, stationary, turnaround and circle arc at each depth). Every result was checked for ordered bounds and every successive intersection for nonemptiness. At depth 8, intersected enclosure widths (rounded for display) were:
    line                      2.0530310e-7
    stationary                0
    turnaround                1.9606446e-4
    parabola                  5.9127293e-5
    asymmetric cubic          5.4774868e-4
    circle arc                5.6047747e-5
    eccentric ellipse arc     9.9982611e-5
    degenerate ellipse arc    7.5756755e-5
    four-dimensional harmonic 6.2822749e-5

For the eccentric ellipse arc the intersected interval is approximately [2.5445295243312964,2.544629506942124]. The original width was 0.39388200861166056. For the turnaround it contracts from about 2.3094012191309794 to 0.00019606446271049785. These are real software results, not FPGA benchmarks. The test did not execute all previous Python modules, nor arbitrary real-time IAM motion. In particular, no differential-equation solver has yet been implemented.

## 5. Next direction

Use local acceleration and chord certificates to prioritize refinement, add certified phase arc endpoints from the complete H30 lift, and investigate native Taylor/Root String differential equation enclosures. Preserve the distinction between a proof of arbitrary-precision construction, its cost, and its physical implementation on the pentlet.

# Golden String Arithmetic — Checkpoint II

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Existing rights and licensing unchanged. Builds on [Transcendental Golden Strings](../Research_2026-12-09/IAM_Transcendental_Golden_Strings.md).

## 1. Representation and constructive closure

Use the ordered real embedding of Z[phi], phi^2=phi+1. A valid stream has scale e, digits d_j in {-1,0,1}, center S_N=sum_(j=1)^N d_j phi^(e-j), radius w_N=phi^(e-N), and target x in [S_N-w_N,S_N+w_N]. Its scaled prefix is a_N+b_N phi. The update is (a,b)->(b+d,a+b). All interval endpoints belong to Z[phi], including negative powers since phi^-1=phi-1. Exact ordering uses the sign of (2a+b)+b sqrt(5), comparing squared magnitudes when the terms oppose.

For every valid parent interval, at least one child centered at S_N+d w_(N+1) with radius w_(N+1) contains x with strictly positive margin: round (x-S_N)/w_(N+1) to the nearest of -1,0,1. The residual magnitude is at most phi-1<1, so the margin is at least (2-phi)w_(N+1). If progressively refined input intervals give output enclosures converging to x, eventually a child can be certified by exact containment. Inductively the procedure constructs every finite requested prefix and its error bound without exact equality testing of x. Child intervals need not be nested, but all enclose the same x and shrink. Stored prefix history is a software cache, not an IAM hardware memory claim.

## 2. Arithmetic operators

Addition and subtraction use interval endpoint sums and differences. Multiplication takes min/max of all four exact endpoint products using (a,b)(c,d)=(ac+bd,ad+bc+bd). If the operands have scales e_A,e_B, choose max(e_A,e_B)+2 for sums or differences and e_A+e_B for products. These conservative scales follow from phi^2>2.

For B != 0, refine B until its interval is strictly positive or strictly negative. In the negative case negate both A and B. If the lower positive denominator bound is b0, choose e_C with phi^e_C b0 >= phi^e_A. For a candidate interval [L,H] certify L*b<=a<=H*b for all four endpoint combinations of a,b. By bilinearity these inequalities hold on the entire input rectangle; dividing by the positive b proves containment. No numerical division instruction is required.

For A>=0, a candidate [L,H] is valid when H>=0, H^2>=A_+, and either L<=0 or L^2<=A_-. The scale ceil(e_A/2) bounds the square root. At A=0 refinement still succeeds; division by zero is outside the domain, and the domain certification loop may not terminate for an exact zero denominator supplied as an arbitrary stream.

Continuity of +,-,*, division away from zero and sqrt on the nonnegative reals, together with the positive child margin, proves effective closure under these operations. Negative radicands are outside the specified real domain. Operations use integer-pair arithmetic, not floating point or a rational arithmetic package. Multiplication and comparison do use growing integer products; no addition-only hardware claim.

## 3. Exponential built inside the same representation

For |x|<=1 define H_0=1, P_0=1 and
    P_n=x P_(n-1),
    H_n=n H_(n-1)+P_n.
Induction yields H_n=n! sum_(j=0)^n x^j/j!. Set D=(n+1)! and F=(n+1)H_n. The omitted Taylor tail has magnitude <=2/D, since |x|<=1 and successive omitted absolute terms have ratio <=1/(n+2)<=1/2. Thus
    (F-2)/D <= exp(x) <= (F+2)/D.
For a known input interval [a,b] intersect it with [-1,1], assuming the target satisfies the domain. Monotonicity gives
    F(a)-2 >= D L,    F(b)+2 <= D H
as sufficient tests for the candidate golden interval [L,H]. Every test is in Z[phi]; factorial denominators are cleared rather than represented as fractions. Increase n with working precision. The output scale 3 is valid since exp(1)<3<phi^3.

For arbitrary finite real x, select 2^s >= phi^e using the input scale e. Apply the certified division stream to x/2^s, then the small exponential, then s repeated squarings. This gives exp(x) at any finite requested output precision. The conservative output scale may grow substantially; efficiency and optimized range reduction remain open engineering questions.

## 4. Quaternion extension

A quaternion is four independent refinable real streams. Each Hamilton product component is a signed sum of four products, evaluated as a fused interval form with all endpoint products exact. The scale max(e_Ai)+max(e_Bj)+3 suffices since phi^3>4. The standard Hamilton signs are preserved, including the j component a*g-b*h+c*e+d*f. Each component enclosure converges even when dependency makes intermediate intervals wider. This is closure under quaternion multiplication for computable components, including transcendental inputs; it is not a physical carrier implementation or a proof of a new quaternion algebra.

## 5. Reproduction

Executable [golden_stream_arithmetic.py](golden_stream_arithmetic.py). For the full test put the previous checkpoint's golden_transcendental_strings.py in the same directory or on PYTHONPATH. Run Python 3 with mpmath installed and assertions enabled. The core uses only standard-library integer arithmetic. Fraction and mpmath are imported only by the verification harness; the optional source adapter accepts rational enclosures from the prior constructors. Native exponential does not use the external constructor.

Actual local run (seed 600, approximately 6.13 s wall time):
    PASS: 6 native exponential checks (no external transcendental source)
    PASS: 600 exact rational scalar enclosures; 7 edge/root checks; 160 rational quaternion component enclosures; 9 transcendental composition reference checks

The rational tests independently use Fraction reference results at 16,48,96 digits. Edge checks include exact zero, cancellation, reciprocal of 2^-80 at 200 digits, and four irrational square roots checked by exact squared inequalities at 160 digits. Quaternion rational components are checked at 32 and 96 digits. Five scalar and four quaternion transcendental composition results use independent mpmath references at 130 decimal digits and 160 golden digits. Six exponential reference checks use 96 golden digits at 0,1,-1,7/3,-7/3,sqrt(2). Numerical comparisons supplement, not replace, the enclosure proofs.

An initial full run timed out because the prior golden pi source was recomputed at almost every digit. Caching source precision in blocks of 64 bits fixed the measured bottleneck. Timing is software only; no RTL or FPGA benchmark. The local executable SHA-256 is 8ef1b8aa75ba2cd9e769657d0619a9ad31a00e0cab9f45220017245a67ed3946.

## 6. Next checkpoint

Native logarithm and harmonic constructors, followed by quaternion exponential/continuous rotation, direct digit-stream online operators and bounds on guard digits and coefficient growth. Preserve the difference between arithmetic in the native golden coefficient ring and execution on the actual pentlet geometry. No universal exact comparison, uncomputable-real generation or complexity-class claim is made.

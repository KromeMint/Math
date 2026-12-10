# Native inverse-angle Strings and continuous IAM phase recovery — Checkpoint IV

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Builds on [Golden String arithmetic](IAM_Golden_Stream_Arithmetic.md) and [Native harmonic, log and quaternion Strings](IAM_Native_Harmonic_Log_Quaternion_Strings.md). Existing rights and licensing unchanged.

## 1. Native arithmetic constraint

All constructive functions operate on ordered integer golden pairs in Z[phi], phi^2=phi+1, and the certified signed-digit Stream representation. Neither pi nor external trigonometric or inverse trigonometric function is an input to the constructive golden_pi() operator. The optional pi argument of arctangent is used to reuse a previously constructed pi stream. Reference functions from mpmath appear only in the independent test harness. Integer multiplication and exact comparison are allowed; this is not a claim of addition-only circuitry or physical pentlet execution.

## 2. Inverse tangent numerator and denominator Strings

On |x|<=phi^-1 define P_0=H_0=x, D_0=1 and

    P_n=-x^2 P_(n-1)
    H_n=(2n+1) H_(n-1)+D_(n-1) P_n
    D_n=(2n+1) D_(n-1).

Then P_n=(-1)^n x^(2n+1), D_n is the product of odd integers through 2n+1, and induction gives

    H_n/D_n=sum_(j=0)^n (-1)^j x^(2j+1)/(2j+1).

The alternating-series remainder, using oddness for negative x, has absolute value at most |x|^(2n+3)/(2n+3), hence at most w_n=phi^(-2n-3). For an input enclosure [a,b] clipped to the specified domain and candidate output child [L,H], monotonicity of arctan supplies sufficient tests

    D_n L <= H_n(a)-D_n w_n
    H_n(b)+D_n w_n <= D_n H.

Every endpoint operation is exact in the ordered golden ring. The certified enclosure converges as input precision and n grow. The overlapping signed-digit child theorem in Checkpoint II then guarantees eventual selection of each requested digit. No actual division is evaluated in this numerator recurrence.

## 3. Golden chart covering of the whole real axis

The direct chart is |x|<=phi^-1. Otherwise find a certified sign s and y=s*x>0. Use either of the overlapping charts

    phi^-2<=y<=phi^2:
        atan(y)=pi/4+atan((y-1)/(y+1)).
    y>=phi:
        atan(y)=pi/2-atan(1/y).

In the middle chart, the absolute transformed argument is at most (phi^2-1)/(phi^2+1)=1/sqrt(5)<phi^-1. In the outer chart 1/y<=phi^-1. The direct, middle and outer charts have overlapping interiors, including the seams; for every finite real x, at least one admissible chart contains x with positive margin. Consequently progressive refinement of the input can certify chart membership without an exact equality oracle. Return s times the selected positive-angle formula. These are principal real arctangent identities, not a universal continuous branch of an angle on a circle.

## 4. Native pi from the half-angle of a golden pentagon

The regular pentagon identity cos(pi/5)=phi/2 and the positive half-angle formula give

    tan(pi/10)^2=(2-phi)/(2+phi)
    pi=10 atan(sqrt((2-phi)/(2+phi))).

The argument is about 0.3249196962 and its square about 0.1055728090. Thus it lies strictly inside the direct chart, avoiding circular dependence on pi for range reduction. The square root and division are certified by the prior golden arithmetic comparison predicates. The native pi constructor has scale 3, since pi<phi^3. The known geometric identity establishes the value of the limit; no decimal constant is used by the implementation. These classical identities are explicitly realized in the native String representation rather than claimed as new trigonometric identities.

## 5. Unit quaternion angle and logarithm

Let q=w+v be unit, with v pure imaginary and r=||v||>=0. When w>-1,

    alpha=2 atan(r/(1+w)).

The unit-sphere relation w^2+r^2=1 and the half-angle identity prove alpha=acos(w) in [0,pi). The scalar angle is valid at the identity. For a non-real unit quaternion (r>0),

    log(q)=(alpha/r) v
    exp(log(q))=q.

At q=1, the principal logarithm is zero. The executable unit_log is specified only for r>0; it does not attempt to decide whether an arbitrary refinable stream equals zero. At q=-1, the quaternion angle pi is defined but its imaginary axis is not unique; no continuous single-valued principal logarithm extends there from all directions. This is a domain limitation of the mathematical inverse, not an implementation accuracy claim.

## 6. Recover the actual native generator angles

Use the existing doubled-coordinate convention for the 600-cell. The native unit generators are

    g5=(-phi+j+(phi-1)k)/2,
    g6=(1+i+j+k)/2.

Their squared doubled norms equal 4 by exact golden arithmetic. The real scalar components imply

    alpha5=4pi/5, a=(j+(phi-1)k)/sqrt(3-phi)
    alpha6=pi/3, b=(i+j+k)/sqrt(3).

Here a and b are unit pure quaternions. The implementation does not assume the angles as input: it derives each by unit_angle from the corresponding real and imaginary coordinates. The expressions above follow analytically from the known cosine values and the principal branch.

Define the continuous lift with time t measured in native ticks:

    Q(t)=exp(t alpha5 a) q0 exp(t alpha6 b).

The exponential addition identity within each fixed axis gives, for every integer n,

    Q(n)=g5^n q0 g6^n=T^n q0.

The left/right actions commute because they act on opposite sides; the quaternion generators themselves need not commute. In particular g5^5=1, g6^6=1, g6^3=-1, so T^15=-I and T^30=I. The two generator angles also recover the previous 17 and 7 harmonic frequencies in the normalized coordinate theta=2pi t/30: alpha5 t=12 theta and alpha6 t=5 theta. Integer samples alone do not uniquely determine a continuous interpolation branch; the fixed axes and principal generator angles are explicit choices.

## 7. Executed all-vertex verification

Executable: [golden_native_inverse_phase.py](golden_native_inverse_phase.py). Requires the two earlier modules golden_stream_arithmetic.py and golden_native_harmonic_log.py in the same directory. Run Python 3 with mpmath installed and assertions enabled.

Actual local run:
    golden pi enclosures: 3
    atan enclosures: 24
    H5/H6 angle and reconstructed component enclosures: 12
    unit quaternion logarithm components: 6
    generator power component enclosures: 44
    native carrier phase component enclosures: 14400

Wall time measured by /usr/bin/time: 2.64 s. The first four categories use independent mpmath references at 100 decimal digits and exact width checks. Pi used 24,64,96 golden digits; atan used 24,64 for twelve arguments including chart seams, signed values and phi^(-30),phi^30. Generator reconstruction and logarithm components use 48 digits.

The final two categories use exact ring comparisons, not floating-point reference values. Enumerate all 120 unit 600-cell vertices using doubled coordinates: 8 signed coordinate axes, 16 sign variants of (1,1,1,1), and 96 signed even permutations of (0,1,phi,phi^-1). Check the norm of every vertex. Generate exact doubled quaternion powers of g5 and g6 independently of the transcendental evaluation. Construct continuous rotation enclosures separately at each residue 0..4 for g5 and 0..5 for g6 using sine and cosine of the recovered angle times the residue. The 11 four-component rotation enclosures contain their exact algebraic references, checked by cross-multiplication of 2.

For each vertex and each of 30 ticks, compose the two interval rotation factors with the exact doubled vertex using Hamilton interval products and check all four doubled result coordinates against the exact discrete quaternion product. This gives 120*30*4=14,400 containment checks. Also verify 30 distinct states per vertex, membership in the enumerated carrier, antipodal return at 15 and full return at 30, giving four 30-cycles. The test uses the proven generator periods to reduce angle arguments; it is not an independent evaluation at 30 unwrapped angles or a test at every real fractional time. Both paths share the explicit Hamilton sign convention. The algebraic proof, not the finite test set, establishes equality at all integer times for the chosen lift.

The local run used the exact new executable and the prior local harmonic module, with a manually transcribed equivalent subset of the repository's previous arithmetic core. It is not a byte-identical checkout of all dependencies. The new executable's local SHA-256 is 41b103dd2d876473e0cfb935f2946a0fbc87acbc5368130127d335cd3516b314 and Git blob SHA is 89950f960e03d7fe9bb98a635fe82f140a0889f7. The uploaded executable was retrieved and its blob SHA matched. This establishes certified native golden-ring software construction and discrete endpoint correspondence, not a physical pentlet implementation, hardware speedup or unrestricted continuous dynamics.

## 8. Next targets

Native inverse sine and cosine with endpoint-safe domain handling; direct phase-arc enclosures between ticks; the complete elliptic integral of the second kind and ellipse perimeter with certified convergence; and tighter guard-digit and coefficient growth bounds. Preserve the distinction between arbitrary precision software arithmetic and physical carrier execution.

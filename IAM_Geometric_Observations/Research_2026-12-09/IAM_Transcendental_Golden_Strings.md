# Transcendental Golden Strings — representation and effective construction

Research checkpoint, 2026-12-09. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Existing rights and licensing unchanged.

## 1. Universal signed golden representation

Let phi=(1+sqrt(5))/2 and let x in [-1,1]. For r_0=x choose d_(n+1) in {-1,0,1} and put r_(n+1)=phi*r_n-d_(n+1). One can always choose the nearest signed digit to phi*r_n: for |r_n|<=1 the next residual has magnitude at most max(1/2,phi-1)=phi-1<1. Hence by induction
    x=sum_(j=1)^N d_j phi^(-j)+phi^(-N)r_N,
    |x-sum_(j=1)^N d_j phi^(-j)|<=phi^(-N).
Letting N tend to infinity proves representation of every normalized real number, including all transcendental reals. Any finite real is normalized by a positive integer scale. Complex and quaternion values follow componentwise. This is representation, not a finite description of every possible digit stream.

The scaled prefix P_N=phi^N sum_(j=1)^N d_j phi^(-j) lies in Z[phi]. If P_N=a_N+b_N phi, then
    P_(N+1)=phi P_N+d_(N+1),
    (a_(N+1),b_(N+1))=(b_N+d_(N+1),a_N+b_N).
The prefix update uses addition, sign injection and coordinate exchange; the width of the integer coefficients grows with precision. This is not a claim of fixed-size exact storage of all reals.

## 2. Effective constructor theorem

A real x is computable if it admits an algorithm producing rational enclosures of width at most 2^(-b) for every requested integer b. Given such an oracle for normalized x, the next digit is selected by finding a child interval
    [S_N+d phi^(-N-1)-phi^(-N-1),
     S_N+d phi^(-N-1)+phi^(-N-1)]
that contains a certified source enclosure. The nearest-digit argument in Section 1 guarantees at least one child contains x with strictly positive margin of at least (2-phi) phi^(-N-1). Thus successive source refinements eventually certify a digit. Exact comparisons use Q(phi), via the sign of (2a+b)+b sqrt(5) and squared magnitudes when its two terms oppose. This procedure needs no exact equality test of the source real.

Conversely, a computable signed digit stream gives computable rational enclosures via the explicit tail bound phi^(-N) and rational approximations to the algebraic phi. Therefore a real is computable if and only if it has a computable golden signed-digit representation (with a finite integer normalization). The theorem is an adaptation of established redundant signed-digit representations, not a claim of new computability theory. See https://lmcs.episciences.org/9940 and https://encyclopediaofmath.org/wiki/Specker_sequence.

There are countably many finite algorithms but uncountably many real numbers, and the algebraic numbers are countable. Consequently uncountably many transcendental reals are not computable. Even an algorithmically generated converging rational sequence may lack an effective error bound (Specker sequence). Representability, finite specification, effective approximation, and exact comparison are distinct. No fixed finite carrier with finite inputs and effective rules evades this distinction.

A further obstruction: for a program that halts at step t>=1, define x=2^(-t), and x=0 if it never halts. Simulating b steps gives a rational enclosure of width <=2^(-b). A uniform exact zero/sign decision for this family would decide the halting problem. Redundant digit selection therefore must not require exact zero testing.

## 3. Term generation and convergence

For polynomial term ratios Q(n) U_(n+1)=P(n) U_n, accumulate A_(n+1)=A_n+U_(n+1). If |U_(j+1)/U_j|<=q<1 beyond the first omitted term U_(N+1), then the omitted tail has magnitude at most |U_(N+1)|/(1-q). Use this bound to certify rational intervals, rather than merely observing a small last term.

Constructors tested:
- exp(x): U_0=1; ratio x/(n+1).
- sin(x): U_0=x; ratio -x^2/[(2n+2)(2n+3)].
- log(x), x>0: z=(x-1)/(x+1), U_0=2z; ratio z^2(2n+1)/(2n+3).
- atan(z), |z|<1: U_0=z; ratio -z^2(2n+1)/(2n+3).
- pi from the golden angle: pi=5 atan(sqrt(3-phi)/phi). Bracket phi and the square root with exact rational intervals and use monotonicity of atan. No pi input to the constructor.
- Bessel J_0(x): U_0=1; ratio -x^2/[4(n+1)^2].
- Normalized complete elliptic integral 2 K_m/pi, parameter 0<=m<1: U_0=1; ratio m[(2n+1)/(2n+2)]^2. See https://dlmf.nist.gov/15.9 and https://dlmf.nist.gov/10.74 for established special-function mathematics.
- Apery constant zeta(3): U_0=5/4; ratio -(n+1)^3/[2(n+2)^2(2n+3)]. Absolute ratios <1/4.
- Liouville constant sum_(n>=1)10^(-n!): factorial-indexed terms; tail after term N is <=2*10^(-(N+1)!). Not dependent on ordinary fixed-order Taylor termination.
- Flat function f(x)=exp(-1/x^2) for x!=0, f(0)=0: all Taylor derivatives at zero vanish, yet f is nonzero away from zero. The pointwise constructor at x=1/2 was tested. This demonstrates that Taylor data alone is insufficient for general smooth functions; a separately specified effective expression can still be evaluated.

## 4. Verification

Executable: [golden_transcendental_strings.py](golden_transcendental_strings.py). Run Python 3 with mpmath installed, assertions enabled. Constructors use fractions and integer square root; mpmath at 135 decimal digits supplies independent numerical sanity checks, not the proof of the bounds. The initial version recomputed the source at each digit and exceeded its execution limit; the completed run caches the enclosure and reuses it. No hardware implementation or speed claim.

Nine inputs: e, sin(7/3), log(2), golden pi, J0(3), 2K_(3/4)/pi, zeta(3), Liouville constant, and flat function at 1/2. Each passed rational width checks at 32,80,160,256 bits, 160 golden digit updates checked against the exact prefix, and one final algebraic enclosure check. Total: 36 source checks, 1440 prefix updates, nine final enclosures. The numerical reference checks are not a proof of transcendence of all nine tested values (some are not known to be transcendental). No such claim is made.

A finite prefix has certified normalized error <=phi^(-160), about 3.8e-34. The source precision and carrier precision differ; scale multiplies the absolute error. The tested program is a software demonstration with rational interval inputs, not a synthesized IAM implementation. The source algorithm is not yet itself an addition-only golden recurrence.

## 5. Next target

Build arithmetic directly over redundant golden prefix streams, then bounded-error quaternion multiplication and continuous phase transport, retaining the exact prefix recurrence and the sign uncertainty certificate. Investigate coefficient growth and native carrier storage; a fixed finite geometry alone is not an unbounded memory. General representation does not imply a universal finite algorithm for arbitrary real data.

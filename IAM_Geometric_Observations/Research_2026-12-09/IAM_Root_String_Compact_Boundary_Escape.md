# IAM / Prime Framework — Root String compact boundary escape

Research checkpoint, 2026-12-09. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM research. Repository rights and licensing remain unchanged.

## Scope and relationship to earlier work

This checkpoint extends [native String Calculus](../Research_2026-12-08/IAM_Native_String_Calculus.md) and [coupled holonomy String Calculus](../Research_2026-12-08/IAM_Coupled_Holonomy_String_Calculus.md) from reconstruction and summation to exact order comparisons on polynomial envelopes. The [dual golden boundary calculus](../Research_2026-12-08/IAM_Dual_Golden_Boundary_Calculus.md) concerns a different, linear recurrence boundary transport and observation recovery. Its exponentially scaled envelopes are not automatically in the polynomial class established here.

Finite differences, polynomial root isolation, and Taylor sign tests have established mathematical precedents. This checkpoint establishes a particular root-to-base decision procedure in the framework, not priority over those results, nor a resolution of P versus NP.

## 1. Boundary comparison strings

Let K = intersection over i=1,...,s of {x : g_i(x) <= 0}, with K compact in an ambient real vector space, and let q(t) be a specified trajectory. Define C_i(t)=g_i(q(t)). Then q(t) lies outside K exactly when some C_i(t)>0. Negative, zero and positive signs are the three native comparison outcomes. A zero of a redundant constraint need not be a topological boundary point.

If the coordinate strings are polynomial of degree <= k and g_i is polynomial of total degree m_i, C_i has degree <= k*m_i, and Delta^(k*m_i+1) C_i=0, where Delta=E-I and E is forward shift. All coefficient comparisons in this document are in an ordered field, not an unordered finite residue field.

## 2. Local continuous escape theorem

At t0 with C_i(t0)=0, let r be the first nonzero derivative order. For a polynomial the exact Taylor expansion has finitely many terms. For sufficiently small positive t-t0, the sign of C_i(t) equals the sign of C_i^(r)(t0). An odd r crosses the constraint surface; an even r touches it on the same side. A positive leading derivative violates the constraint to the right; a negative one satisfies it. If every derivative vanishes, the comparison polynomial is identically zero. Strictly inactive constraints remain satisfied in a sufficiently small neighborhood by continuity. For finitely many constraints, immediate forward escape from a feasible point occurs exactly when at least one active constraint has positive first nonzero derivative.

For polynomial samples spaced h != 0, the exact derivative on degree <= d is
    D = (1/h) sum_(j=1)^d (-1)^(j+1) Delta^j/j.
This is the terminating logarithm of translation; E=exp(hD) on the finite-dimensional polynomial space. Higher powers of D give the derivatives in the sign test.

Example: K=[-1,1]; x(t)=1+t^2, 1-t^2, or 1. The three curves have the same boundary point and first derivative, yet second derivatives 2,-2,0 distinguish immediate exit, local entry, and boundary preservation.

## 3. Root-to-base sign propagation (integer domain)

Let C(n) be a degree-d polynomial, specified by the complete Newton coefficients c_j=Delta^j C(0), 0<=j<=d.
    C(n)=sum_(j=0)^d c_j binom(n,j).
    S_r(n)=Delta^r C(n)=sum_(j=0)^(d-r) c_(j+r) binom(n,j).
    S_r(n+1)-S_r(n)=S_(r+1)(n).
    S_d(n)=c_d.

The last nonzero Root String is constant. A zero polynomial has constant sign zero; nonzero constant strings are handled directly.

Theorem: Given the coefficients and integer N>=0, all maximal constant-sign runs of C on [0,N] can be determined by exact reconstruction, starting at the Root String, using O(d^2 log(N+2)) polynomial evaluations for d>=1.

Proof: Suppose the sign runs of S_(r+1) on [0,N] are known. A run [a,b] of its sign determines monotonicity of S_r on [a,min(b+1,N)]. Positive differences imply increasing values, negative imply decreasing, and zero implies constant. On each such interval use binary search for the first nonnegative and first positive value of S_r, or of -S_r in the decreasing case. A constant interval needs one evaluation. Adjacent monotonic intervals share their endpoint; remove duplicates and merge adjacent equal-sign runs. These intervals cover [0,N] when N>=1. N=0 is immediate. Induction from the constant root proves correctness. A nonzero degree-e polynomial has at most e distinct real roots; each sign transition on integer samples requires a root in the corresponding closed unit interval, and a root belongs to at most two such intervals. Hence there are at most 2e+1 sign runs at level e. Summing across the hierarchy gives O(d^2) runs, each costing O(log(N+2)) evaluations. QED.

For explicit rational coefficients, clear denominators with a positive common denominator of polynomial bit size in the input; for n<=N, binomial values have O(d log(N+2)) bits. Exact integer evaluation and comparisons therefore have polynomial bit complexity in the explicit coefficient representation and log(N+2). This does not imply an efficient construction of that representation for arbitrary input encodings, such as succinct polynomials of exponentially large degree.

## 4. Derived terminal horizon

For d>=1 and c_d != 0, let M=sum_(j<d)|c_j|. A sufficient terminal bound is
    N_* = 2d + ceil(2d M/|c_d|).
For every integer n>=N_*,
    sign C(n)=sign c_d.

Proof: For n>=2d, j<d,
    binom(n,j)/binom(n,d) = product_(l=j+1)^d [l/(n-l+1)]
                         <= d/(n-d+1).
Thus the absolute lower-order contribution divided by binom(n,d) is at most d M/(n-d+1). At n>=N_* this is strictly below |c_d| (if M=0 the contribution is zero). The leading term fixes the sign. QED.

Apply Section 3 up to N_*, then append the certified infinite constant-sign tail. The bit length of N_* is polynomial in the explicit rational coefficient input. For finitely many boundary constraints, independently recover positive intervals and take their union to determine all integer exit positions, including earliest exit and whether the set of exit positions is finite or infinite. Compactness is not needed for this algebraic sign algorithm. A genuinely unbounded polynomial trajectory in Euclidean space must eventually leave any compact region.

## 5. Isolated distant violation

Set A>=2 integral and C(n)=1-(n-A)^2. The Newton coefficients are (1-A^2, 2A-1, -2). Over integers the sole positive position is n=A; the zero positions are A-1 and A+1.

The comparison C alone defines a noncompact feasible subset of the real line. To give a genuinely compact realization on the test horizon, take q(n)=n and K=[0,A-1] union [A+1,2A]. Equivalently impose C(n)<=0, -n<=0, n-2A<=0. On [0,2A] the added inequalities are inactive as exit conditions. At n>2A the trajectory leaves K permanently. This distinction separates an isolated comparison violation from a claim that a nonconstant polynomial stays in a compact set forever except for one tick.

## 6. Compact phase and polynomial lift

Let T be a fixed norm-preserving real linear transport with T^15=-I and T^30=I (as in the stipulated IAM H30 generator). For nonzero q0 and a real polynomial p,
    q_n=p(n) T^n q0,
    ||q_n||^2=p(n)^2 ||q0||^2.
The sequence is bounded on nonnegative integers iff p is constant. The normalized carrier can be periodic even when the amplitude escapes every compact ambient set. Compactness of a carrier does not imply compactness of an independent amplitude extension. A self-map K -> K, by definition, cannot escape K.

More generally let q(n)=sum_(j=0)^k n^j T^n v_j. Write n=30m+r, 0<=r<30. Then
    q(30m+r)=sum_(j=0)^k (30m+r)^j T^r v_j.
Each C_(i,r)(m)=g_i(q(30m+r)) is polynomial of degree <= k deg(g_i) and has a terminating comparison hierarchy. Resolve each phase independently; map integer m back to n=30m+r and compare the earliest exit positions. If every g_i is inversion-even, use n=15m+r instead: the common sign (-1)^m cancels under g_i. This is a phase-class decomposition, not an arbitrary chronological reordering. It classifies native integer ticks; it does not rule out continuous crossings between ticks without a separate interpolation argument.

Exact sign comparisons for coefficients in the fixed real quadratic field Q(phi) are possible by algebraic comparisons (phi=(1+sqrt(5))/2). The phase decomposition is algebraically derived here; the attached script tests rational/integer comparisons, not actual IAM quaternions, nor full golden comparisons.

## 7. Verification record

The original [standalone verification script](string_math_boundary_escape_test.py) was rerun in the current workspace on 2026-12-09. It uses the Python standard library, exact integers, seed 600, and assertions. Run with ordinary Python 3 (not -O).

    python string_math_boundary_escape_test.py

Captured output:
    delayed isolated escape: 32 bits exponent, five sign runs verified
    delayed isolated escape: 128 bits exponent, five sign runs verified
    delayed isolated escape: 256 bits exponent, five sign runs verified
    delayed isolated escape: 512 bits exponent, five sign runs verified
    delayed isolated escape: 1024 bits exponent, five sign runs verified
    random exact comparisons 3000 tail bounds 2725

Original script SHA-256: 77c97233f5e37cc48e9e08a8d15b09da1a403c546a6eaa33df85ecb401f8384d

The 3,000 seeded cases compare complete sign runs against exhaustive short-domain evaluation. The 2,725 nonconstant cases sample 25 positions at and beyond each derived bound; the proof, rather than sampling, establishes the entire tail. The distant cases use A=2^k for k=32,128,256,512,1024. All five expected sign runs were recovered exactly on [0,2A]. No hardware timing claim is made. These tests are not exhaustive over all possible coefficient sequences.

## 8. Representation complexity and P versus NP

The theorem establishes polynomial-time sign and escape decisions for explicitly represented univariate polynomial comparison strings (and fixed finite phase decompositions under the stated conditions). The horizon can be exponentially large in bit length without requiring sequential traversal.

This is not a general complexity-class separation or equality theorem. A general reduction would have to prove polynomial-time construction, polynomial total representation size and exact decision equivalence for arbitrary instances of a specified NP-complete problem. No such reduction is established. No particular published compact escape claim was identified or disproved in this checkpoint.

Next mathematical questions: independent multivariate comparison strings, effect of noncommuting phase choices on the representation, golden-pair ordered comparison verification, and continuous crossing between integer ticks. The existing phase reconstruction theorems do not automatically settle these questions.

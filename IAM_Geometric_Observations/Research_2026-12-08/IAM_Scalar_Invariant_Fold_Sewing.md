# IAM — Scalar-invariant golden fold and the equatorial boundary String

2026-12-08. This checkpoint incorporates Aaron's correction that the fold is scalar-invariant, recurring between the doubled bounds 2/phi and 2phi. It supersedes the interpretation of the raw subdivision negative control in §6 of IAM Folded Lag Recovery. That previous computation remains valid for its unscaled polygon operation, but does not test scalar-invariant sewing.

## 1. Governing conventions

A scale s>0 has doubled lower, center and upper bounds 2s/phi, 2s, 2s phi. Adjacent bands sharing their upper/lower boundary necessarily have center ratio phi^2; this is an implication of that identification, not a claim that physical ticks change a radius by this factor. The causal phase successor S is the prior geometric A/B/C selector, not a free choice of generator. The proposed new construction attaches scalar band labels to those states and explicitly identifies the C upper information ray with the B lower ray at the next band. Retain their opposite polarities. This is a mathematical sewing of scale-labelled information carriers; it does not declare a physical time or radial force law. All S advances are nonnegative.

Actual vectors are used in equations; the verifier stores doubled coordinates over Z[phi], as in the prior independent 600-cell reconstruction. Exact golden multiplication is not numerical normalization. For example, phi^(-1)=phi-1 and phi^2=phi+1.

## 2. Two-arm fold

For a native admitted ordered phase pair (a,b), take the two golden differences

    c_plus  = a - phi b
    c_minus = a - phi^(-1) b.

Their difference is b, and a=phi c_minus - phi^(-1) c_plus. The two-by-two matrix has determinant +1 over Z[phi], so the exact transformation is reversible. No division by a measured norm is involved. For all 180 admitted pairs (60 per family) the outputs belong to the native rays with the following scale exponents:

    family  c_plus scale  c_minus scale   (relative to input scale)
    A       1             phi^-1
    B       1             phi^-1
    C       phi           1.

## 3. Full rotation family

For the direct five-cycle corresponding to any of the 12 rotations g with Re(g)=phi/2, index phase by n mod 5. Let A_n be the direct unit track with A_(n+1)=g A_n g^-1. Its previous established folded decagon consists of

    -A_n, O_n, -A_(n+1), O_(n+1), ...
    O_n=A_n-phi A_(n+1).

Define the third track

    P_n=phi(A_(n+1)-A_n).

This is exactly a native unit ray, not the result of an approximate normalization. The direct dot product is phi/2; hence ||A_(n+1)-A_n||^2=2-phi=phi^-2. Further, every P_n is perpendicular to Im(g), since it is a chord of a fixed-latitude orbit. The exact golden-coordinate census finds six disjoint 5-element rotation orbits

    A, -A, O, -O, P, -P

partitioning all 30 signed native pure icosian rays for each g. This is a partition of the direction carrier, not the assertion that every track's consecutive pair is admitted by the A/B/C selector.

The native phase states at the matched position are

    A-state: ( A_n, A_(n+1))
    C-state: (-A_n, O_n)
    B-state: ( O_n,-A_(n+1))

with S(C_n)=B_n, S(B_n)=C_(n+1), and J(S(A_n,A_(n+1)))=S^2(J(A_n,A_(n+1))). The previous A-to-decagon correspondence J is preserved.

The complementary difference gives a precise phase lag:

    O_(n+3) = -phi A_n + A_(n+1).

Verify by the exact direct rotation recurrence or across all 60 matched positions. The resulting complete table at scale s is

    state    plus              minus
    A        s O_n             -s phi^-1 O_(n+3)
    C        s phi P_n          s O_(n+3)
    B        s A_n             -s phi^-1 P_n.

The table retains both signs and scales. For instance, the A complementary arm is the opposite polarity of the folded odd track at forward offset seven from the beginning of the same C block (three further matched blocks). It can be related to the C minus arm at the same phase by a factor -phi^-1. A's own plus arm at s is the opposite of its minus arm at s phi and phase n+2, because n+2+3=n mod 5. These are comparisons of information positions, not backwards time or predictions of an unobserved signal.

## 4. Repeated native-phase sewing

At the outer C boundary of scale s, identify the opposite-polarity lower B boundary at scale s'=s phi^2:

    C_plus(s,n) = s phi P_n
    B_minus(s',n) = -s' phi^-1 P_n = -s phi P_n.

Their axis and magnitude agree exactly. The antipodal sign is information polarity, not a reversed clock. Under this gluing the scale-labelled event sequence is

    C_n(s) -> B_n(s phi^2) -> C_(n+1)(s phi^2) 
            -> B_(n+1)(s phi^4) -> C_(n+2)(s phi^4) -> ...

The first arrow identifies the signed boundary axis; it is not a same-position edge between the raw scaled phase vectors. The second arrow is the ordinary native B->C shift at the new scale and shares its actual first/second vector, -s phi^2 A_(n+1). Each arrow advances the original phase successor S, with a scalar label changing only at the proposed C->B seam. Two S steps constitute one matched block. No inverse S is applied.

In geometric coordinates x=-s A_n, y=s O_n, use O_n=A_n-phi A_(n+1) to derive the adjoining B-state (x',y'):

    x' = phi^2 y,
    y' = phi(x+y).

The matrix [[0,phi^2],[phi,phi]] has determinant -phi^3, a unit of Z[phi]. It preserves the signed seam: x'-phi^-1 y'=-(x-phi y). Its inverse is

    y=phi^-2 x',
    x=phi^-1 y'-phi^-2 x'.

For the two arm coordinates u=x-phi y, v=x-phi^-1 y, the new B arms are (phi u-phi^3 v, -u). The first arrow is therefore invertible as an information transformation. Algebraic inversion does not constitute a permitted backwards tick.

All 60 C/B seam positions and the 120 signed root histories (both existing polarity choices) pass the original root bridge transport. The root test is on the existing five-dimensional phase payload; it does not declare the scalar two-vector map equal to any of the five-dimensional T operators. That distinction preserves the previously proven lag recovery results.

## 5. Exact equatorial boundary curvature and String

Take the C-plus representative of each successive shared boundary (the B-minus representative has opposite sign):

    Q_n=s phi^(2n+1) P_n.

Since P_n lies in the plane orthogonal to Im(g), Q_(n+1)=phi^2 Ad_g Q_n is an exact planar similarity: angular advance 72 degrees, radial factor phi^2. The native dot product is 2cos(72 degrees)=phi^-1, so the characteristic polynomial of phi^2 Ad_g on this plane is

    E^2 - phi E + phi^4.

Thus Q_(n+2)=phi Q_(n+1)-phi^4 Q_n. The recurrence can propagate using golden addition/multiplication without trig or a normalization. It has minimal order two over the reals for any nonzero such Q since successive vectors are noncollinear. Chord increments rotate by 72 degrees and have length ratio phi^2. The signed cross products of consecutive boundary radius vectors scale by phi^4. Chord turning angle per unit chord length scales by phi^-2. After five matched blocks Q_(n+5)=phi^10 Q_n. The fivefold angular period is independent of scale, even though the actual boundary points do not repeat.

This is a discrete golden spiral under the band identification, with an optional logarithmic-spiral interpolation. It is not the commonly named golden spiral having radial growth phi per quarter turn; its factor is phi^2 per 72 degrees. It does not specify the physical path between sampled boundaries.

Both the finite geometric table and the homogeneous seam identity prove these mathematical properties at arbitrary positive scale. No finite replay cutoff is needed for the proof.

## 6. Verification and reproduction

The companion script iam_scalar_fold_sewing.py imports the existing independent phase-geometry reconstruction. It verifies:
- 12 complete six-track partitions of the 30 directions.
- 180 exact two-arm reconstructions.
- 60 C/B and 60 complementary A seam identities, and 60 equatorial P checks.
- 120 native directed-root seam checks.
- 180 scale-labelled histories (60 matched starts times three initial powers -32,0,32 of phi), each for 64 matched blocks.
- All 11,520 scaled sewing blocks including coordinate forward/inverse and reconstruction checks.
- 11,160 exact spiral recurrence and curvature checks, and 10,620 five-block direction returns.

Run Python 3 with NumPy and SymPy:

    OPENBLAS_NUM_THREADS=1 python iam_scalar_fold_sewing.py

The bundled JSON contains the exact coordinates of all 12 A/O/P track families, census and run time, with the run log. The 3.4-second replay runtime excludes the independent native phase reconstruction, which also executes and reports its own runtime. No repository changes were made.

## 7. Boundary of the claim

The scalar correction is implemented, retaining both arm magnitudes, phase lags, polarity, and the native successor. The scale-band identification is a specified mathematical extension of the existing finite phase graph, motivated by the stated scalar bounds and using the uniquely matching center-scale ratio. This is not an independent proof that actual physical propagation follows that gluing or that physical time maps to the band index. Neither the earlier raw repeated subdivision nor arbitrary free choices of transport generator are needed.

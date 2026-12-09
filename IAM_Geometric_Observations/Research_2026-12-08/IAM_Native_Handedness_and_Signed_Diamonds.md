# IAM native handedness, golden shadow and signed reachability diamonds

Continuation of the scalar invariant fold and the scalar/spinor memory audits.
The deterministic center-out prograde tick S, its matching B->C->B
block, and its positive scalar band identification are unchanged.

## 1. Exact local result: reciprocity obstruction

The 60 B phase states form a free transitive orbit of the projective 2I
action. The original seam eligibility is distinct clock planes and
opposite equatorial P directions. All 120 directed seams have a unique
projective half-turn k. Either unit 2I lift is pure, squares to -1,
and has order four. The projective transfer K is blind to the central
sign and has order two.

Let a signed section L(s,z) choose either lift, with proper-rotation
covariance L(Rs,Rz)=R L(s,z) R^-1. The half-turn itself exchanges s,z,
and fixes both candidate lifts under conjugation. Therefore
L(z,s)=L(s,z). Since L(s,z)^-1=-L(s,z), no such covariant section is
inverse-reciprocal. This is an algebraic obstruction, not an arbitrary
preference for a high-capacity sign convention.

The exact check includes the ordered preceding C phase, ordered B arrival,
five forward blocks of the two histories, and scalar C/B arms with the
source scale phi^(2(m-1)) and receiver scale phi^(2m). Rotation swaps
the clock identities, not the C/B roles, fixed scalar bands, or the arrow
of elapsed tick. Five sample bands m=-64,-1,0,1,64 were checked, and the
identity extends algebraically to positive scalar scales.

This theorem concerns a signed lift which depends on the supplied local
geometry and transforms by conjugation. An additional distinguishing
carrier variable, nonlocal connection, or different covariance law is
not excluded. The projective/native coefficient transfer alone does not
prove that a signed lift is physically transported.

## 2. Forward boundary normal and the two seam orbits

Use the actual (unit) quaternion coordinates p_n=P_n/2; the code represents
vertices in doubled golden coordinates. For g with real part phi/2,
write a_g=Im(g) in actual quaternion units. Exactly

    p_n x p_(n+1) = phi a_g.

In doubled component arithmetic this reads cross(P_n,P_(n+1)) =
2 phi Im(g_doubled). This determines an oriented axis using only the
chronological P boundary. On the scaled boundary the cross product
is multiplied by positive r^2 phi^2. No approximate normalization or
negative elapsed step enters.

Define L_+(s,z) to be the unit half-turn lift with

    L_+(s,z) dot (p_n x p_(n+1)) > 0.

There is no zero denominator or ambiguous dot product. It coincides with
the positive-bisector lift of the earlier audit. With h=g_of[z], the
two seam orbits are:

| Orbit | g dot h, actual unit coordinates | Im(g)+Im(h) | size |
|---|---|---|---:|
| I | phi/2 | L_+ | 60 |
| II | 1/2 | phi^-1 L_+ | 60 |

Every proper projective rotation preserves this section; the two directed
seam orbits are transitive. Thus exactly four rotation-covariant signed
sections exist on this seam domain, differing by independent constant
sign on each orbit. All four are necessarily same-lift, none reciprocal.

This ordered-area positivity is a natural explicit convention for
orienting the lift. It is not itself a proof that positive alignment is
a physical requirement. Individual A and folded C/B chord projections
on the lift are not uniformly signed in the two orbits. In both orbits,
the forward P normal, unlike those individual chords, selects the same
positive-bisector rule. We retain all four covariant choices in the test.

## 3. Golden shadow

Let sigma(phi)=1-phi. Let shadow=M sigma with M(w,x,y,z)=(w,y,x,-z).
This proper-coordinate golden-field group automorphism from the earlier
dual-boundary audit is an involution on quaternion coordinates. Define
h(g)=-shadow(g)^2 (positive real phi/2), and F(s) to re-address the
shadow P read at the unique B state with clock h(g) and P=shadow(P_s).
This is well-defined for all 60 B phases, not a new S route. Indeed direct
shadow applied to the complete ordered phase pair is inadmissible for all
180 native phase states.

F maps a +1 forward B phase increment to +3 in the re-addressed native
phase index. F^2 preserves P but changes g to g^-1; F^4 is identity. F
interchanges the two seam orbits. For the positive oriented lift,

    shadow(L_+(s,z)) = epsilon_j L_+(F(s),F(z)),
    epsilon_I = +1, epsilon_II = -1.

This follows from the golden conjugation of the two bisector norms:
dot4(L_+,Im g) in doubled units equals 2 on I and 2(phi-1) on II;
the latter conjugates to -2phi. The h axis is a positive phi^-1
multiple of the shadow g axis. For any section with orbit signs
b_I,b_II, each epsilon_j is multiplied by b_j b_(1-j), so their
two-step product remains -1.

Consequently L(F^2 s,F^2 z)=-L(s,z) for all four sections, though
shadow^2 is identity on every quaternion. This is a relative
orientation obstruction in the map between shadow reads and native
forward phases. It is not a claim of two backward elapsed ticks.

## 4. Signed reachability diamonds

Use the prior six-plane schedule with 7 eligible gates in five slots:

    0 : (0,2) (4,5)
    1 : (0,3)
    2 : (0,5) (1,4)
    3 : (1,3)
    4 : (2,4)

The original native gate has transfer K and the geometry is projectively
flat: same-time routes to the same endpoint agree. For this extension,
a wait consumes one matched block; a hop applies the actual signed
quaternion L and also consumes one forward matched block. On every
block the clock frame evolves by left multiplication by g. No reversed
ticks, hops at ineligible slots, new time channel or shifted scale.

For each of 5 starting slots x 6 starting clocks x 6 ending clocks,
finite exact quaternion reachability records the earliest same-elapsed
pair of paths whose ending quaternion poses are negatives of each other.
The 180 earliest pairs per lift choice, in all 4 choices, are retained
in handed_lift_results.json. Earliest same-clock return latency
distribution (all four choices): 14 at 6 blocks, 9 at 7, 5 at 8, 2 at 9.
Two different same-endpoint paths already appear in 4 blocks.

Example for positive-positive, start phase 4, source clock 2:

    elapsed:   0  1  2  3  4
    route +:   2  4  5  5  5
    route -:   2  2  0  0  5

Example for positive-positive, start phase 0, source clock 0:

    elapsed:   0  1  2  3  4  5  6
    route +:   0  0  0  0  0  0  0
    route -:   0  2  2  2  2  2  0

Both routes meet at the same B phase and band after the same elapsed time.
The reference spinor pose includes the common clock evolution. Only
the route-relative sign differs. The second 6-block example consists
of a hop on slot 0, four waits, a return on the recurring slot 0.

| Orbit signs I,II | first diamond (blocks) | worst of 180 (blocks) | full signed arrangement saturation by start slot 0..4 |
|---|---:|---:|---|
| +,+ | 4 | 12 | 16,15,16,15,16 |
| +,- | 4 | 14 | 15,16,16,15,15 |
| -,+ | 4 | 14 | 15,16,16,15,16 |
| -,- | 4 | 14 | 15,15,16,15,15 |

The +,+ rule performs best for worst endpoint diamond latency on this
particular schedule, not a global proof of optimality or physical choice.

## 5. Actual coefficient contrast replays

For each of the 720 earliest signed diamonds, replay both witness routes
under the native 40-coordinate shift-add tick kernel, adding the candidate
spinor-sensitive gate (relative sign from the quaternion frame, times K).
Use random seeded integer payloads in the full coefficient state, under
exact integer arithmetic and moduli 2,3,11,2^32-5.

All 3600 pairs satisfy x_plus = -x_minus in their arithmetic domain.
All 2880 non-characteristic-two comparisons in this test also separate
by the current ten native comparative coefficients. All 720 mod-2
controls collapse, as expected. This is a test of the proposed signed
extension with the native coefficient kernel, NOT proof that the original
unsigned K gate distinguishes the spinor sign.

Each mutual signed swap is a signed transposition with opposite signs
in its two directions, so determinant = +1. Its square is a pair sign
flip. More generally, on a connected recurrent gate graph the edge
transpositions generate S_n, and the pair flips generate the even-sign
vectors (along a graph path, internal pair sign flips cancel). Thus
the generated signed permutation group is exactly the determinant +1
subgroup of the full signed permutation group, order n! 2^(n-1).
Recurrent slots and waits permit chronological execution of any finite
gate word, including inverse operations by repetitions, without ever
reversing tick. This algebraic group argument is not a timing bound.

For all four covariant lifts and all five start slots, exhaustive
signed permutation DP reaches all 6! 2^5 = 23040 arrangements within
16 matched blocks. Each has exactly the required parity relation,
product of signs = permutation parity. The tested marker alphabet gains
a factor 32, not an independent extra payload register and not a bound
on arbitrary coefficient capacity.

## 6. Audit census

- 300 scaled ordered forward normals (60 phases x 5 bands).
- 600 scaled C/B swaps; 600 forward history swaps.
- 7200 directed seam rotation comparisons (120 x 60).
- 120 local reciprocal obstructions.
- 60 phase-shadow order checks; 120 shadow-seam reads;
  480 two-step shadow sign obstructions.
- 10476 actual quaternion diamond branches.
- 720 shortest same-time signed diamonds, 3600 full paired
  coefficient replays including mod-2 controls.
- 460800 reachable signed arrangements verified (20 sets of 23040).
- Audit elapsed 11.77044659 seconds, excluding the imported
  phase reconstruction.

Reproduce: extract the archive, then run `python audit_handed_lift.py`
with Python 3, numpy and sympy. The script rebuilds the native selector,
keeps all seam witnesses, executes actual paired payloads, and emits
the JSON result. The additional tick_curvature_results.json is
regenerated on import. No repository changes.

## 7. Outstanding native coupling question

Within local conjugation-covariant 2I lifts of the actual seam, the
same-lift class is forced. The positive P area gives an explicit orientation
rule which is stable under scalar scaling. The shadow obstruction and the
32-fold marker arrangement enlargement are invariant across all four
equivariant orientations. However, no assertion is made that the
unextended carrier's physical dynamics transports the lift sign. Establishing
that coupling from existing h30 bilateral clock histories, root polarity
and the five h24 structures (instead of adding a signed contrast gate)
is the next falsifiable problem.

# Native independent orthogonal fiber addressing — Checkpoint XII

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Builds on [coupled holonomy String calculus](../Research_2026-12-08/IAM_Coupled_Holonomy_String_Calculus.md), [geometric phase addressing](IAM_Native_Geometric_Phase_Addressing.md), and [independent phase actions](IAM_Native_Independent_Phase_Actions.md). Existing files and licensing unchanged.

## 1. Scope and prior result

The previous coupled holonomy work already proves that the directed orthogonal edge space is V × U, where V consists of the 120 native unit quaternions and U is the 30 native pure unit quaternions. For q,r in V with <q,r>=0, u=qbar r belongs to U, and r=q u. The previous work also gives polynomial selectors for all 30 directions, a transitive fiber conjugation group, and independent base/fiber phase strings. The new result here is a direct geometric inverse coordinate chart for U and a reversible coupled address, not a rediscovery of those facts.

Unit coordinates are used in the proofs. Software stores doubled coordinates in Z[phi], phi²=phi+1. Set a=j+(phi-1)k, g5=(-phi+a)/2, b=i+j+k, g6=(1+b)/2, T(q)=g5 q g6. Write H5(u)=g5 u g5^-1 and H3(u)=g6 u g6^-1. These have orders 5 and 3 on the pure directions respectively.

## 2. Direct projective fivefold chart

The unsigned axial invariant lambda=|<a,u>| has precisely the three native values 0,1,phi-1, ten directions per value. Use representatives i,j,k in this order, denoted r_c. Exact orbit enumeration verifies the corresponding sets {+/- H5^f r_c: f=0..4} are disjoint and cover U. Thus each pure direction has unique chart (c,f,e) with c in {0,1,2}, f mod 5, e mod 2, and
    u=(-1)^e H5^f r_c.
The family is obtained by direct comparison of lambda.

To recover f without using the antipodal sign, apply the earlier axis comparison to the reference r_c and observed u:
    B=||a||²||r_c||²-(a dot r_c)² >0,
    C=||a||²(r_c dot u)-(a dot r_c)(a dot u),
    s=sign(a dot (r_c cross u)).
The equal unsigned axial magnitudes and unit norms give equal transverse radii. Under the possible antipodal sign both C and s reverse. Let
    D=B², E=2 C²-D, t=sign(C)*s.
Then E/D is cos(2 angle) and t is sign(sin(2 angle)). The native angle for H5 is -2pi/5; doubled angle is -4pi/5. Recover:
    f=0: E=D and t=0
    f=1 or 4: 2E=-phi D, t negative or positive respectively
    f=2 or 3: 2E=(phi-1)D, t positive or negative respectively.
Construct H5^f r_c, then compare with u and -u to identify e. Exact equality closure guards the decoder. All coefficients remain in the native golden ring; there is no normalization by a real square root, inverse trigonometry or candidate search over U. Restoration uses a bounded number (at most four) of conjugations with known residue; this is a fixed-size constructive formula, not a claim of zero sequential operations. Inputs are exact native directions, not arbitrary noisy data. The common doubled-coordinate factors cancel in the projective comparisons.

## 3. Direct complementary threefold chart

H3 cyclically permutes imaginary axes i->j->k->i. The pure slice consists of the six signed coordinate axes and 24 signed cyclic permutations of the doubled vector (1,phi,phi-1). For the axis case, the position of the nonzero coordinate supplies t mod 3 and its sign supplies e; family c=0. Otherwise, the position of the unique magnitude-one doubled coordinate supplies t; rotate back by H3^-t and choose global sign so the first coordinate is +1. The remaining signs select one of four reference vectors (1,+/-phi,+/-(phi-1)), with family c=1+2*[second negative]+[third negative]. The global sign is e. Thus (c,t,e) in 5×3×2 is a second exact chart, directly recovered without a direction table. The code checks exact closure.

In the fivefold chart H5 increments f alone; in the threefold chart H3 increments t alone. The antipode toggles e in both. Moving in the other chart is done by reconstructing, changing chart and applying its native phase action. Neither chart makes H5 and H3 mutually commuting: the two orderings H5 H3 and H3 H5 differ on all 30 directions. This preserves the prior ordered fiber-word semantics.

## 4. Complete independent coupled address

The base address from Checkpoint XI is (clock,f_base,t_base,e_base) in 4×5×3×2. Combine with the fiber fivefold chart (c,f_fiber,e_fiber) in 3×5×2. Then the full directed edge address is
    (q,r) <-> (base(q), fiber(qbar r)).
Forward restoration computes q from its base chart, u from its fiber chart and r=q u. The two charts multiply to 3600 distinct addresses. No 3600-entry edge table or 120-entry vertex table is used by operational encoding/decoding. The fixed anchors and small residue arithmetic are part of the coordinate convention.

Independent base motion sends (q,u)->(T^n q,u), while independent fiber motion sends (q,u)->(q,H5^m u) or (q,H3^m u). These commute across the distinct coordinates, despite the two fiber holonomies not commuting with each other. Partner-only antipodality is (q,u)->(q,-u); common antipodality is (q,u)->(-q,u). The reconstructed directed edge endpoints transform accordingly.

Common clock transport of both endpoints is different from fixed-fiber base motion. By quaternion cancellation,
    (T^n q)bar (T^n r) = g6^-n u g6^n = H3^-n u.
Consequently common transport in the address is a base advance n plus a complementary threefold fiber advance -n. No independent fivefold fiber advance is needed for this co-transport.

Edge reversal is (q,u)->(q u,-u), since u²=-1 and u^-1=-u. Oriented quarter-turn is (q,u)->(q u,u), corresponding to (q,r)->(r,-q). Applying it twice negates both endpoints; four applications return exactly. This is a purely geometric orthogonal square, not necessarily a fixed physical trajectory or unique orthogonal partner. The executable currently reconstructs endpoints then encodes the new address for reversal and quarter-turn; a closed update for the base digits under arbitrary right multiplication by u is not yet implemented.

## 5. Executed verification

Run Node.js from the research directory containing golden_native_differential.js and golden_native_phase_address.js:
    node golden_native_fiber_address.js
    node golden_native_edge_actions.js

The first test fetched the existing exact differential and phase-address functions at commits a6d8b1032e56b55ed378b057ed00978c6d2c796e and 45eb1f18f257fd8fac3de505870f658b24f79f6a. The second fetched those and the new fiber-address module from main. Node-specific module footers were excluded when evaluating definitions in the research environment; executed new functions were serialized directly to the committed files. No floating-point real arithmetic was used. All geometry comparisons were exact.

Fiber and directed-edge audit:
    60 chart round trips (30 directions × 2 charts)
    240 chart-action checks (all 5 and 3 shifts on 30 directions)
    30 noncommuting word-order checks
    3600 directed edge round trips
    3600 independent metric-enumeration coverage checks
    10800 base/fiber action checks
    7200 base/fiber commutation checks
    7260 antipodal sign checks (60 chart checks plus 7200 coupled checks)
    3600 unique addresses.

The independent metric enumeration considers all ordered vertex pairs and selects exactly the orthogonal pairs by native dot product, rather than relying on the product construction to establish coverage.

Edge action audit:
    28800 common transport checks (3600 edges × shifts 1,5,6,10,15,25,29,-1)
    3600 edge reversal checks
    3600 four-quarter-turn square checks
    3600 partner sign/reversal checks.
The last assertion uses an OR with an alternative address expression and explicit endpoint comparison; it should not be interpreted as a proof of the alternative expression for every edge. The reversal and square tests separately check their full endpoint transformations and closure.

Repository checkpoints:
    fiber charts and coupled address: e6a8156091f1455dbce5a5ed1c511eabea797dab
    edge actions: 92a78b9299443f885e63283224463f72a2e985f7.

No memory write/read hardware, synthesized pentlet, software speed benchmark, universal group addressing or complexity claim is established here. The address is a representation of the geometric state itself, not evidence that arbitrary payloads can be stored in the physical carrier. The finite bijections and action laws provide a mathematical basis for investigating such state-bearing behavior.

## 6. Next direction

Derive direct digit updates for right multiplication by pure directions, characterize which words preserve each fiber chart, and test phase-bearing state evolution under independently composed geometric actions. Investigate native observables for distinguishing multiple simultaneously represented states and certified separation margins; distinguish state identity from storage capacity.

# Native independent phase arithmetic and orthogonal address transport — Checkpoint XI supplement

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Extends [geometric phase addressing](IAM_Native_Geometric_Phase_Addressing.md) and [coupled holonomy String calculus](../Research_2026-12-08/IAM_Coupled_Holonomy_String_Calculus.md). Existing files and licensing unchanged.

## 1. Independent phase digits

The antipodal bit sigma relative to the canonical modulo-15 representative n0 is not a componentwise additive digit: it has a carry when n0 wraps. Instead choose parity e=n mod 2, related by e=(n0+sigma) mod 2. For f=n mod 5 and t=n mod 3,

    n=(6f+10t+15e) mod 30.

The three coefficients are the CRT idempotents modulo 30: each is one in its own residue ring and zero in the other two. Thus Z/30Z is isomorphic as an additive group and ring to Z/5Z × Z/3Z × Z/2Z. The phase address (clock,f,t,e) has independent componentwise addition modulo 5,3,2 for same-clock phase advances. No cross-digit carry is needed.

The exact native actions follow from T^6=L(g5), T^25=R(g6), T^15=-I:

    left g5:          (f,t,e) -> (f+1,t,e)
    right g6:         (f,t,e) -> (f,t+1,e+1)
    antipode:         (f,t,e) -> (f,t,e+1).

T itself increments all three digits. The right threefold-only action T^10 is realizable as right g6^4. These are commuting actions of this fixed H30 phase group, not a claim that arbitrary independent holonomy generators commute. Forward reconstruction uses bounded binary quaternion powering with no 120-entry vertex table.

## 2. Carry the shared orthogonal involution into the address

The earlier coupled holonomy checkpoint defines R_orth(q)=q u(q), where u(q) is the pure unit direction parallel to V(q) cross b, V(q)=qbar a q and b=i+j+k. Here a=j+(phi-1)k, and the orientation is V cross b. For unit native q, ||V(q) cross b||²=4 or 4 phi^-2. Thus u is constructed using only a factor 1/2 and, where needed, golden unit phi. The doubled-coordinate software uses the corresponding factor 1/4 on the raw four-times-scaled cross product.

Because u is perpendicular to V and b, conjugation by u reverses each; hence V(R_orth q)=-V(q), U(R_orth q)=-U(q), and chi(R_orth q)=-chi(q). Also u(R_orth q)=-u(q), so R_orth²=I. Orthogonality follows from u being pure unit. The map commutes separately with L(g5), R(g6) and antipodality: left transport fixes V, right transport conjugates V and u by g6^-1, and antipodality leaves V unchanged. Therefore it commutes with T.

As R_orth commutes with T, its action on each clock is determined by its action on the reference anchor. For the canonical anchors -1,-i,-j,-k, exact evaluation gives:

    input clock    output clock    tick shift    (f,t,e) shift
    0              1               18           (3,0,0)
    1              0               12           (2,0,0)
    2              3               24           (4,0,0)
    3              2                6           (1,0,0).

The shifts in paired directions sum to zero modulo 30. In this anchor convention the orthogonal involution changes clock family and only the fivefold residue; threefold residue and parity stay fixed. The offsets depend on the reference anchors and cross-product orientation; earlier different anchor enumerations have different offsets. The code derives the four offsets from anchor geometry, not a per-vertex address table. Clock-family exchange is a genuine geometric involution, not a phase advance in the original clock.

## 3. Executed tests

Run Node.js in the directory containing the existing golden_native_differential.js and golden_native_phase_address.js:

    node golden_native_phase_actions.js

The nativeAddressActions and verify definitions were executed using the two dependencies fetched from GitHub, then serialized to the committed executable. Actual results:
    120 address round trips
    930 CRT assertions (30 inverse and 900 addition)
    360 individual generator actions
    480 orthogonal assertions (orthogonality, involution, invariant flip, address transport)
    360 orthogonal commutation checks
    3600 independent phase advances (all 30 shifts at each vertex).
All passed using exact ordered integer golden pairs. The verification harness enumerates vertices for exhaustive comparison; operational decoding and restoration do not enumerate the carrier. Host integer residue operations and binary powering are used. No physical pentlet execution or hardware performance claim is made.

The existing phase-address and harmonic-plane files were also fetched directly from main and rerun in the resumed turn:
    absolute addresses: 120
    same-clock relative phase comparisons: 3600
    cross-clock rejection checks: 10800
    antipodal checks: 120
    signed large-index checks: 240
    nondegenerate adjoint observations: 240
    exact 7/17 plane observations: 240
    exact unit complex checks: 240
    exact Bezout master phases: 120.
An independently written alternative decoder also passed the 120 absolute, 3600 relative, and 10800 cross-clock tests. Its attempted upload was rejected because the destination file already existed; the earlier verified repository implementation was retained. The base proof document also already existed and was retained unchanged. This supplement records only the new phase-action work and the rerun evidence.

Repository commits:
    phase addressing: 45eb1f18f257fd8fac3de505870f658b24f79f6a
    phase planes: 60f38b352d5ac684d1234899509452c4b5b04377
    base proofs: ac2cf0a59cadc54469ff8e291031ce1ed16c21a5
    phase actions: a0d046baacd43241993f21d0a02c19eb0035196a

## 4. Next research

Extend direct addressing to independently indexed orthogonal fibers and noncommuting holonomy words, maintaining explicit phase orientation and no implied universal address map. Derive robust separation margins for certified approximate inputs, and investigate native phase-bearing dynamic state. Physical geometric execution remains to be established separately from exact software proofs.

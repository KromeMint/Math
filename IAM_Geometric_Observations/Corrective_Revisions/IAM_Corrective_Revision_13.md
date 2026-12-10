# IAM Corrective Revision 13 — coupled comparison modulo terminal writes

## Scope and preserved contract
Optional extension of Revision 12 for binary and ternary fields. Compare 36 existing scalar coefficients: five folded contrasts, two direct quadratures, and two upstream direct String coordinates. Omit the terminal String coordinate of four scalars. No new resident memory, extra seams, independent phase advance or elapsed clock history. The existing coupled matched-block tick and dual-arm nonlinear gate are unchanged. Fixed geometric programs, host ordering/scheduling, temporary comparison readouts and conventional multiplication remain. Not a hardware implementation, and no all-domain or arbitrary-write claim.

## Exact coupled quotient
Use the compact direct basis (a,b,c,q0,q1) and the original five folded contrasts. The terminal injection c is fixed by U and is annihilated by the other direct duals. Write the two upstream coefficients as A,B and the quadratures as Q0,Q1. With mass M = F*MV, the exact contrast-only step is

- F' = V F (five vectors as rows),
- Q0' = Q1, Q1' = -Q0,
- A' = A + M - Q0,
- B' = B + A + M - Q0.

Multiply every four-vector by the existing L after this contrast step. This is derived directly from CD[10], Tjoint and the original direct/folded basis. In particular, the quadrature contribution cannot be discarded. The omitted terminal direction is invariant under the linear update and all existing nonlinear gates add only into it. Antipodal seam changes are common local sign changes. Let C be the nine-by-nine quotient contrast matrix and T=C tensor L; the new comparator classifies the orbit of the 36-coordinate quotient under T and common negation, and is insensitive to arbitrary terminal-only writes. Canonical geometric frames can introduce a sign between consecutive local observations; the audit compares up to this sign, as required by the signed quotient.

Maximality under the explicitly stronger contract of arbitrary terminal-only increments: any invariant f that is unchanged by all translations of the four terminal coefficients factors through the quotient by that four-dimensional subspace. The comparator separates the signed clock orbits of this quotient exactly, so no finer invariant can be both signed-clock invariant and invariant to every such increment. This does not prove the existing particular gate generates every possible terminal increment on each fixed source state, nor that the terminal information is absent or unrecoverable under other contracts.

## Complete separation
Binary: C has order 28, L has order 15, T has order 420. T^28 fixes C and multiplies all nine vectors by a primitive F16 scalar (gcd(28,15)=1). Normalize by the first nonzero vector's polynomial cofactor as in Revision 12. In F16 this is its inverse, including the all-zero control handled separately. Normalization separates the common scalar subgroup exactly. Compare the minimum normalized tuple over 28 contrast representatives, covering the quotient by the order-15 scalar subgroup. Sign is trivial.

Ternary: C and T have order 60 and common negation adds an independent sign, giving order 120. C^12 fixes both upstream vectors and the two quadratures in the contrast step; the folded spectral directions of Revision 12 have eigenvalues zeta^j. Thus T^12 multiplies these nine spectral vectors by powers of eta=zeta^12 with weights (1,2,3,4,0,1,1,1,1) (phi^24=1). The same weighted reference normalization of Revision 12 is complete for this order-five subgroup: equality of reference fifth powers gives a fifth-root ratio and the normalized components force every other component to transform with its prescribed weight. If no moving component is nonzero, the tuple is fixed. Twelve forward representatives and two common signs cover the quotient by the subgroup. The minimum signature is consequently a complete signed-clock orbit invariant. The selector uses hypothetical arithmetic representatives, not physical backward ticks or extra carrier state.

## Fresh executed results
Burnside ranks on all 36x36 signed matrices: binary 68,719,476,736 states, 420 group elements, 164,577,554 equivalence classes; fixed dimension multiplicities {0:392,12:12,16:6,24:8,28:1,36:1}. Ternary 150,094,635,296,999,121 states, 120 group elements, 1,251,360,605,399,629 classes; multiplicities {0:75,4:36,8:3,20:2,28:3,36:1}. These counts are exact, not exhaustive payload-state enumeration.

Independent full matrix-orbit oracle: 286 binary and 871 ternary sparse/dense states; 425 sampled distinct orbits in total; 2,314 invariance checks. No incorrect merges or separations. Initial live test incorrectly demanded identical sign in consecutive canonical frames; corrected the test to allow the common sign as required by the quotient. Initial failure log retained. This does not weaken the orbit-key invariance test.

Both six-carrier layouts, two seeds in each field: eight randomized live sorting trials (344 blocks, 120 comparisons, 82,560 full-state and 82,560 selective subspace comparisons via independent arithmetic replay, 8,256 mass checks, 1,920 endpoint checks, 144 nonlinear gate invocations, all nonzero, and 144 individual tick/terminal-write/sign checks). All passed. Four further targeted live trials (172 blocks, 60 comparisons) placed six distinct upstream-only states with identical Revision 12 passive keys; all six new keys distinct, all four sorts passed. Targeted fixtures have zero mass so their nonlinear responses are zero; active nonzero gate tests are the randomized trials. Targeted trials check final ordering and invariant-key multiset, not independent raw arithmetic replay. Combined test runtime 27.373506 s excluding imports. No complete historical suite rerun.

## Reproduction
From IAM_Testbench with existing dependencies:
```
sha256sum -c REVISION13_SHA256SUMS.txt
PYTHONDONTWRITEBYTECODE=1 python engine/audit_active_quotient.py --output /tmp/iam13-audit.json
```

The comparator is optional, only F2/F3. Next: investigate a separate terminal-result observation contract rather than incorrectly forcing write-sensitive information to be invariant under its own arbitrary updates. Reduce comparison overhead and replace host scheduling only when justified by the existing seam geometry. Independent physical scheduling, individual-tick propagation, scalar-band consistency and hardware remain open.

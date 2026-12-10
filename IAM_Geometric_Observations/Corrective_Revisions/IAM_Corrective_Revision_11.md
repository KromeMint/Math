# IAM Corrective Revision 11 — relational comparative predicate

## Scope and provenance
Additive optional software path on Revision 10. All existing carrier and routing code is unchanged. The new predicate reads only the existing mass and two direct quadratures; no new resident state, tag, address, clock counter, or seam. Fixed host tree scheduling, temporary readouts and ordinary nonlinear integer multiplication remain. No repository changes.

## Mathematics
The boundary algebra is Z[phi,z] with phi²=phi+1, z²=(phi−1)z−1. The existing transport L multiplies by lambda=phi² z, a unit of absolute norm 1. Modulo 2 the orbit of 1 under L has 15 distinct elements, returning at step 15 (verified from the stored L). Therefore all nonzero masses lie in a single orbit and no mass-only L-invariant predicate distinguishes them.

For x=a+bz, write R(x)=a²+(phi−1)ab+b²=u+v phi. Under z inversion, xbar=a+(phi−1)b−bz. Define x#=xbar[(u+v)−v phi]. Then x# x=N(x) exactly. This is the product of the three other algebraic conjugates, hence (xy)#=x# y#, even after reduction into residue rings with zero divisors. In particular lambda# lambda=1 and (lambda x)# lambda y=x# y; no division by x is performed. Also (-x)#=−x#.

The existing coupled transport and nonlinear gate give M'=LM, Q0'=LQ1, Q1'=−LQ0, up to a common antipodal sign. Mass and quadrature are unaffected by the gate because the terminal dynamic mode lies in their read kernels. Use p=M#Q0, q=M#Q1, c=Q0#Q1, d=Q1#Q0. Let v=(N(Q0),N(Q1),p,q,c,d). A clock block acts as rho(v)=(N(Q1),N(Q0),q,−p,−d,−c). rho^4=identity; common antipodal sign cancels. Key=(N(M), min_lex{v,rho(v),rho²(v),rho³(v)}). Residues are represented by canonical integers. The lexicographic ordering is a chosen host convention, not an intrinsic ordered finite field. The fourfold canonicalization uses no elapsed-tick inversion and no payload history. No mass or quadrature division, including in zero-divisor rings. The predicate is invariant under the actual matched-block evolution and signed exchange, provided no external writes alter these observables. It is not invariant under arbitrary injection.

## Exhaustive arithmetic audit
With M=1, all 256 binary and 6,561 ternary ordered quadrature pairs checked for forward and common-sign invariance, and every field element checked for x#x=N(x). Binary: 136 distinct keys, exactly the unordered pair count 16*17/2. Ternary: 1,641 keys, exactly (81²+3)/4, the fourfold orbit count with only (0,0) fixed by nonidentity rotation. The mass-only key is constant on both fixed-mass populations.

Independent full binary triple census: all 4,096 triples (M,Q0,Q1) partition into 146 forward orbits, 136 nonzero-mass and 10 zero-mass. Orbit sizes 1 (one orbit), 15 (17), 30 (128). Every orbit has exactly one signature and no two distinct orbits have the same signature. This is complete classification of this 12-bit observed subspace modulo common forward evolution, NOT all 40 resident binary coefficients. Explicit ternary counterexample: M=(0,0,0,1) versus (0,0,1,0) with both quadratures zero; equal keys but distinct forward/common-sign orbits. Thus not a complete invariant in general; no claim of unique content addressing. The audit dictionaries are test-only.

## Live validation
One deterministic six-carrier trial per layout per domain (14 total), with m=2,3,5,11,25, 2^256−189, and exact 4096-bit input. Both layouts: 15 comparisons and 43 matched blocks per trial. All 14 sorted key multisets correctly; all six initial keys distinct in each trial. Binary and mod 5 absolute mass norms had one distinct key in each layout; new predicate distinguished all six. Ternary two to six; mod 11 five to six; mod 25 four to six; wide cases already six. The live sorter chooses exchanges from resident values, no identity labels. Independent selected-route replay against existing full-state oracle: 602 blocks, 144480 full-state checks, 144480 subspace checks, 14448 mass checks, 3360 endpoint checks, 228 nonlinear gates, 210 comparison decisions. 168 separate live tick/sign checks. No mismatch. Runtime 7.674 s for arithmetic and live audit after imports; binary orbit census 0.531 s after imports. Not a timing benchmark or hardware result. Sorting run checks final keys, independent route replay checks the arithmetic. No arbitrary writes during sorting. No historical suite rerun.

## Reproduction
From IAM_Testbench with existing dependencies:
```
sha256sum -c REVISION11_SHA256SUMS.txt
PYTHONDONTWRITEBYTECODE=1 python engine/audit_relative_comparison.py --output /tmp/iam11-relative.json
PYTHONDONTWRITEBYTECODE=1 python engine/audit_binary_relational_orbits.py --output /tmp/iam11-orbits.json
```
Use `relative_comparison.sort_relative(carriers,m)` instead of `content_sort.sort_mass` for optional relational ordering. Existing tree schedule remains unchanged. Next: characterize complementary mode invariants outside the observed subspace, and evaluate the cost and possible local scheduling of the compare-exchange rather than treating a chosen ordering as an intrinsic address. Hardware and individual tick execution remain outstanding.

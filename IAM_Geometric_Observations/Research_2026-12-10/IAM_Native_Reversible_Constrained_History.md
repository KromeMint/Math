# Native reversible constrained history — Checkpoint XVI

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Extends [constrained boundary history](IAM_Native_Constrained_Boundary_History.md), [reversible geometric history](IAM_Native_Reversible_Geometric_History_Strings.md), and [orthogonal fiber addressing](IAM_Native_Orthogonal_Fiber_Addressing.md). Existing files and licensing unchanged.

## 1. Boundary reduction and direct powering

Let U be the 30 native pure unit quaternions. The previous checkpoint defines N_n(w) for paths forbidding consecutive inverse directions and B_n(w) for paths forbidding consecutive equal or inverse directions. H_n(w;p) adds the constraint from a preceding pure direction p. H_0(w;p)=delta_1(w). Unit coordinates are used in proofs; software carries doubled coordinates as exact golden coefficient pairs.

Directed exclusion gives H_n(w;p)=N_n(w)-H_(n-1)(p w;-p). Applying the boundary transformation twice gives (-p)(p w)=w and restores p. Therefore for n>=2,
    H_n(w;p)=N_n(w)-N_(n-1)(p w)+H_(n-2)(w;p).
Axis exclusion gives H_n(w;p)=B_n(w)-H_(n-1)(p w;-p)-H_(n-1)(-p w;p). The preceding sign is immaterial under this rule. For n>=1, negating the first direction preserves all axis constraints and negates the endpoint, so H_n is antipodally even. Hence for n>=2,
    H_n(w;p)=B_n(w)-2 H_(n-1)(p w;p).
At n=1 the correct correction is delta_1(p w)+delta_1(-p w), not twice delta_1(p w). This is resolved in the algebraic recurrence by using the symmetrized artificial empty value (delta_1+delta_-1)/2, while returning the actual unsymmetrized empty-history value at n=0.

For both cases define a=1 or 2 respectively, F_n=N_n or B_n for n>=1, and F_0=delta_1 or (delta_1+delta_-1)/2 respectively. Put L_-1=0, L_0=F_0, and L_n=F_n+a² L_(n-2) for n>=1. Then
    H_n(w;p)=L_n(w)-a L_(n-1)(p w), n>=1.
Proof: for directed exclusion substitute the L recurrence; the n=1 boundary and n=0 value agree, and induction gives the second-order relation. For axis exclusion, the L strings are even, so substituting the first-order relation at p w gives L_n(w)-a L_(n-1)(p w) by p²=-1; the artificial initial value yields the correct n=1 correction. All positive lengths therefore agree with the actual boundary counts.

The five scalar families and four eigenmodes of Checkpoint XV are unchanged. For each lambda in {30,6,-10,0}, let s_0=1,s_1=lambda,s_2=lambda²-d, s_n=lambda s_(n-1)-mu s_(n-2), where (d,mu)=(30,29) or (60,56). Let ell_n=s_n+a² ell_(n-2), ell_-1=0,ell_0=1. The state (s_n,s_(n-1),ell_n,ell_(n-1)) advances for n>=2 via

    [[lambda,-mu,0,0],
     [1,0,0,0],
     [lambda,-mu,0,a²],
     [0,0,1,0]].

Its n=2 initial state is (lambda²-d,lambda,lambda²-d+a²,lambda). Use binary matrix powering and the exact mode weights from Checkpoint XV to reconstruct the two cumulative five-family vectors. For the axis rule use the even projected weights. The implementation keeps their common denominator 120 until subtracting the boundary contribution; the resulting count is checked nonnegative and exactly divisible by 120. It calculates n=0 separately. Thus a specified conditioned count requires O(log n) fixed-size matrix multiplications, not O(log n) bit complexity, since integers grow with n. The two-vector summary is independent of w and p.

## 2. Exact constrained rank and inverse

Use the existing fiber chart (c,f,e) and canonical direction digit d=10c+2f+e, 0<=d<30. Antipodal sign toggles the low bit, so digit d^1 represents -U_d. A boundary digit p can be absent (null), or specify a preceding direction. Directed exclusion allows d != p^1; axis exclusion additionally requires d != p. With absent boundary all digits are allowed.

A record is (w,n,k,p,axis), where w is relative displacement, n is length, k is rank, p is the boundary digit, and axis selects the constraint. The total rank range is [0,F_n(w)) when p is absent, or [0,H_n(w;U_p)) when p is present. The rank ordering is lexicographic in the canonical direction digits, not an invariant phase independent of ordering.

For a permitted first digit d, the suffix displacement is v=U_d^-1 w and its boundary is now d. Its block size is H_(n-1)(v;U_d). Define
    O_d(w,n,p)=sum_(i<d, i permitted by p) H_(n-1)(U_i^-1 w;U_i).
The recurrence by first-direction conditioning proves that the permitted consecutive blocks partition the complete rank interval, ignoring zero-size blocks. Within the selected block the rank is k-O_d, with new boundary d. Induction from the sole empty record w=1,n=0,k=0 proves both rank and inverse. This does not enumerate the exponentially growing history ensemble. The implementation considers at most thirty candidate direction digits at each reconstruction step and retains a bounded cache of eight length/rule summaries (not a path-address table). It validates exact displacement using the existing geometric decoder and forward reconstruction. A full history record must carry growing integer k; it is not encoded in a fixed native quaternion.

## 3. Boundary reconditioning without full history expansion

Suppose the same known ordered path is to be represented under a new preceding boundary p'. Locate its first digit d and suffix rank j=k-O_d(w,n,p). If d is forbidden under p', reject. Otherwise
    k'=O_d(w,n,p')+j.
The endpoint and length are unchanged, and the suffix boundary is still d. All later path digits are therefore retained without decoding the suffix. For an empty path the rank remains zero for any valid preceding boundary. This gives an exact reconditioning operator, rather than treating a change in the boundary as a change in the actual word.

Prepending digit d to a tail record X first reconditions X to boundary d. With new external boundary p, require d allowed by p. Let the reconditioned tail rank be j. The new record has endpoint U_d w, length n+1, rank O_d(U_d w,n+1,p)+j, boundary p. Popping the first digit locates its block and returns the suffix record with boundary d. These operations are inverse given the original external boundary; they do not expand the old suffix. Reconditioning and prepend/pop inspect a bounded number of direction blocks, but their growing-integer arithmetic and summary calculation are not constant-time bit operations.

Concatenation decodes only the left operand, reconditions the right operand to the last direction of the left (or the original external boundary if the left is empty), and prepends the left digits in reverse order with the proper preceding boundaries. The seam is rejected if forbidden. Endpoint multiplication is ordered. Splitting at m pops m digits, encodes that prefix under the original boundary, and returns the already-conditioned remaining suffix. Joining the two restores the original record. This is not a constant-time arbitrary concatenation or append-at-end implementation.

## 4. Executed tests and reproduction

Run Node.js in the research directory:
    node golden_native_fast_boundary.js
    node golden_native_constrained_rank.js

Existing dependencies were fetched directly from GitHub; Node-specific module footers were omitted only when evaluating the function definitions in the research environment. The executed new definitions were serialized directly into the two committed executables. Arithmetic and reference assertions use exact golden pairs and BigInt; no floating-point real arithmetic or physical IAM execution was used.

Fast boundary audit:
- 50,400 comparisons against the previous eight-state boundary implementation (120 endpoints x 30 preceding directions x seven lengths 0..6 x two rules).
- 428 exact full-carrier mass checks (420 short and eight longer).
- 32 additional previous-implementation comparisons at lengths 17,64,128,1024 (four endpoints, one boundary direction, both rules).
All passed. The count formula is proved for all lengths; the large sample does not exhaust all long histories.

Constrained rank audit:
- 1,710 permitted ordered pairs, all ranked and decoded against independently enumerated lexicographic endpoint ranks.
- 48,750 independently enumerated admissible ordered triples across the two rules, with 3,315 exact individual rank/round-trip comparisons (all ranks at five representative endpoints, plus every 31st rank in other endpoint fibers).
- 480 independent complete rank-count coverage checks (both rules, lengths 2 and 3, all endpoints).
- 1,710 valid single-step boundary round trips over every boundary and first direction.
- 97 rejection tests (90 forbidden single-step boundary pairs, three invalid reconditioning cases, two forbidden concatenation seams and two out-of-range ranks).
- 32 deterministic longer history round trips, lengths 0,1,4,8,16,32,64,128, two trials at each length per rule (one with and one without initial boundary).
- 157 boundary reconditioning comparisons against full re-encoding.
- 1,012 successive pop/prepend inverse checks.
- 84 split and 84 seam-safe join checks.
All passed. The exhaustive triple enumeration checks total endpoint counts and selected individual ranks; it does not claim that every triple was independently rank-decoded. The reference enumeration builds a finite transition array only in the verification harness. The operational rank module constructs its directions from the existing geometric chart.

Commits:
    8c1597c59d88c818d4987626de45643190030924 (fast boundary)
    e8ff0c8a7bce0ec1d2f7f1091129b831d466eb39 (constrained rank and actions).

## 5. Scope and next

The mathematical contribution is the specific native geometric specialization of finite-state counting, enumerative ranking, and reversible boundary operations. The rank ordering and two local exclusion rules are selected research conventions. No novelty claim over general enumerative coding, physical memory persistence, synthesized hardware, measured speedup, or arbitrary constraint complexity is established. Next investigate a two-sided history boundary summary and the conditions for combining constrained path ensembles without individual member reconstruction, and characterize further geometric restrictions that admit finite native mode reductions.

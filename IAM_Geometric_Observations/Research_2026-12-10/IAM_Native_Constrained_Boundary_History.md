# Native constrained and boundary-conditioned geometric history — Checkpoint XV

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Extends [reversible geometric history Strings](IAM_Native_Reversible_Geometric_History_Strings.md) and [orthogonal composition fibers](IAM_Native_Orthogonal_Composition_Fibers.md). Existing files and licensing unchanged.

## 1. Two geometric constraints

Let V=2I be the 120 unit native quaternions and U its 30 pure unit directions. An ordered path has product w=u1...un, with ui in U. The native adjacency/count operator on functions of displacement is A f(w)=sum_(u in U) f(u^-1 w). Pure inverse is -u. Directed exclusion forbids u_(j+1)=-u_j, which is immediate return to the previous vertex. Axis exclusion forbids both u_(j+1)=u_j and u_(j+1)=-u_j, which excludes immediate return and arrival at the previous vertex's antipode. These are local path restrictions, not self-avoidance at all earlier vertices.

Write N_n for directed-exclusion counts and B_n for axis-exclusion counts. At n=0 both are delta_1, and at n=1 both are A delta_1. For n>=1 total counts are 30*29^(n-1) and 30*28^(n-1) respectively.

## 2. Second-order correction Strings

For directed exclusion, extend a valid path of length n-1 by one unrestricted direction, and subtract exactly those extensions reversing its final direction. At n=2 there are 30 such pairs and all end at identity, hence N_2=A^2 delta_1-30 delta_1. At n>=3, choose any valid length-(n-2) path. There are 29 allowed next directions, each with one forbidden reversing continuation returning to its current endpoint. Consequently N_n=A N_(n-1)-29 N_(n-2). Extension on the left gives the displayed operator convention and the same proof. This is the familiar nonbacktracking-walk recurrence for this regular Cayley graph, realized in the native String geometry.

For axis exclusion there are two forbidden continuations, returning to the previous endpoint or its antipode. At n=2, B_2=A^2 delta_1-30(delta_1+delta_-1). For n>=3 the analogous count is
    B_n=A B_(n-1)-28(I+J)B_(n-2),
where J f(w)=f(-w). For n>=1, negating the first direction bijects paths to w and -w while preserving the axis-exclusion rule. Thus J B_n=B_n, and the correction is 56 B_(n-2) at n>=3. Directed exclusion is not generally antipodally symmetric at even n; negating all directions preserves the rule and multiplies endpoint by (-1)^n, so odd lengths are symmetric.

## 3. Exact five-family quotient and mode constructors

Split the previous central class into +1 and -1. In order (+1,-1,pure,scalar magnitude 1/2,golden scalar magnitude phi/2 or (phi-1)/2), the class sizes are (1,1,30,40,48). Direct evaluation on all vertices verifies the operator rows

    M=[[0,0,30,0,0],
       [0,0,30,0,0],
       [1,1,4,8,16],
       [0,0,6,12,12],
       [0,0,10,10,10]].

This exact equitable quotient proves the recurrences need only five count coordinates. The modes are lambda=30,6,-10,0, with zero eigenspace dimension two. The following column weights divided by 120 reconstruct delta_1 from the mode decomposition (rows in the class order):

    W=[[1,25,18,76],
       [1,25,18,-44],
       [1,5,-6,0],
       [1,-5,0,4],
       [1,0,3,-4]].

Direct matrix multiplication verifies each column is a lambda eigenvector and the column sum divided by 120 is delta_1. For directed exclusion let p_0=1,p_1=lambda,p_2=lambda²-30, p_n=lambda p_(n-1)-29 p_(n-2) for n>=3. Then N_n=W p_n/120, interpreting p_n as the vector of four mode values.

For axis exclusion at n>=1 use the even projection (delta_1+delta_-1)/2: replace the first two rows' final weight by 16, leaving all other entries unchanged, to form W_even. Define t_0=1,t_1=lambda,t_2=lambda²-60 and t_n=lambda t_(n-1)-56 t_(n-2) at n>=3. Then B_n=W_even t_n/120 for n>=1. The artificial half-weight at n=0 is for this mode representation only; the actual empty history count is delta_1. Indeed A delta_1=A delta_-1, and the second-order formula yields the specified initial B_2. Induction proves the construction. The executable evaluates each order-two mode by binary powering of its 2-by-2 recurrence matrix, using BigInt and exact division by 120. It uses logarithmically many matrix multiplications in n, not logarithmic bit complexity: the integers grow linearly in n bits.

Counts per individual displacement, class order as above:
    n    directed exclusion                        axis exclusion
    1    0,0,1,0,0                                 0,0,1,0,0
    2    0,30,4,6,10                               0,0,4,6,10
    3    120,120,225,216,200                        120,120,168,216,200
    4    6750,5880,5952,6168,6120                   5040,5040,5616,5664,5280
    5    175080,175080,177177,176904,176600          161760,161760,152928,152928,154400
    8    4312945830,4312214160,4312516704,4312473936,4312430640
         axis: 3374549760,3374549760,3372175104,3373990656,3373205760.
For comparison the unrestricted length-eight return count is 5482849920, obtained from the prior closed form; a preliminary response displayed a wrong value, corrected here. At n=1024 the tested central counts have 1496 and 1480 decimal digits respectively. Neither mode calculation enumerates those histories.

## 4. Boundary-conditioned history operator

Let H_n(w;p) count constrained length-n suffixes reaching relative displacement w when the preceding direction is p in U. At n=0 it is delta_1(w), independent of p. For directed exclusion, the only forbidden first direction is -p. Remove its block from N_n:
    H_n(w;p)=N_n(w)-H_(n-1)(p w;-p).
For axis exclusion remove both forbidden blocks from B_n:
    H_n(w;p)=B_n(w)-H_(n-1)(p w;-p)-H_(n-1)(-p w;p).
These identities follow from left cancellation of the first factor, with the remaining suffix conditioned on that factor. The total count over w is 29^n or 28^n.

Because p^4=1, both recursive evaluations close over the four displacements p^j w, j mod 4, and two preceding signs +/-p. The algorithm iterates these eight scalar states from the exact empty-history condition, using the mode-based five-family counts for each level. In the axis case the preceding sign is immaterial, so four states suffice in principle, although the implementation retains eight to share code with the directed case. The constructor requires O(n) layers, with mode computation and growing-integer costs additional. It does not reconstruct the allowed paths or use a growing endpoint/last-direction table. The eight-state reduction is for a specified boundary direction and endpoint, not a claim that arbitrary path constraints admit this reduction.

For future reversible ranking, the first-direction block for any allowed u has size H_(n-1)(u^-1 w;u); these partition the boundary-conditioned fiber. This follows immediately from conditioning on the first factor. A new constrained rank/unrank executable was not built in this checkpoint.

## 5. Executed verification

Run Node.js with golden_native_differential.js and golden_native_phase_address.js in the same directory:
    node golden_native_constrained_history.js
    node golden_native_boundary_history.js

The exact dependencies were fetched directly from GitHub and their Node-specific module footers omitted when evaluating their definitions. The new function definitions were serialized from the executed code. All constructive and verification counts use exact BigInt golden quaternion operations and integer arithmetic. Verification constructs explicit transition arrays independently; these are not used by the operational mode or boundary counting constructors.

Constrained history audit:
- 120 exact five-class operator rows.
- 512 exact recurrence and conservation assertions, including both rules through length 128 and total mass checks at length 1024.
- 1920 endpoint count comparisons against a separate full 120-by-30 last-direction dynamic program (both rules, lengths 1..8).
- 1073910 independent allowed DP transition updates (not individually counted as assertions).
- 48750 individually enumerated admissible ordered triples across the two rules (25230 directed and 23520 axis). Their per-endpoint totals were checked for both rules against the mode constructor (240 comparisons).

Boundary audit:
- 5040 exact endpoint comparisons against an independent last-direction DP for both rules, three chosen preceding directions, lengths 0..6.
- 42 exact mass checks across those cases; two additional full-carrier mass checks at length 64.
- 2520 axis-exclusion sign-invariance comparisons.
- 1982547 independent allowed DP transition updates.
All passed. The three chosen boundary directions do not constitute an exhaustive test of every preceding direction, although the four-cycle identity proves the algorithm for all native pure directions.

Commits:
    cb536ee416cbee9f26afe61299ec395d6107a4e8 (constrained mode counts)
    15210307f7cb943536bcc0572e946665329057bc (boundary operator)

## 6. Scope and next

This is a native finite geometric counting construction, based on established nonbacktracking recurrence and finite-state techniques. It does not demonstrate physical memory, FPGA execution, runtime improvement, arbitrary constraint reduction, or complexity-class implications. The next mathematical target is an endpoint-conditioned constrained rank/unrank and composable boundary summary; more general finite-memory rules can be handled by an explicitly derived transfer operator and investigated for geometric reductions rather than assuming this eight-state closure persists.

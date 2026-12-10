# Native reversible geometric history Strings — Checkpoint XIV

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Builds on [orthogonal composition fibers](IAM_Native_Orthogonal_Composition_Fibers.md), [orthogonal fiber addressing](IAM_Native_Orthogonal_Fiber_Addressing.md), and [independent phase actions](IAM_Native_Independent_Phase_Actions.md). Existing files and licensing unchanged.

## 1. History count from native composition

Let V be the 120 native unit quaternions (binary icosahedral group), and U the 30 pure unit directions. For an ordered length-n word of U, its displacement w is the quaternion product. Define F_n(w) as the number of such words with product w. At n=0, F_0(1)=1 and all other counts vanish. Since u^-1=-u for pure unit u, conditioning on the first direction gives

    F_(n+1)(w)=sum_(u in U) F_n(-u w).

For n>=1 the counts are invariant under w -> -w (negate the first direction). They also depend only on four absolute scalar families, as shown below. For n=0 the two central signs must be distinguished.

Use scalar magnitudes 1,0,1/2, and the combined golden magnitudes phi/2 and (phi-1)/2, with sizes 2,30,40,48. Denote per-displacement counts by C_n,P_n,T_n,G_n in that order. For each fixed w, classify the 30 products -u w by absolute scalar. Exact native enumeration gives the following rows, independent of the choice of w within its family:

    M = [[0,30,0,0],
         [2,4,8,16],
         [0,6,12,12],
         [0,10,10,10]].

All 120 rows were verified by direct golden quaternion products against the fixed matrix, without floating-point arithmetic. This finite certificate establishes the quotient for this particular carrier; no external classification of the full group or arbitrary graphs is required. The four families form an equitable partition for the counting action. This is not an assertion that a general function on V depends only on these classes.

For n>=1, x_(n+1)=M x_n, x_1=(0,1,0,0)^T. Induction using the recurrence and the verified rows establishes that every individual displacement has its class count.

## 2. Closed String constructors

The characteristic polynomial is lambda(lambda-30)(lambda-6)(lambda+10). Direct substitution in M and the n=1 initial vector verifies the following exact solutions for every n>=1:

    C_n=(30^n+25*6^n+18*(-10)^n)/120
    P_n=(30^n+5*6^n-6*(-10)^n)/120
    T_n=(30^n-5*6^n)/120
    G_n=(30^n+3*(-10)^n)/120.

Equivalently the three coefficient columns (1,1,1,1), (25,5,-5,0), (18,-6,0,3) are eigenvectors for 30,6,-10 respectively. The zero mode is absent from the length-one initial state. No eigenvalue approximation is needed for the construction. The counts are nonnegative integers because of the word-count recurrence, and the software checks exact divisibility. Each component obeys the order-three linear String recurrence
    x_(n+3)=26 x_(n+2)+180 x_(n+1)-1800 x_n, n>=1.
The negative mode records an alternating contribution. No claim is made that it is a new physical clock or corresponds to the fivefold fiber phase.

Conservation: 2 C_n+30 P_n+40 T_n+48 G_n=30^n. For the uniform choice of directions the per-displacement probability tends to 1/120, with corrections of order (1/3)^n and (1/5)^n, directly from the displayed formulas. The n=0 case is implemented separately.

## 3. Reversible endpoint-conditioned history coordinate

Use the exact fivefold pure-direction chart (c,f,e) of Checkpoint XII to order the 30 directions by d=10 c+2 f+e. This is a chosen canonical ordering, not a new invariant or external node numbering. Denote its reconstructed pure direction by U_d.

Given a displacement w and length n>=1, the words with first digit d form a block of size F_(n-1)(U_d^-1 w). Define its offset
    B_d(w,n)=sum_(i=0)^(d-1) F_(n-1)(U_i^-1 w).
The recurrence proves that the 30 consecutive blocks partition the integer interval [0,F_n(w)). Within each block the tail is a word of length n-1 reaching U_d^-1 w. Recursion defines an exact bijection between words reaching w and integers k in [0,F_n(w)). Empty blocks are skipped. At length zero there is precisely the empty word reaching identity with k=0.

Thus an ordered orthogonal path from q has a reversible representation (q,w,n,k). The forward endpoint is q w; the history is carried by the additional phase-index coordinate k, whose range depends on w and n. This is endpoint-conditioned enumerative encoding using the native geometric counting operator. It is a classical counting/ranking construction realized with native quaternion operations, not a claim to originate enumerative coding. It is not the cyclic centralizer phase of Checkpoint XIII: that smaller cyclic coordinate is a different choice of ordering for the two-step fiber. Both describe the same finite sets at n=2.

To encode a known word, compute its displacement by ordered multiplication, and accumulate the offset for each actual first digit while removing that direction from the remaining displacement. To decode, locate the block containing k, subtract its offset, remove its direction from w and repeat. This proves the inverse by induction. No 120-vertex, 3600-edge or growing path-address table is used in these operational functions. The implementation does reconstruct up to 30 candidate directions per digit, from the fixed pure-direction chart; it is not a zero-search claim. It uses BigInt powers, integer comparisons, multiplication and exact division, along with native golden quaternion products. The rank is not itself a fixed-size geometric direction.

## 4. Reversible history actions

Given a valid tail X=(w,n,k), prepending a direction u of chart digit d gives
    w'=u w
    n'=n+1
    k'=B_d(w',n')+k.
This follows because the entire old tail fiber occupies the block of size F_n(w) at that first digit. It updates the stored rank without expanding the previous history. Removing the first direction is its inverse: locate the block containing k, subtract the block offset and return the shortened record and removed direction. Both use at most 30 native chart candidates, regardless of history length; however, integer operand widths and power computations increase with n. No constant-time bit-complexity claim is made.

Concatenation A followed by B is implemented by decoding A only, then prepending its directions in reverse order to B; the endpoint is w_A w_B. Splitting at m removes m directions from the front and encodes the extracted prefix; the remaining suffix record is already valid. Appending at the far end in the first executable decodes and re-encodes the old history. It is not a direct suffix update. These are ordered operations, not commutative addition. Empty history is identity; popping empty history is rejected.

## 5. Information capacity and limitations

For a known endpoint the index requires up to ceil(log2 F_n(w)) bits in a conventional fixed-length binary representation. For large n this is about n log2(30)-log2(120), since the endpoint carries approximately log2(120) bits of the total word information. No unbounded history is compressed into a fixed native vertex or a finite set of carrier states. The count is a mathematical capacity, not proof of physical memory, storage density, hardware execution, or latency. Native geometry controls the allowable history and its exact coordinate; this software still carries an unbounded integer as n increases. No implementation of the integer rank as a physical pentlet register is established here.

## 6. Executed verification

Run Node.js in the same directory as golden_native_differential.js, golden_native_phase_address.js and golden_native_fiber_address.js:
    node golden_native_history_strings.js
    node golden_native_history_actions.js

The dependencies were fetched directly from the repository. Node-specific module footers were excluded when evaluating the definitions in the research tool. New source files were serialized from the actual executed functions. The verification uses enumeration only as an independent audit, not as an operational history table.

History Strings:
    120 exact quotient rows (one for every displacement)
    256 recurrence and conservation assertions (lengths 1..128)
    27000 independent ordered triple products and 120 resulting endpoint count comparisons
    1840 rank round trips (900 pairs and 940 triple ranks across five representative endpoints, including both central signs)
    120 pair-fiber rank coverage checks
    24 longer deterministic history round trips (three at each length 0,1,3,8,16,32,64,128)
    24 suffix append tests
    2 invalid-rank rejection tests.
All passed.

History actions:
    30 empty/single-step prepend-pop round trips
    900 pair prepend/pop checks against the existing encoder
    27000 triple prepend/pop checks against independent ordered quaternion endpoint products and existing tail ranks
    15 split and 15 join checks (lengths 0,1,8,32,64,128)
    233 successive long-history pop checks
    1 empty-pop rejection.
All passed.

The triple action tests cover every ordered pure triple but are not an independent full decode/re-encode of all 27000 triples; the rank proof plus the representative rank tests and direct prepend/pop assertions give distinct evidence. Longer tests use deterministic pseudorandom inputs, not all possible longer words. No FPGA execution or runtime benchmark was performed.

Commits:
    c0bed10187c467a9c131065920cd1bfc3d72d69c (count Strings and encoding)
    64685e431d8188b2ef9f10130dc5289ab6674fe8 (history actions)

## 7. Next research

Investigate an exact group-algebra/Root String generalization for constrained paths, including independent phase fibers and geometric observations of selected history classes. Explore native representations of the growing history index, retaining explicit finite capacity and arithmetic cost. A physical memory implementation must be tested separately with independently controlled writes, reads, persistence and interference.

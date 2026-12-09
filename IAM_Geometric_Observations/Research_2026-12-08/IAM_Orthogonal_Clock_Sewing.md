# IAM — Orthogonal clock sewing and prograde reachability diamonds

2026-12-08 · Continuation of the native scalar-invariant fold, dual boundary comparisons and cross-clock diamond work.

## Scope

The tick is center-out and prograde. Keep the deterministic A/B/C phase selector S, the existing H5-completed native integer transport T, and scalar band endpoints 2s/phi and 2s phi. A simultaneous matched block is two native transitions on each of six oriented B/C clocks (one per unoriented plane). Their next B phases are S². No reversal, inserted tick or modification of S is allowed. The new cross-clock frame gate is a proposed separate information operation, not a derived physical propagation mechanism. A schedule assumes a common block cadence and phase offset chosen at initialization, not reset during execution.

## 1. Covariant native frame

Rebuild the 120 golden quaternion vertices, 30 directed midpoint phases and 60 projective rotations. Let B be the 6x5 zero-sum coordinate lift, R(k) the six-axis permutation induced by conjugation, and K(k)=(R(k)B)[:5]. The projective action is free and transitive on the 60 ordered B states. Every K(k) is integral, determinant +1, and exactly intertwines T:
    
    T[adj(k,u)] K(k) = K(k) T[u].

All 1,800 rotation/midpoint identities pass. All 10,800 selector covariance identities S(k·s)=k·S(s) pass. All 60 B states have trivial simultaneous permutation centralizer for their two next native tick matrices (exhaust all 720 six-axis coordinate permutations). Consequently K is the unique permutation frame between any B states intertwining their next two ticks.

## 2. Distinct-plane scalar seams

For the 120 directed seams, pair the source C-state's arrival S(C) with destination B state, using the same signed scalar boundary equality established in the previous checkpoint. Both are B states for frame transfer. The positive P representatives on the two clocks are antipodes: P_h=-P_g. The upper endpoint at band center s is 2s phi, exactly the lower endpoint of the next band center s'=s phi². The normalized directed vector equality at this seam does not imply equal elapsed times for arbitrary phase assignments.

There is exactly one native projective k mapping source B to destination B. Its representative is a pure quaternion, k²=-1, k·P_g=0, kgk⁻¹=h, kP_gk⁻¹=-P_g. In the six-coordinate permutation it is a double transposition. In particular K²=I. All 480 signed-root configurations satisfy the directed root mapping with F=(sign_source sign_destination)K. The opposite-polarity map has determinant -1, so cannot be a word of the determinant +1 native five-dimensional tick operators.

At each of 15 projective intersection rays P, the two orientation choices give pure axes k1,k2 mutually orthogonal, and both perpendicular to P. Projectively k1 k2=P. The resulting local Klein four orbit has four B states (two orientations per plane). There are five distinct V4 subgroups, each represented by three different seam axes; distinguish the fifteen local frame families from their five underlying groups. At the matched next phases both clocks remain prograde; their particular shared seam recurs after multiples of five blocks only (1,320 tested samples through ten blocks). Frame covariance at an arbitrary later phase is not automatic spatial seam eligibility.

## 3. Native-root negative control

For every seam and polarity pair, re-enumerate the 720 shortest directed root-graph bridge words. None equals its signed frame F. The complete 10-tick return transports A_s and A_d satisfy A_d F=F A_s. Each native bridge word M instead has rank(A_d M-M A_s)=4. It maps its chosen root but is not a repeatable full-payload clock intertwiner. The new frame gate deliberately does not treat these bridge words as chronological selector histories.

## 4. Six-clock global contact schedule

Each of six planes picks one of two orientations and one of five B offsets, giving 10^6 schedules. At every block each clock visits one of its five neighbor axes; a contact requires mutual visitation. Such contacts form a matching at each slot (no clock has two simultaneous partners).

Direct contacts over an entire five-block period:
    
    contacts:         0      1       2       3       4       5      6      7
    configurations: 46480 132000  210000  241200  188400  131520 39600  10800

No schedule realizes all 15 pairs. A packet can wait or use one contact, then everybody advances one matched block. Exact time-expanded bitset propagation finds 148,320 connected configurations, a minimum worst-case reachability latency of 8 matched blocks over all pairs and starting slots, and 1,200 schedules attaining it. A disconnected union cannot route all origins; a connected union has an upper bound of 25 blocks since at most five simple-path hops each wait at most five slots (including the hop block). Thus the finite search suffices. Both 0..5 and orientation labels are local enumerator indices.

One optimal schedule (plane options [0,0,1,9,8,6]):
    
    slot 0: (0,2), (4,5)
    slot 1: (0,3)
    slot 2: (0,5), (1,4)
    slot 3: (1,3)
    slot 4: (2,4)

All 180 combinations of starting phase, origin and destination have explicit shortest routes in the JSON. Self-distance is zero. This is graph latency, not physical propagation speed.

## 5. Prograde diamond theorem

Let s_i(t)=S^(2t)s_i(0), and let g_ji(t) be the unique projective rotation carrying s_i(t) to s_j(t). By selector covariance and the free action on B, g_ji(t)=g_ji(0) for all t, even if the two planes do not have a spatial contact at that time. Uniqueness also gives

    g_kj(t) g_ji(t) = g_ki(t)
    g_ii(t) = identity.

Define F_ji=(epsilon_i epsilon_j)K(g_ji) for fixed clock polarity labels epsilon=±1. This family has the same composition law, F_kj F_ji=F_ki. Native matched block A_i(t)=T[first(S(s_i(t)))] T[first(s_i(t))] obeys A_j(t)F_ji=F_ji A_i(t).

Execute an actual hop only at mutual contact. Wait is the identity on the information before native evolution. Moving the frame gates past the native transports by the covariance identity, and collapsing their products by the composition law, proves that every admissible finite route from i at phase t0 to j after n blocks has transport
    
    F_ji A_i(t0+n,t0).

Two routes with the same endpoints and elapsed matched tick have identical full-payload maps. This theorem applies to the proposed covariant frame operation on any admissible schedule, not to arbitrary native root-graph words. It does NOT imply that the same geometric endpoint at different elapsed ticks has the same payload. Nor does it erase the original native clock-return holonomy.

Exact dynamic program for the chosen schedule, all 30 starting states, depth 64 blocks: 15,991 branch frame checks, 4,916 explicit merge equality checks; 52,232,368,128 histories counted at depth 64 without individually replaying each route. No inconsistent merges. At every intermediate node the accumulated projective frame equals the unique endpoint frame computed at the start phase.

## 6. Reversible separate information exchange

At a mutual contact, exchange two independent contrast payloads by
    
    (x_i,x_j) -> (F_ij x_j, F_ji x_i).

Both clocks retain their phase and polarity labels. The exchange is an involution, since F_ij F_ji=I. This preserves all the information of both payloads without cloning or erasure. In this half-turn case F_ij=F_ji. Native evolution of all six clocks then advances one block. Each T has determinant +1, so the overall map is invertible. Signs label root-polarity conventions, not temporal direction.

Test independent dense signed 150-bit integer vectors in all six clocks; one tagged shortest route for each of the 180 origin/phase/destination combinations; seven arithmetic choices (exact integers, mod 2, 3, 11, 49171, 2^256-189 and 2^1024-109). Random but deterministic polarity labels. 1,260 full route replays, 1,729 actual exchange gates, 7,560 per-resident-payload checks against uninterrupted original clock evolution composed with the correct endpoint frame. All pass. Both geometric and arithmetic identities use integer or exact golden-coordinate operations.

## 7. What is established, and what is not

The native selector already supplies the temporal arrow and the eligible clock histories. Within this model the native geometry supplies a unique projective frame connection; a reversible information gate built from it preserves arbitrary payloads and has flat relative route transport at equal elapsed time. The scalar band labels are untouched; no rescaling or renormalization of the H5 contrast payload is needed. A coordinate-frame isomorphism is not, by itself, evidence for a physical interaction that performs the exchange. The actual coupling of the dual golden boundary carrier and its independent scalar/H5 payloads to this gate remains open; the current arithmetic replay is five-dimensional per clock, not a replay of the earlier 40D coupled tensor system. No physical quantum claim follows. No repository source is modified.

## Reproduce

Run python iam_orthogonal_clock_sewing.py from the extracted audit directory (numpy and sympy required). Native reconstruction executes on import. clock_sewing_results.json contains the exact seam axes and rotations, schedule and latency counts (99 sentinel means disconnected), selected schedule and all shortest paths, moduli and counts. clock_sewing_run.log is the actual successful run. Report and audit are standalone checkpoints.

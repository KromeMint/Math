# IAM — Full 40-coordinate pentlet clock exchange and mobile recovery

2026-12-08. Continuation of IAM Orthogonal Clock Sewing, IAM Dual Golden Boundary Calculus, and IAM Cross-Clock Diamonds and Decoders. Standalone reference implementation, exact certificates and actual test logs accompany this report.

## Implementation scope

Retain the deterministic native A/B/C selector S and scalar bands [2s/phi,2s phi]. At an eligible mutual seam the two source B-arrival phases are retained, and the independent resident information payloads exchange. Every clock then proceeds forward by its original native matched block. One direct A transition is matched to two B/C transitions in the existing model; this is a matched-block index, not a physical timing claim.

Each resident pentlet stores two independent 4-by-5 integer arrays, 40 coordinates total. Four boundary coefficients represent two Z[phi] planar coefficients. The conjugate embedding is implicit in each coefficient pair; no redundant shadow payload is stored. The two 20-coordinate streams themselves are independent: no common seed or separability is assumed. Six planes therefore carry 240 independent integer coordinates in this reference network.

The two streams refer to the earlier direct and folded comparison, not independently chosen phi/psi values. Coordinates of each golden coefficient encode both embeddings. No numerical normalization is used.

## Native phase and seam alignment

For A-state a, let C=J(a) and B=S(C)=J2(a). The earlier comparison anchored the folded stream at C. Use the actual B arrival for this interface, then progress B -> C_next -> B_next. In global contrast coordinates the direct branch applies T[a.first]; the folded branch applies T[C_next.first] T[B.first]. This is the same chronology shifted to the arrival boundary, not a different selector.

The local contrast order X_s, derived from the native A/C root support and bridge, changes with S. Write U for the old co-moving direct matrix, V_C for the old folded matrix. Define Q=X_s T[C.first] X_s^-1. Tests on all 60 B states give one universal Q and V_B=Q V_C Q^-1:

    Q = [[1,0,1,1,1],[-1,-1,0,-1,0],[0,-1,0,0,0],
         [0,-1,0,0,-1],[0,2,0,1,1]]

    V_B = [[2,1,0,0,1],[0,0,0,0,-1],[1,0,0,0,0],
           [1,-1,-1,-1,-1],[0,1,1,2,2]]

Their determinants are +1. The golden boundary map remains exactly
    L = [[0,0,-1,-1],[0,0,-1,-2],[1,1,0,1],[1,2,1,1]]
and L^5 = diag(F^10,F^10), where F is the Fibonacci coefficient matrix. Set D_B=diag(L tensor U,L tensor V_B). The earlier D_C intertwines by C_to_B=diag(I20,I4 tensor Q). This is an integral coordinate representation conversion; decoding in the older C frame using Q^-1 does not execute a reverse tick.

## Full payload frame and native transport

For ordered B states s_i and s_j there is a unique projective rotation k_ji taking s_i to s_j. It also maps the associated A and C states and their respective successor states. It maps both original fixed-anchor boundary basis vectors P0,P1, and its golden shadow (fixed proper frame times golden conjugation) maps their shadow basis vectors exactly. Thus the boundary coefficient map is identity across that frame change; the H5 contrast map is K(k)=(R(k)B)[:5], where B lifts a five-coordinate zero-sum contrast to six coordinates. The full information frame is

    E_ji = (epsilon_i epsilon_j) diag(I4 tensor K(k_ji), I4 tensor K(k_ji)).

The epsilon labels are fixed clock polarity conventions, not directions of elapsed time. At a mutual physical-model seam (mutual equatorial-ray visitation, not a demonstrated physical coupling), the rotation is a projective half-turn, and E_ij E_ji=I. The proposed gate swaps both resident payloads with reciprocal frame maps, preserving all independent data. It does not alter the phase, scale label or clock counters. Every carrier advances exactly one matched block afterwards.

The local identity X_j K(k_ji)=X_i holds for all 3,600 ordered B frame pairs, along with the individual chronological native step covariances and both golden basis and shadow basis covariances. Consequently the full 40-coordinate tensor transport has the same equal-elapsed-tick path-independence as the 5D seam. The connection factorizes as a block-diagonal contrast relabel, not a generic dense 40-by-40 matrix. When following a tagged packet in the local co-moving frame, undo the relative polarity sign with its explicit origin metadata; then its successive local data always obey the same D_B, even when its resident clock changes.

In the software kernel each native T and L is compiled into signed repeated-add row programs. A seam is a signed six-coordinate relabel, reconstructing the dependent sixth contrast by a negative sum; no dense matrix multiply is used in the exchange. This is a reference arithmetic datapath, not synthesized RTL. The decoder constant products compile into signed bit shifts and additions. Modular tests reduce values in the specified residue ring; integer mode is exact with no prescribed word length.

## Mobile comparison and recovery

At each matched block read the ten comparative coordinates W=[-C,C] with C=[I2,0] tensor I5. These are the first two golden planar coefficients of the seam-aligned stream difference. Read the direct native H5 ring scalar at local coordinate 2 on each of the four boundary coefficients if selected. The axis comes from the native frame; all sixty identities with the independently derived native ring rows pass. H5 read index j=4t+k, k=0..3. Observe consecutive blocks of the same tagged packet, irrespective of current resident clock.

Four comparison blocks alone yield det O_B=-72,302,756 and Smith factors (1 repeated 38, 2, 36,151,378). Unlike the earlier C-departure determinant 49171, the seam-aligned observation has rank deficiency two mod 2 and one mod 18,075,689 (prime). One scalar cannot repair the rank-two binary deficiency. For the sixteen direct H5 read rows over four block positions, exactly 33 of 120 distinct two-row combinations yield universal recovery. The initial coefficient reads 0 and 1 already suffice.

For a rectangular completion H, construct exact integral left inverse via d=36,151,378 and J=d O_B^-1. Find integer row matrix Z with Z H J = J mod d using the two prime factors 2 and 18,075,689, then CRT. The matrix [(J-Z H J)/d,Z] is a left inverse of [O_B;H]. Reduce its coefficient height via an integral kernel basis and LLL plus nearest-plane row adjustments. Verify exact left inverse and all-unit Smith form for every implemented decoder.

    profile     observations   window  extra reads         max coefficient
    42          42             4       0,1                 18850
    44          44             4       0..3                263
    48          48             4       0..7                28
    50          50             5       none                57
    56          56             4       0..15               8

All profiles recover 40 independent initial coordinates over the integers, hence over any residue ring. These are selected decoder heights, not global coefficient minima. Default profile 48 is a reasonable four-block arithmetic tradeoff. Profile 56 reduces coefficient height further. No new physical observation availability is claimed: tensor-component H5 access remains the chosen observation model. The original 48-read C-departure decoder also passes by reading the folded stream in the Q^-1 representation without rolling back any state.

## Exact route and stress tests

Use the previously verified optimal schedule for one orientation per plane (slot contacts 0:(0,2),(4,5); 1:(0,3); 2:(0,5),(1,4); 3:(1,3); 4:(2,4)). The native phase code reconstructs eligibility independently. All 180 shortest (phase,origin,destination) cases over eleven arithmetic choices (exact integer and mod 2,3,4,11,49171,18075689,36151378,2^64-1,2^256-189,2^1024-109). Independent signed 256-bit seed coordinates, random fixed polarity conventions. At each block compare every resident's packet to the independent matrix-reference trajectory of its original clock composed with the endpoint frame. Continue waiting at the destination if necessary to complete a decoder window. Also run 64 matched blocks of arbitrary simultaneous/disjoint exchanges per arithmetic choice.

    60 B-arrival phase frame checks
    3600 full tensor frame covariance checks, including 120 seam checks
    1980 complete routed payload cases
    11000 mobile local state checks
    66000 route resident payload checks
    2717 exchange gates during shortest routes
    9900 new mobile decoder recoveries
    1980 earlier C-frame decoder compatibility recoveries
    704 stress blocks
    653 involutive gate checks
    4224 additional stress resident checks
    2 invalid exchange requests rejected before state modification

All passed; audit 57.214674211 seconds excluding native geometry reconstruction. The independently usable streaming decoder API was additionally tested on 120 network cases (all 30 origin/start-phase combinations, 4 rings, all eligible contacts activated), with 600 shift-add decoder recoveries; 2.944004762 seconds excluding geometry reconstruction. These are host execution times, not FPGA throughput.

## Reproduction and API

Python 3, NumPy, SymPy. Unzip the package, then:

    python demo_pentlet.py
    OPENBLAS_NUM_THREADS=1 python audit_full_pentlet.py

The demo uses the supplied exact decoder certificate; the audit recomputes it. Both reconstruct the native geometry from the included exact code. The public reference API is PentletNetwork(states,payloads,polarity,modulus=0): best_states() returns the previously certified contact schedule; contacts() finds allowed exchange pairs; step(pairs) exchanges only disjoint eligible pairs, advances everybody, and tracks packet identity. The network accepts global contrast payload arrays of shape (2,4,5); from_local(z,s) converts a local input to global contrast coordinates. local_payload and local_observations read the current payload; choose canonical polarity if comparing across resident clocks. MobileDecoder(observations=48,modulus=0) collects sample(net,clock) at consecutive matched blocks of one tagged packet and recover() yields that packet's local canonical state at the FIRST observation, not its final state. The caller must route/read the tagged packet at the proper current resident location. The tag and polarity are explicit bookkeeping metadata.

No repository files were modified. The implementation is the exact mathematical tensor model and separate exchange operation. It does not implement a physical quantum gate or a timed hardware interface, and RTL synthesis/resource measurements have not been performed.

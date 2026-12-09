# IAM — Cross-clock equatorial incidence, root diamonds, and reduced exact decoders

2026-12-08. Continuing the scalar-invariant fold and dual golden boundary calculus. The tick is center-out and prograde. A signed information boundary is not automatically an admissible temporal route. Work uses the previously verified finite A/B/C phase selector S, H5-completed phase payload maps T, and exact scalar seam. No physical propagation law or new selector is assumed.

## 1. The equatorial K6 incidence graph

For each of the 12 fivefold rotations g with Re(g)=phi/2, define P_n=phi(A_(n+1)-A_n) from its direct five-clock. Its five rays and their antipodes give a 10-ray equatorial set. The rotations g and g^-1 have identical positive P-ray sets in this construction. There are six distinct 10-ray sets, indexed by the six native decagonal orientations of g.

All 66 unordered pairs of the 12 rotations: 6 have intersection 10 signed rays (same plane); 60 have intersection 2 (different plane). Over the six planes, every pair intersects in one antipodal axis, yielding all 15 axes / 30 signed pure rays, with each signed ray in exactly two planes. The two C4 fixed orientations of a shared pure ray p are precisely the source-fixed sf(p) and destination-fixed df(p). They exchange under antipode: sf(-p)=df(p), df(-p)=sf(p). The 30 signed rays label every ordered pair of distinct orientations once. On the positive P track of g, df(p)=axis(g). Thus the equatorial incidence graph is exactly K6, with oriented edges labeled by signed pure rays. This is a direction-plane incidence graph, not a claim of a fully connected phase successor graph.

## 2. Scalar seam and forward root bridges

At C-state (-A_n,O_n) in scale s, the upper arm is s phi P_n. At B-state (O_m,-A_(m+1)) in band center s phi^2, the lower arm is -s phi P_m. On the same oriented clock P_m=P_n gives opposite signs at the seam. At a distinct-plane junction the positive track of the other plane has P_m=-P_n, so the two boundary representatives instead agree with the same sign. This follows directly from the C4 source/destination labeling, not from reversing the tick.

There are 120 directed distinct-plane C->B junctions including two rotation orientations per plane. None is a direct S successor. The C arrival directed root and candidate B source root share exactly one orientation coordinate in their supports. For both existing signed-root polarity choices, enumerate 480 start/end configurations (four combinations at each junction). All have no direct root arc and minimal distance exactly two forward arcs in the underlying directed-root graph of 30 roots, 180 arcs:

    relative polarity  cases  number of shortest bridges
    same               240    1
    opposite           240    2

There are 720 total shortest words, all verified under the original root-bridge T operators; neither step of any shortest word uses the shared seam direction itself or its antipode. They are not complete histories of the deterministic S selector: no such word with its C and B surrounding phases passes both original phase-history transitions. This is an exact negative control. Routing at a direction-plane intersection would require a cross-clock information-carrier operation or extended eligibility rule, not a silent override of S. No such new physical rule is imposed.

## 3. Cross-clock comparative diamond and H5 completion

For the 240 opposite-relative-polarity configurations the two minimal native-root paths have operators T_v T_u, T_z T_w. Their difference D has rank four and kills the incoming signed root; the rational nullspace is exactly that incoming root line. Census of Smith invariants:

    (1,1,1,2,0):  120
    (1,1,1,12,0): 120.

For one chosen deterministic ordering of the two routes, relative holonomy H=(T_v T_u)^-1 (T_z T_w) has characteristic polynomial census:
    (E-1)(E+1)^2(E^2-E+1): 120
    (E-1)^2(E+1)(E^2-3E-1): 60
    (E-1)^2(E+1)(E^2+3E-1): 60.
The latter two exchange on inverting the ordering. Even the first family does not have H^6=I; the repeated -1 is nonsemisimple. The inverse here is an algebraic comparison only, not a reverse tick.

For each diamond, test all 15 unordered pairs of available native H5 reads. The H5 ring at orientation i reads -x_i for a 6-coordinate zero-sum contrast; the prior reconstruction verifies both rings. Exactly three axis-pairs yield unit Smith form after stacking their scalar rows with D. In all cases the two incoming root support coordinates are one of these choices. The two fixed axes of the seam direction itself never suffice. A single added scalar cannot give full unit Smith, because any five-row minor with just one new row has a factor of the original rank-four determinantal divisor (2 or 12).

Retain only three of the six comparative coordinates and both incoming-root H5 scalar reads. Enumerate all 20 possible comparative triples; 120 diamonds have one unimodular five-by-five read and 120 have three. Select one with smallest maximum inverse coefficient among these candidates (ties deterministic by row indices). Inverse maximum absolute coefficient census: 10 in 20 cases, 12 in 100, 13 in 20, 15 in 100. Thus all diamonds recover the original common payload from five scalar reads, using only native read rows and small exact integer operations. The audit replays every selected inverse over integers and 8 moduli (including 2,4,12,11,49171,2^256-189), for 2160 successful cases. These are common-seed *comparative* diamond observations, not recovery of two arbitrary independent inputs from five numbers.

## 4. Small coupled decoders using redundancy

Continue the prior algebraic tensor extension with L (4D dual golden boundary map), U,V (5D co-moving native phase transports). Each independent stream is 20D and evolves by A=L tensor U, B=L tensor V. The comparative read retains ten components per block (two golden coefficients of the first planar coordinate, each carrying all five contrast components). Four blocks give the 40 by 40 observation O with det O=49171, Smith all units except the factor 49171. Previous best 41-read left inverse using a fifth-block scalar had maximum coefficient 582204310.

For any tall observation Z with known integer left inverse R, the rows of N=I-ZR generate its integral left kernel: NZ=0 and every integer row w with wZ=0 satisfies wN=w. HNF of N transpose supplies a saturated basis, LLL and exact rational nearest-plane reduction find a shorter representative of each decoder row modulo that kernel. This reduction is offline; runtime uses the resulting explicit integer decoder. No optimality of its coefficients is claimed. Every result verified by R Z=I exactly, hence over any residue ring.

With five complete comparative blocks (50 reads), the maximum decoder coefficient falls from 582204310 to 60, a factor about 9.7 million. This trades 9 reads for smaller arithmetic relative to the previous 41-read decoder.

Test all 32 possible scalar H5 completions in either independent stream, over four block positions and four coefficient contrast channels, using the local co-moving destination-fixed axis j=2. All 32 individually resolve the prime alias without waiting for the fifth block. This assumes the ring scalar read is available on the chosen tensor component; the five-dimensional H5 read identity itself is the established native one. In the direct-stream case, the H5 index k=4t+i refers to block t (0 to 3) and planar integer coefficient i (0 to 3). In addition to 40 comparative scalars, the reduction found the following explicit direct-stream options:

    Extra H5 indices              Total reads  Max coefficient
    [2]                            41          2971392
    [0,1]                          42             8076
    [0,1,2]                        43              763
    [0,1,2,3]                      44              132
    [0,4,8,12]                     44              425
    [0,1,4,5]                      44              178
    [0,1,2,3,4,5]                  46               51
    [0,1,2,3,4,5,6,7]              48               25
    [0,...,15]                     56               10

In particular the 48-read decoder uses only the first four comparative blocks and eight early H5 reads; its maximum coefficient 25 is smaller than the 50-read five-block decoder. With all 16 H5 reads across the four blocks it falls to 10. The counts are scalar observations, not physical hardware area or measured FPGA latency. No claim that the 40 independent coefficients can be carried with fewer than 40 independent scalar degrees of observation over a ring.

## 5. Reproduction and limits

Run with Python 3, NumPy, SymPy:

    OPENBLAS_NUM_THREADS=1 python iam_cross_clock_tests.py

The prior independent native geometry and phase reconstruction execute on import; its own runtime is separately logged. Included JSON certificates from the earlier fold-lag and dual-boundary audits describe U,V,L and the prior exact 41-read decoder. The new JSON includes the 240 small diamond inverses, selected observation indices, native root middle vertices, relative characteristic polynomials census, ten reduced coupled decoders, test moduli/indices and runtime. The run log records actual tests. Large-index replay uses independent dense seeds, not identical route seeds. The exact integer left inverse makes the result universal over moduli. No repository changes; no physical assertion regarding the scale-sewing mechanism. The outstanding problem is choosing an admissible cross-clock information operation that preserves the original chronological phase history while using the underlying two-step root bridges; the deterministic S already fixes the next temporal event, so a root bridge is not automatically a tick route.

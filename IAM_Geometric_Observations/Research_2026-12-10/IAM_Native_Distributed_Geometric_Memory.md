# Native distributed geometric memory and bounded aggregate — Checkpoint XVIII

2026-12-10. Continuation of Aaron Stewart's Prime Framework String Mathematics and IAM. Builds on [geometric memory](IAM_Native_Ensemble_Geometric_Memory.md), [orthogonal fiber addressing](IAM_Native_Orthogonal_Fiber_Addressing.md) and [independent phase actions](IAM_Native_Independent_Phase_Actions.md). Existing files and licensing unchanged.

## 1. Geometry cost versus information capacity

The 600-cell has 120 signed vertices, 60 antipodal pairs. A single signed vertex has 120 possible states, so a fixed-width index needs 7 bits; an antipodal pair needs 6. The doubled quaternion coordinates use the nine scalar symbols 0,+/-1,+/-2,+/-phi,+/-(phi-1). With four bits per scalar symbol, an explicit 120-by-four coordinate list takes 1920 bits (240 bytes), not including connectivity or logic. A procedural geometry generator need not store that list; the area of its logic has not been synthesized here.

Distinguish a single selected site from simultaneous independent payload at every site. A field of N independent binary activations has 2^N states and needs at least N bits in a lossless binary representation. For the native vertex set N=120; for the directed orthogonal edge set N=3600; for ordered orthogonal frame triples N=14400; for ordered two-step orthogonal paths N=108000. The last two are candidate function spaces only, not implemented distributed memories in this checkpoint. These overlapping geometric structures do not automatically supply additive physical capacities. Their independent physical realization requires additional independently variable degrees of freedom.

## 2. Balanced finite quaternion aggregate

The previous four-channel aggregate stores M=sum_j m_j E_j in an orthonormal native frame. Its chosen scalar phase code originally used +/-phi^k, k=0..14. Replace it by +/-phi^(k-s), with integer shift s. For each doubled frame coordinate i, golden coefficient component c, and shift s, the exact largest possible magnitude over four independent payloads is
    B_(i,c)(E,s)=sum_j max_(0<=k<15) |[E_(j,i) phi^(k-s)]_c|.
This bound is attained by selecting a maximizing code and appropriate sign independently for every j. Enumerate all 14400 native ordered frames and take the maximum. For shifts 0..14, the exact bounds are
    1508,932,576,356,220,136,84,84,136,220,356,576,932,1508,2440.
Thus shifts 6 and 7 minimize the bound among tested shifts. Select shift 6, exponent range -6..8. A signed 8-bit coefficient is sufficient for every legal aggregate; signed 7 bits are not. The eight signed coefficients use 64 bits rather than the original 96 bits, excluding frame parameters and arithmetic/control logic. This is a fixed-width representation audit, not a proof that it is the most compact possible encoding. Four independent 30-state values require at least 20 binary bits abstractly.

The software computes candidates with arbitrary-width integer arithmetic, then checks the signed register bounds before atomic commit; invalid phase inputs and overflow leave the prior aggregate unchanged. Its batch computation is a sequence of commuting exact channel corrections in software, not physical parallelism. All 14400 frames were used to generate exact maximizing witnesses for all eight coefficient positions, and their transported readbacks were checked (230400 grouped checks). 7200 mixed write/transport transactions, 28800 readbacks, 448 deliberately narrow-register overflow holds and 120 invalid input holds passed. These are bounded-state tests with wide arithmetic, not a synthesized datapath. Commit 87f4dcec3cd233d8d122f30c9beb59a73b9a855c.

## 3. Distributed field, not a four-dimensional aggregate

A vertex field is a function m:V->{0,1}, where V is the exact 120-vertex set. Its point selectors are independent as functions on V, even though the vertex quaternions lie in four-dimensional Euclidean space. Define an edge field m:V x U->{0,1}, where U is the 30-element pure unit set and the actual directed edge is (q,q u). These are respectively 120- and 3600-dimensional spaces of functions over F2. The four-channel linear aggregate limit does not bound their dimensions. To realize them all requires the corresponding number of independently writable logical bits.

The operational software packs the field into one arbitrary-width integer, understood as the coefficients of a tuple of binary cyclic polynomials modulo X^30-1. This is a logical distributed-memory model. It has no table of quaternion coordinates or separate per-site payload records, but the packed coefficients themselves ARE stored information. It does not make physical storage disappear. The point selection is derived from exact native chart geometry. A field value is changed by computing its one-bit selector, clearing that coefficient and setting its new value. Batch selection masks must be disjoint; duplicate destinations reject before commit. No implicit write arbitration is assumed.

## 4. Co-moving clock/fiber chart

For vertex q, decode its native clock c_b and tick n mod 30, giving four rings of 30 coefficients. For edge (q,q u) use the established pure threefold chart u=(-1)^e H3^t r_c, with five families c, ternary phase t, sign e. Under common H30 transport of both endpoints, n->n+1 and u->g6^-1 u g6, so t->t-1. Define the co-moving invariant
    j=(t+n) mod 3.
Then (c_b,c,e,j) remains constant under common transport. The resulting lane count is 4*5*2*3=120, with 30 coefficients per lane. The exact coordinate reconstruction is q=T^n anchor(c_b), u=restore3(c,(j-n) mod 3,e). The packed position uses this geometric coordinate convention rather than a stored address table.

Multiplication by X modulo X^30-1 rotates each ring by one. This represents common transport of the entire distributed field in one algebraic operation; in software it is a fixed mask-and-shift expression acting on the packed integer. Advancing the independent threefold fiber phase while holding the base fixed permutes the three adjacent j lanes for each (c_b,c,e). Common ring transport and this fiber permutation commute. Arbitrary noncommuting fiber motions have not been reduced to this same lane shift. Inverse ticks and periods are exact.

Executed audit: every 120 vertex and 3600 orthogonal edge site round-tripped through its chart; every individual one-hot write/read and common tick matched the independently computed quaternion action. All 3600 independent H3 fiber shifts matched geometric conjugation. For each field a dense deterministic test pattern was written, transported for 60 ticks with inverse checks, and subjected to 80 distinct four-site batch transactions; batch results matched successive writes in both forward and reverse orders. The external expected array is test-only.
    vertex: 7200 dense retention reads, 9600 dense write-isolation reads, 160 order comparisons.
    edge: 216000 dense retention reads, 288000 dense write-isolation reads, 160 order comparisons.
Both duplicate-destination tests rejected. This is not exhaustive enumeration of all 2^3600 fields; the permutation and disjoint mask identities establish their behavior generally. No physical simultaneous-port timing or density claim. Commit f3c68c09e434bc2f16962d89a37264947f1f953d.

## 5. Native geometric point selector independent of packed representation

For native unit vertices q,r their inner products lie in {+/-1,0,+/-1/2,+/-phi/2,+/-(phi-1)/2}. The software uses doubled coordinates, so D=<2q,2r>=4<q,r>. Define the degree-nine polynomial
    S(D)=(D+4) D² (D²-4) (D²-4phi²) (D²-4(phi-1)²)/122880.
At all permitted D except +4 at least one factor vanishes; +4 means q=r. The numerator at +4 is 8*16*12*80=122880 using phi²+(phi-1)²=3 and phi²(phi-1)²=1. Thus S(D)=delta_(q,r). The implementation compares the exact numerator to zero or 122880 and requires equality, not a numerical division. This is an explicit golden polynomial selector for every vertex using only geometric comparisons, not a claim of novelty over polynomial interpolation. The selectors form the coordinate idempotents of the pointwise function algebra: delta_q delta_r=0 for q!=r and delta_q²=delta_q.

For the orthogonal field, define S_edge((q,u),(r,v))=S(<2q,2r>) S(<2u,2v>). This factorizes edge selection and establishes the full product basis of 3600 independent function coordinates. The selector is an alternative mathematical definition; the packed field implementation uses the equivalent native chart index for efficiency and does not evaluate a degree-nine polynomial on every site when writing. Exact tests: 14400 vertex selector comparisons, 900 pure-direction comparisons, 14400 simultaneous H30 covariance comparisons, 10800 edge diagonal and independent coordinate-change assertions. Commit f7e04f9df2b8b2d1d5586d5f5dee757c71044ef5.

## 6. Limits and next steps

Four-channel aggregate and distributed memory are distinct representations, not additive capacity on the same physical carrier. A 120-bit binary field can represent all vertex occupancy patterns; a 3600-bit field can represent all directed orthogonal occupancy patterns if there are 3600 independent storage degrees of freedom. Multiple bit planes or other finite alphabets increase required storage accordingly. A single signed vertex, or one 30-state phase, cannot encode those arbitrary patterns. The larger frame and path function spaces need their own independent state implementation; their combinatorial sizes alone do not prove writable capacity.

Existing dependencies were fetched from GitHub and their function definitions evaluated directly. New executable functions were serialized from the actual executed functions. Run Node.js from this research directory:
    node golden_native_bounded_memory.js
    node golden_native_distributed_memory.js
    node golden_native_memory_selectors.js

No RTL compilation, synthesis, FPGA run, timing, power or physical storage measurement was completed. The local environment was checked for iverilog, Verilator and Yosys; none was found on PATH. Next target is a native multi-valued field, structured independent write/read scheduling and synthesis of ring permutation plus selection logic on the actual IAM platform. Investigate frame/path field dependencies and additional native clock/orthogonal actions without assuming all combinatorial states coexist for free.

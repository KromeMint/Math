# IAM corrective revision 2 — raw transport and selective geometric read
2026-12-10. Additive revision of IAM_Corrective_Revision_1.zip. No changes to preceding engine, audit, or manifest files. This is a coordinate-level software correction, not physical implementation, new primality method, or cryptographic claim.

## Compact coupled observation certificate
Let O be the existing 56 x 40 integer observation matrix and D the verified integral left inverse. K=I_56-O D has K O=0. Every integral row relation r O=0 satisfies r K=r, so the rows of K generate the entire integral relation module. HNF of K^T, transposed, provides a rank-16 integer basis N. Offline exact LLL reduction (scoped exact rational floor replacement for the SymPy Python rational backend, restored afterwards) and nearest-plane/coordinate reduction subtract integer combinations of rows of N from D. Therefore D_new O=I_40 independently of optimization quality. No change to the observation contract or sample order. Maximum absolute coefficient 186059510939145647656 -> 12; compiled signed-shift terms 35325 -> 1864 (94.723% reduction). Not a proof of minimality. Independent rebuild byte-identical. Runtime certificate validates exact left inverse. No division in the runtime decoder, same four-block unchanged coupled window, same 56 observations, no extra resident payload storage. The caller still asserts alignment and absence of writes/gates; not automatically monitored.

## Direct raw-frame update
Let q be the canonical representative for the current projective phase, q'=Gq, I=F_q^-1 and F=F_q'. Partition F into direct/folded four-column blocks F_D,F_F and I into direct/folded four-row blocks I_D,I_F. Define P=F_D L I_D, R=F_F L I_F, B=F_D L I_F. For existing raw 8x5 Y, the independent block update is exactly P Y U^T+R Y V^T. The fused coupled block adds B(Y MV)(U a)^T. These follow from substituting the original local direct/folded transport and mass-to-String injection into the raw encoding, using associativity and distributivity; both F and I change sign under the antipodal representative, so each operator is sign-invariant. All 60 phase operators tested on all 40 raw unit basis vectors for both independent and coupled blocks; 192000 scalar comparisons. Three equivalent separable forms were considered by signed-shift term count; direct+folded selected at 54 phases and shared+direct correction at 6. Fixed phase-keyed programs are elaborated from existing geometry; they are not data-addressed memory. The software still materializes raw intermediates and stores constant programs. This is not physical geometry-local routing or individual-tick realization.

Uncoupled mean compiled term count 593.5 -> 746.7833 (25.83% increase); excludes final branch addition and counts terms, not gates. Old vs new software median microseconds per call at 256-bit residue inputs: independent 287.464 vs 290.380; coupled 328.442 vs 329.262. Five repetitions of 180 calls, after elaboration, same fixtures; old coupled path includes class creation and copy. No meaningful speedup demonstrated. First raw implementation hit a zero-row array shape/broadcast bug; corrected with shape-preserving zero rows, retained initial failure log, and reran all reported tests. Revision 1 remains available and unmodified; raw implementation is opt-in via RawCarrier.

## Selective geometric read
For dual row (h_D^T,h_F^T) of the existing CD[k], a selected four-vector is I_D(Y h_D)+I_F(Y h_F). For post-block read use corresponding row of CD[k] Tjoint^-1 followed by L^-1. This follows by linearity; no full local array is needed. This reads a linear observable of the resident background, not an isolated historical write. Eight- and ten-mode profiles preserve the existing read contracts; indices name fixed geometry functionals, not arbitrary storage addresses. The optional SelectiveCarrier retains exactly the existing state fields and inherited operations. Full read_modes remains unchanged for legacy callers.

## Fresh executed results
- Raw basis sweep: 192000 comparisons; random signed sweep 1680 cases over integers and residues mod 2,3,5,11,25,2^256-189; independent 67200 checks; four coupled blocks 268800 checks; compact decoder 67200 recovered coefficients compared to initial state and prior decoder. The residue modulus is not asserted prime here.
- Continuous independent coordinate oracle: six carriers, ten input modes each, eligible seam exchange, nonlinear bidirectional gates, fused coupled tick. Seven runs: 60 blocks each modulo 2,3,5,11,25; 1080 blocks 256-bit modular; 80 blocks unrestricted exact 4096-bit inputs. 87600 input four-vectors, 4088 nonlinear interactions, 2044 swaps, 350400 full-state scalar comparisons, no mismatches. Kernel suite including basis, signed sweep and timing: 25.859 s (excludes initialization). Exact run 2.662 s; 1080-block run 7.378 s.
- Selective reads: 840 signed-state cases over same seven domains, 30240 individual reads, 120960 scalar comparisons, no resident mutation. 2.153 s excluding initialization. Both post and ordinary modes compared against old full reads. No new primality test executed.
- All original archive files compared byte-for-byte in final packaging; original manifest preserved. New additions listed by REVISION2_SHA256SUMS.txt. Complete historical suite not rerun. No FPGA measurement, binary-ternary completion, or sub-block physical chronology claim.

## Reproduce
From IAM_Testbench with requirements installed and assertions enabled:
```
sha256sum -c CORRECTIVE_SHA256SUMS.txt
sha256sum -c REVISION2_SHA256SUMS.txt
PYTHONDONTWRITEBYTECODE=1 python engine/build_compact_observer.py --output /tmp/iam-compact-new.json
cmp /tmp/iam-compact-new.json engine/compact_observation_certificate.json
PYTHONDONTWRITEBYTECODE=1 python engine/audit_raw_revision.py --output /tmp/iam-raw-new.json
PYTHONDONTWRITEBYTECODE=1 python engine/audit_selective_read.py --output /tmp/iam-selective-new.json
```
Use new output paths. No changes to original launcher: these three new commands exercise opt-in revision 2. The original full launcher still tests its original path.

## Next gates
Reduce phase-program count/term cost using actual clock and orthogonal group relations; distinguish geometry selector from fixed compiled coordinate tables; extend observer contracts to monitored modified windows; audit binary/ternary signage and individual tick chronology before physical implementation. No repository change made in this revision.

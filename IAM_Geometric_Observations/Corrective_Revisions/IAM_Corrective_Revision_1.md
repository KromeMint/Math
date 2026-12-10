# IAM corrective revision 1 — 2026-12-09

Baseline: IAM_Pentlet_Candidate_Retry.zip, Git blob 6efdfe74d6a728a7dcc52023989b54c0e09735b1. The original archive is unmodified. Audit document on KromeMint/Math: commit 4c5ea87489d1a01e3542d1b54eea9ac37eb26fbd. This revision is a software integration correction, not a native hardware implementation. It does not extend primality classification or factorization.

## A1: Observation contracts
The old 42/44/48/50/56-observation decoders assume independent D0 evolution. The public `recover_window` and `MobileDecoder` interfaces now require the explicit keyword `contract='independent_D0'`. Existing callers must supply it. The declaration is a caller assertion, not automatic detection of intervening writes. Do not use these decoders on active coupled state.

The corrected linear coupled one-block operator A equals D0 except for its upper-right block L ⊗ (U a mu^T). The 56-by-40 observation matrix consists of four successive ten-component comparison observations, followed by the corresponding four four-component H5 observations. Its Smith invariants are all 1. The new certificate is produced by elementary integer row elimination and verified by the exact identity D_A O_A = I_40. Hence it remains valid under reduction modulo every positive integer. Largest inverse coefficient: 186059510939145647656. This is a correctness-first decoder, not an economical native implementation.

`coupled_observer.recover_coupled_window(samples, mod=0, contract='coupled_A_no_external_writes')` returns the opening state in the signed observation frame. The four samples must be consecutive, aligned to the same signed payload, and taken before each ordinary coupling-plus-tick. The current audit uses no intervening seam, fresh injection or nonlinear gate. No claim is made for arbitrary changing windows, unaligned samples, or hardware observation costs. Readout collection is external to resident state.

## A2: Clean package behavior
`iam_tick_curvature.py` still elaborates geometry and performs its mathematical checks at import, but it no longer writes a report at import. Standalone report generation requires an explicitly new `--output` file. `run_prime_tests.py` uses an isolated engine copy and verifies the protected source hashes after completion. `run_tests.py` also verifies hashes after completion. `candidate_probe.py` preserves existing classification logic, suppresses bytecode generation and sends a full-run report to a new file rather than replacing the shipped result. The full candidate sweep was not rerun in this revision. Python bytecode generation should be disabled for direct clean import checks.

Seven original entries are deliberately modified in this *new* package (three engine modules, three launchers, and the manifest). All other original entries are byte-identical. Four new protected engine entries are added. No original results JSON was changed. The new manifest verifies 47 engine entries.

## Tests run
- Coupled windows: 1680/1680; 67,200 coefficients; 120 signed vertices × seven rings × two inputs. Rings: integers, mod 2,3,5,11,25 and 2^256−189 (no claim that this is prime). Runtime 8.417 seconds. Initial inputs sampled in signed 128-bit range, not full 256-bit fields.
- Independent legacy 48-read windows: 840/840. Four wrong-contract or wrong-window controls correctly refused.
- Offline certificate rebuilt byte-identically. Earlier Smith-transform attempt encountered integer-to-float overflow in LLL; exact elementary row elimination and certificate verification succeeded. The resulting large coefficients are still an open optimization item.
- Clean import of runtime, coupled observer, certificate builder and candidate module: 111 files unchanged before adding this documentation and evidence; 47 manifest hashes matched.
- Prime launcher smoke: certified field of characteristic 2, two blocks, 480 state comparisons, probe cover check; success. Immediately following ordinary custom test: 30 blocks, 256-bit inputs, 7200 state comparisons; success. This reproduces the previous failing launcher sequence without mutation. Only these smoke/regression profiles were rerun.

## Reproduce
From IAM_Testbench, with required dependencies installed:

    PYTHONDONTWRITEBYTECODE=1 python engine/audit_corrective.py --output /tmp/iam-corrective-fresh.json
    PYTHONDONTWRITEBYTECODE=1 python engine/build_coupled_certificate.py --output /tmp/iam-certificate-fresh.json
    python run_prime_tests.py --case 0 --blocks 2
    python run_tests.py custom --blocks 30 --bits 256

Use new output paths. Do not disable assertions.

## Remaining gates
Reduce the corrected readout cost; require monitored observation-window contracts for writes and nonlinear gates; derive local geometric execution without decode/encode; integrate full binary–ternary signage, individual tick chronology and scalar bands; run complete regression and independent hardware evaluation. No physical timing or power claim. This corrective revision has not been pushed to the repository.

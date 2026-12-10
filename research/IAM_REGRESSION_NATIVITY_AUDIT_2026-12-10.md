# IAM regression and nativity audit — 2026-12-10

Scope: 21 previously delivered local IAM mathematical reference programs, not the entire repository, FPGA implementation, numbered atlas, or physical memory. No original files modified. Main initially observed at 0e7c56b796292b901ad81d277583e9e21e5590af.

## Regression execution
All 21 programs completed with exit 0. The first concurrent batch hit the tool execution limit after 17 confirmed completions; the remaining four were rerun separately to completion. All 21 non-timing outputs matched their earlier saved results exactly after removing timing-only fields/lines. The earlier seeds were intentionally retained for regression reproducibility. Timing is not compared as a benchmark because concurrent and serial execution differ.

| Program | Regression |
|---|---|
| IAM_H24_frame_bridge | PASS |
| IAM_H6_H12_fivefold_bridge | PASS |
| IAM_complementary_projection_algebra | PASS |
| IAM_coupled_string_products | PASS |
| IAM_curvature_cube | PASS |
| IAM_directional_string_cancellation | PASS |
| IAM_four_clock_string_placement_test | PASS |
| IAM_four_direction_closure | PASS (local tested source, see repository correction below) |
| IAM_holonomy_derived_series_standalone | PASS |
| IAM_holonomy_string_termination | PASS |
| IAM_incremental_product_evolution | PASS |
| IAM_joint_string_progression | PASS |
| IAM_local_relation_reference | PASS |
| IAM_mixed_covariant_strings | PASS |
| IAM_native_frame_transitions | PASS |
| IAM_native_invariant_frame_strings | PASS |
| IAM_native_phase_factor_test | PASS |
| IAM_ordered_string_composition | PASS |
| IAM_recursive_directional_interactions | PASS |
| IAM_recursive_fivefold_lift | PASS |
| IAM_recursive_string_termination | PASS |

## Repository discrepancy and correction
Three checked repository sources exactly matched local Git blob SHA1: native invariant frame strings (a27431f909f852e59616e8a6564a45930c258a2f), mixed covariant strings (d4e32ec6e44a3fad7dd41d2e0a8b8754d8c81367), curvature cube (e05f8b30a31d3a91cabda75b77ef0180a948de8e).

The original repository fourth-direction verifier blob e07438cb699ecb48ef65ffa25418e036ec2b7be3 had a missing clause on line 129. Reconstructed exact blob and compilation confirmed SyntaxError: closing parenthesis '}' does not match opening parenthesis '(' (line 129). This was a publication/source-transcription defect; the local executed source was correct. Restored clause 'for _ in N) for s' and preserved the correct version as IAM_four_direction_closure_verified.py, commit 2eced1f078607d62315b328983f6e6ae71f75c26. Fetched corrected GitHub blob 639ba6c74e315e9dc6d0ad6cf50830ebbedc5d69 exactly matches tested local blob. The old file is retained as history, and should not be executed. Corrected local verifier output: 24 path vertices, 36 relationships, 14 cycles, 13 independent graph cycles; binary face rank 17 and cube constraint rank 7; 120 formal expressions, six generators, maximum four basis terms; 17,856 based swaps, 6,944 cycle closures, 28,800 bracket reconstructions, 240 direct difference checks.

## Independent fresh arithmetic checks
New audit source uses direct expanded Hamilton component formulas and polynomial multiplication followed by X^2=X+1 reduction, rather than repeating the same multiplication-table implementation. Seed 20261211. Actual output:
```
{'independent_Hamilton_products': 14400, 'associativity': 1728000, 'two_sided_inverse': 120, 'wide_Hamilton_associativity': 256, 'independent_wide_transport': 256, 'expected_nonclosure_of_additive_module': 1}
i*w doubled coordinates: ((-1, 0), (0, 0), (1, -1), (0, 1))
PASS
```
Wide checks span 32,128,512,2048-bit signed golden coefficients. The final expected negative test is essential: the conjugation-invariant additive module L is not closed under arbitrary Hamilton multiplication. Both i and w=(i+phi*j+(phi-1)*k)/2 are in L, but i*w has scalar -1/2, outside L's integral scalar component. Do not silently mix this module with the earlier multiplicatively closed integral Hamilton quaternion domain. No new arithmetic or physical primitives introduced.

## Release boundary
Reference arithmetic and finite geometry regression passed. The publication defect was found and corrected in a separate version. This does not establish hardware behavior, numbered clock scheduling, independent physical payload capacities, or correctness of every untested property. Older repository verification-file backlog is not represented as complete by this audit. No new mathematical extension attempted during this checkpoint.

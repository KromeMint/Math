# IAM general mathematical reference benchmark — 2026-12-10
Checkpoint after native closed icosian strings (64b80a09505284f27461a6baae5515283ed5e35b). Existing files untouched. Scope is general-purpose mathematical correctness, arithmetic, polynomial trajectories, geometry, and software readiness; not FPGA timing, power, physical memory validation, or cryptographic benchmarks.

## Publication verification
Fetched the latest closed-domain source and results and corrected fourth-order verifier. Git blob SHA1 matched the local files respectively: 8b51048e039d6b71cd0ee27ba4f41d86da756705, 38a962f19c576cb36997b1e1c534e94a5c80fb20, 639ba6c74e315e9dc6d0ad6cf50830ebbedc5d69. The old erroneous fourth-order source is not the verified version.

## Fresh regression
22 locally available reference programs completed, including the latest closed-domain test. First concurrent run stopped at the execution limit after 16 confirmed exits; remaining cases were rerun. The archived recursive lift initially lacked its sibling dependency in the extracted directory; copying the unchanged dependency beside it fixed the setup. Recursive directional interactions needed an additional full rerun due to execution limits; the complete run printed PASS at 23.4583 seconds, with 2048-bit cases completed in 19.2473 seconds. No unresolved mathematical assertion failures. Timing of concurrent regression programs is not comparable to isolated timing. Final completion output observed for all 22:
IAM_H24_frame_bridge, IAM_H6_H12_fivefold_bridge, IAM_complementary_projection_algebra, IAM_coupled_string_products, IAM_curvature_cube, IAM_directional_string_cancellation, IAM_four_clock_string_placement_test, IAM_four_direction_closure (verified source), IAM_holonomy_derived_series_standalone, IAM_holonomy_string_termination, IAM_incremental_product_evolution, IAM_joint_string_progression, IAM_local_relation_reference, IAM_mixed_covariant_strings, IAM_native_closed_icosian_strings, IAM_native_frame_transitions, IAM_native_invariant_frame_strings, IAM_native_phase_factor_test, IAM_ordered_string_composition, IAM_recursive_directional_interactions, IAM_recursive_fivefold_lift, IAM_recursive_string_termination.

## Fresh general arithmetic property tests
New random seed 20261212, 128 cases per input width. Exact norm multiplicativity, norm preservation under carrier transport, both distributive laws, independent expanded Hamilton multiplication, basis conversion, golden/Hamilton involutions, and quaternion norm identity passed. Timing includes all checks, not raw multiplication throughput.
| Input magnitude bits | Cases | Largest observed product coefficient magnitude bits | CPU wall s |
|---:|---:|---:|---:|
|8|128|20|0.0395|
|32|128|68|0.0504|
|128|128|260|0.0464|
|512|128|1028|0.1126|
|2048|128|4100|0.7315|
640 cases, no unexpected failures. The observed growth is not a universal worst-case bound and Python arbitrary precision does not prove fixed-width hardware safety.

## Matched general-purpose polynomial workload
Host: virtualized Intel Xeon Platinum 8370C; CPython 3.13.5; reported cgroup CPU quota four cores. Single-process test, three repeats per case, median wall timings. Same two-component exact integer polynomial at consecutive integer points 0..1999. Baseline is direct Horner evaluation; string method initializes finite differences from the same polynomial, then evolves by addition. Initialization included in the ratio. Reversal verified but not timed. Both store outputs. This is a scalar golden-pair trajectory test, not full hardware/carrier throughput. No optimized external library comparison or statistical confidence intervals.
| Input magnitude bits | Degree | Horner ms | Init ms | Evolve ms | Horner/(init+evolve) | Max output magnitude bits |
|---:|---:|---:|---:|---:|---:|---:|
|32|2|2.311|0.010|1.857|1.238|54|
|32|8|2.664|0.027|3.167|0.834|117|
|32|24|8.473|0.166|8.308|1.000|295|
|128|2|1.108|0.010|1.449|0.759|148|
|128|8|3.316|0.027|3.629|0.907|216|
|128|24|8.290|0.195|8.990|0.903|390|
|512|2|1.802|0.010|1.835|0.977|533|
|512|8|4.429|0.034|3.498|1.254|600|
|512|24|12.363|0.284|9.755|1.231|775|
|2048|2|4.046|0.013|3.830|1.053|2070|
|2048|8|7.156|0.051|4.899|1.446|2136|
|2048|24|21.777|0.390|14.357|1.477|2312|
72,000 point comparisons and 36 complete 2000-step reversal checks passed. Median of rounded ratios 1.0265; range 0.759–1.477. Six wins, five losses, one rounded tie. This does not demonstrate a general speed advantage. Host timing variability and allocation/interpreter overhead matter.

## Evidence maturity score (subjective, not standardized)
0 unsupported/contradicted; 1 concept; 2 limited prototype; 3 measured reference with significant gaps; 4 strong reference with remaining integration gaps; 5 established mathematical property with broad verification. Equal weights across scored categories; untested physical categories excluded.
- Exact arithmetic: 5/5.
- Finite geometry: 5/5.
- General polynomial/string calculus: 4/5.
- Large-coefficient scaling: 4/5.
- Reversible transport and holonomy: 4/5.
- Measured general-purpose CPU performance: 3/5.
- Integration and reproducibility: 3/5.
Total 28/35 (80% reference evidence maturity, not percentage of hardware completion or universal computational superiority). No score for FPGA timing, physical power, independently measured memory, actual concurrent carrier throughput, or application-level general-purpose deployment. Separate architectural premises unchanged. Older reproducibility-file backlog remains.

## Next validation priorities
Establish fixed-width overflow bounds, consolidated dependency and reproducibility manifest, broad general application kernels (polynomial trajectories and geometry), and matched measurements for actual hardware when available. Do not infer physical throughput, area, power, or universal advantage from Python reference tests.

Sources: [polynomial benchmark](IAM_general_polynomial_bench.py) and [arithmetic benchmark](IAM_general_arithmetic_bench.py). Both were run locally; regression logs and numeric JSON output separately packaged in the chat deliverable. 

# IAM — Selective nonlinear interaction in the moving carrier

## Scope
Continuation of IAM Orthogonal Memory Completion. Existing exact signed 8x5 coefficient carrier, selector, forward transport, scalar fold and compact ten-mode basis are reused without modifying originals. The two new gates are proposed nonlinear couplings; this is a software implementation, not a hardware realization.

## Algebra
Represent each four-component boundary vector by x=a+b z in Z[phi,z], with phi^2=phi+1 and z^2=(phi-1)z-1. Equivalently z is a primitive fifth root and phi=1+z+z^-1. In the ordered basis (1,phi,z,phi z), the inherited L is multiplication by phi^2 z. Its field norm is one. Relative conjugation z->z^-1 gives a^2+(phi-1)ab+b^2=u+v phi. The absolute norm is N(x)=u^2+uv-v^2. The runtime evaluates the two quadratic norms by golden-pair multiplication. An independently constructed determinant of multiplication in the power basis (1,z,z^2,z^3) gives a 35-term polynomial; symbolic equality to the runtime formula and invariance N(Lx)=N(x) both passed. These identities are integral and remain valid under modular reduction.

Write X,Y for the direct/folded 4x5 coefficient blocks and M=Y mu for the existing four-vector mass. Define q0=X[:,0]+X[:,1]+X[:,3], q1=X[:,0]+X[:,1]+X[:,2]+2 X[:,4]. These are the final two compact-mode reads. With the ordinary coupled block, M'=LM and (q0',q1')=(L q1,-L q0). Let c=(1,-1,0,0,0) be the terminal fixed direct chain root; Uc=c. Both complementary readouts annihilate c. Define the two nonlinear updates:

* Mass gate: X <- X + [N(M) M] c^T.
* Mixed gate: X <- X + [(N(q0)+N(q1)) M] c^T.

Y is unchanged. The input gain is invariant under the coupled forward tick and under sign reversal; the output vector transforms covariantly. Both gates commute with the coupled tick and signed seam transfer. In the compact basis only mode 7 (zero-based), four independent components, changes. All other 36 mode coordinates are preserved by each gate at the time of application (not claimed to be stationary under ordinary evolution). Since the gains and input mass do not depend on this target, subtracting the same update inverts each gate, and the two gates commute with one another. No reverse chronological tick is involved. No full payload decoding is performed in the gate: it contracts the live raw array into one mass vector and optionally two direct vectors, then commits one shaped delta. The canonical projective chart is the inherited representation; the gate has odd overall degree, so its operation is independent of the sign of that chart. No separate persistent payload memory is added.

## Completed tests
See nonlinear_results.json and nonlinear_run.log. All 1,680 gate cases (120 signed vertices x seven domains x two gates) matched the independent norm-polynomial and direct-contrast oracle; 67,200 raw comparisons, 60,480 untouched mode-component comparisons, 1,680 coupled tick commutations, 3,360 seam commutations, 1,680 inverse checks and 840 gate-order checks passed. 1,483 cases changed state; the remainder legitimately had zero updates. The sign-naive componentwise quadratic gate failed the antipodal covariance test at all 120 signed vertices, as intended. This is a negative control, not a claim that all even-degree physical interactions are invalid.

Six-carrier online runs, fresh ten-mode input on every carrier each block and both nonlinear gates per carrier: modulo 2,3,5,25 for 120 blocks each; 256-bit modulus 2^256-189 for 1,080 blocks; unrestricted exact 4096-bit random input magnitudes for 80 blocks. Total 98,400 four-vector inputs, 19,680 nonlinear gate applications, 393,600 raw full-state comparisons, 2,296 signed exchanges. All pass. Exact integer final maximum coefficient length 20,822 bits, as expected for nonlinear growth. Reported sweep+online wall time about 26.50 s excluding initial imports and symbolic setup, not hardware timing or latency per gate.

## Norm degeneracy census
Exhaustive four-component states over F_p: p=2,3,7,13 have no nonzero zero-norm states; p=5 has 124, p=11 has 4,640. The fifth cyclotomic polynomial is irreducible for the first group (order 4 modulo 5); at p=5 it is (z-1)^4, so 5^3 states have zero norm; at p=11 it splits into four linear factors, so 11^4-10^4 states have zero norm. The gate remains reversible because it is an additive shear, not a division by norm. Norm alone is not a universal nonzero detector. Census script and logs included.

## Limitations
Nonlinear multiplication is explicitly implemented in Python, not established as a native multiplier-free geometric operation or an RTL circuit. The chosen gates use fixed contrast and chart contractions from the existing model; they do not establish arbitrary nonlinear computation, extra independent memory capacity, physical route admissibility for new coupling, or FPGA speed. The reference oracle tracks original signed frames and full reference states for verification only. Runtime persists the existing phase and raw coefficient array and uses temporary intermediates; this does not imply a computer can operate without physical state storage. The exact online inputs are sampled up to the specified bit width, not constrained to have all leading bits set. No repository changes.

## Reproduce
Requires Python, NumPy and SymPy. Run `python audit_nonlinear.py` and `python audit_norm_census.py` in the included source folder. All inherited source dependencies and certificates included.

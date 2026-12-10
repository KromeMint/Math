# IAM mixed-string termination frontier
2026-12-10. Pure exact polynomial/string arithmetic reference, with existing carrier and clock definitions unchanged. This note does not assert a physical mapping or hardware benchmark.

## Termination theorem

Let S(x)=sum_a S_a product_r binom(x_r,a_r), with finite support in nonnegative multi-indices. Coefficients are in Z[phi] or Hamilton quaternions over Z[phi]. Let F be the componentwise maximal nonzero indices and D={b : b<=a for some a in F}. For integer translation h, the translated coefficient at b is sum_{c>=0} S_{b+c} product_r binom(h_r,c_r). Thus indices outside D remain zero, and every coefficient at a maximal a in F remains exactly S_a. Consequently F and D are invariant under reversible integer translation. D is the minimal region closed under taking lower indices containing the support. Temporarily zero components within D must not be discarded. Moreover each b in D is nonzero at some integer translation, since its translated coefficient is a nonzero polynomial in h (the binomial basis is independent in characteristic zero).

For unit progression on axis r, the forward rule S'_b=S_b+S_{b+e_r} is swept in increasing total degree, and the inverse S_b=S'_b-S_{b+e_r} in decreasing total degree. Only pairs b,b+e_r both in D are operated on. These rules are additive and preserve the existing logical signed directions. They do not change the quaternion transport order or assert a new physical schedule.

## Recursive cancellation

In any associative ring, (A+B)^2-(A-B)^2=2(AB+BA), preserving operand order. With B=1 this equals 4A. Repeating the composition k times gives 4^k A, retaining its initial nonzero degree (characteristic zero). With central polynomials P,L,Q and quaternion units i,j, A=iP+L, B=jQ yields 4j LQ since ij+ji=0. Replacing j by i gives -4PQ+4i LQ, which need not have the same degree.

## Executed reference tests

Standalone Python extension used the prior coupled string product, incremental evolution and composition modules unchanged. Seed 20261210. Eight cases: golden and quaternion coefficient types, each at input coefficient widths 32,128,512,2048 bits. Support maxima (8,0,0,0),(0,8,0,0),(0,0,4,4). D has 41 components, versus 495 in the full four-direction degree-8 simplex.

648 signed unit step comparisons against existing dense evolution, 648 exact inverse comparisons, 648 frontier checks, 40 executed recursive square-difference levels (five per case), 848 point evaluations. Dense evolution counted 570240 coefficient add/sub updates; frontier evolution counted 24192, a 95.76% reduction for this deliberately sparse example. Recursive branch degree bound reaches 256, but each actual output remains degree 8. An additional order-sensitive example with deg(P)=8,deg(L)=1,deg(Q)=2 gave degree 3, versus degree 10 for the commuting leading-term control and branch bound 16. 100 additional independent point evaluations passed. Temporary-zero recovery example passed. No assertion failures. CPU wall time 0.9433 seconds, not hardware performance.

This is a structured arithmetic test, not a universal sparsity claim. Dense polynomials may fill the entire simplex. No change to existing files or IAM hardware assumptions.

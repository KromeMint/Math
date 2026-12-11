# IAM native third-order curvature strings — 2026-12-11

Continuation of IAM_MIXED_COVARIANT_STRINGS_2026-12-10.md. No original files changed. Exact arithmetic in the prior invariant Z[phi] module. The abstract cube represents three distinct progression directions, not a claim that the physical 600-cell contains Euclidean cubes or that this is the completed clock atlas.

## Signed cube theorem

Write b_a(v) for the right factor on an edge, J_h(Q)=h^-1 Q h and A_a Q(v)=J_(b_a(v)^-1) Q(v+a). D_a=A_a-I. Let p_i be the ordered group products for the six paths xyz, xzy, zxy, zyx, yzx, yxz in that cyclic order, and p_6=p_0. Set h_i=p_(i+1) p_i^-1. Then h_5 h_4 ... h_0=1 by adjacent cancellation. If the adjacent paths share a prefix s and suffix t, their products are sut and svt, so h_i=s v u^-1 s^-1. These are precisely the six oriented face defects, moved to the same base. This is a signed group identity, not merely an identity in the relative representation.

The relative pullback P_i=J_(p_i^-1) satisfies P_i=J_(h_i) P_(i+1). Both +1 and -1 act trivially here. If every h_i is central, the number of negative faces is even. Conversely every even face sign pattern occurs: each of the twelve edge sign variables toggles its two incident faces; the face adjacency graph of a cube is connected, so its binary incidence image is the even-parity subspace (rank 5, e.g. by a spanning tree). There are 2^5 face patterns, with 2^(12-5)=128 edge sign assignments each. The seven-dimensional kernel consists of vertex sign changes modulo a common global sign, since the cube graph is connected and its square faces generate its cycle space. Thus the five independent face signs are relative-invisible, not five extra independently accessible hardware bits. The six faces can all be negative.

## Third-order additive strings

C_bc=[D_b,D_c]=[A_b,A_c] and L_a=[D_a,C_bc]. For distinct a,b,c,
L_a=A_a A_b A_c-A_a A_c A_b-A_b A_c A_a+A_c A_b A_a.
Consequently L_x+L_y+L_z=0 by cancellation of every ordered triple, even for variable edges. This is an exact operator identity; the individual terms need not vanish. It is the ordinary commutator Jacobi identity realized in the native transport algebra, not a new general identity of mathematics.

For the face h_bc=p_cb p_bc^-1 and K=J_h-I at the site, C_bc=K A_c A_b. Let Ktilde(v)=P_a(v) K(v+a) P_a(v)^-1, P_a=J_(b_a^-1). Then A_a(KF)=Ktilde A_a F and
D_a(KF)=(Ktilde-K) A_a F+K D_a F.
Thus L_a=(Ktilde-K) A_a A_c A_b+K[A_a,A_c A_b].
The first contribution is variation of the transported curvature coefficient; the second is path-order interaction even when Ktilde=K. All operations preserve the existing invariant module. The identity follows by expanding both products; it does not need a continuum limit. Signed central curvature may be invisible to all relative derivatives, which motivates a separately retained signed observable when those distinctions matter.

## Exact reproducible benchmark

Run python IAM_native_cube_curvature.py from research/ with IAM_native_invariant_frame_strings.py alongside. Seed 20261211. Full 120 group multiplication table checked for closure during construction. The four representative h30 right factors are reused from the prior study; 64 ordered triples with repetition are exhaustive for this representative set. Independent random cube edges and centrally twisted flat frames, 100 each at 32,128,512,2048-bit input coefficients. Nested terms checked using direct child differences, ordered path expansion, and curvature coefficient decomposition. One random field per cube: nonzero counts are observations, not universal rank claims. Exhaustive central signs use all 4096 edge assignments.

Raw output:
```
central sign assignments: 4096 patterns: 32 assignments per pattern: 128
four clock ordered triples: 64
clock face signed-order multisets: {(1, 1, 1, 1, 1, 1): 4, (1, 1, 4, 4, 4, 4): 36, (4, 4, 4, 4, 4, 4): 24}
checks: {'additive_jacobi': 864, 'central_minus_0': 11, 'central_minus_2': 180, 'central_minus_4': 194, 'central_minus_6': 15, 'clock_nonzero_nested': 60, 'nested_and_product_checks': 2592, 'nonzero_nested': 460, 'signed_cube_closure': 864, 'transported_faces': 5184}
PASS; CPU wall seconds: 1.3647
```

## Boundary and next direction

No hardware resource, physical force, or full atlas conclusion. The central face signs are geometrically consistent configurations, not proven independently writable/readable memory. Next isolate signed observability and composition of neighboring cubes: cancellation of shared faces after common-base transport, and independent signed readout versus relative quaternion readout. Do not add stored sign tables as an implementation assumption.

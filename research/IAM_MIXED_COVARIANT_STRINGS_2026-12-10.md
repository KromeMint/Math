# IAM mixed-direction covariant string calculus
2026-12-10. Extends the native invariant frame string module without editing it. Prior main head 83f882b6a7d886165f536803c4d42b6950f23999 confirmed before additions.

## Exact mixed child identity
At a logical site v define A_x Q(v)=J_(b_x(v)^-1) Q(v+x), where J_b(Q)=bar(b)Qb and b_x is the existing unit-quaternion edge transport. Define D_x=A_x-I. The commutator [D_x,D_y]=[A_x,A_y] follows by expansion. Set p=b_x(v)b_y(v+x), q=b_y(v)b_x(v+y), h=q p^-1. Since J_a J_b=J_(ba), [D_x,D_y] Q(v)=(J_h-I) J_(q^-1) Q(v+x+y). This is an exact finite mixed difference, not a continuum curvature limit.

On the quaternion vector space over Q(phi), J_h-I vanishes identically iff h is central, i.e. +/-1. For noncentral h the kernel consists of scalar and vector parallel to Im(h); the image is the perpendicular vector plane, so its rank is two. Proof: a fixed quaternion commutes with h, which is equivalent to zero cross product with Im(h); conjugation is orthogonal and preserves scalar part. Individual payloads can have zero mixed defect even when the frame defect is noncentral. Signed -1 is invisible to this relative action, not to absolute carrier signage.

## Relative flatness and termination
For a frame field g(v), edges b_x(v)=g(v)^-1 g(v+x) times arbitrary central signs have central plaquette defect. For Q(v)=J_g(v) P(v) with finite multivariate Newton polynomial P over the prior invariant additive module, D_x Q(v)=J_g(v) Delta_x P(v). Induction gives every mixed child, independent of order, and every child of total order n+1 vanishes for degree <=n. This construction allows independently varying frames, but edges are compatible up to central signs. Arbitrary noncentral defects do NOT imply global path-independent polynomial termination. The test harness uses two logical directions, not a new physical grid or clock.

## Executed verification
The new Python reference imports the unchanged IAM_native_invariant_frame_strings.py. Existing exact 120-vertex embedding, right factors of the four representative clocks, and native invariant coefficient module retained. 14400 group products, 57600 basis plaquette comparisons, 400 random four-edge plaquette tests, 32 relative-flat trajectories (two replicates for each degree 0/2/5/8 and width 32/128/512/2048 bits), 34224 mixed child values, 20448 alternative order checks, 4344 zero child values. Of 1352 flat plaquettes 659 have signed -1 and 693 +1. All assertions passed; observed CPU wall 9.6986 seconds.

Constant edge pair signed defect order census over all 14400 ordered 2I pairs: 1:1080, 2:120, 3:720, 4:1920, 5:1440, 6:4320, 10:4800. Among the 900 ordered pure pairs: 1:60, 2:120, 3:240, 5:480. Orthogonal pure axes anticommute, giving signed -1 but relative identity. For the four representative clock right factors: four equal-direction pairs give identity, all twelve distinct ordered pairs give signed order four (relative order two). These are algebraic edge-pair tests, not a mapping to the numbered atlas or evidence of an independently scheduled physical plaquette. No new clock or memory assumption. Coordinate matrices and multiplication table are reference tools only.

Files: IAM_mixed_covariant_strings.py and IAM_mixed_covariant_strings_results.txt. Existing repository files unchanged.

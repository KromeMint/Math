# IAM Corrective Revision 7 — two-arm golden interaction

## Scope and decisions
Opt-in software extension of Revision 6. The existing matched-block transport, seam eligibility, phase selectors, coefficient space and terminal dynamic String root remain unchanged. The new response is directed, not an antisymmetric replacement for the old gate. No primality diagnostic, factorization procedure, or repository change. This audit does not realize independently timed physical clocks.

## Mathematics
Let A_p=F_p[z]/(z^4+z^3+z^2+z+1), phi=1+z+z^-1, R(x)=x conjugate(x) in F_p[phi]. Define J(x,y)=det(R(x),R(y))(x+y) as in Revision 6. The common transport L multiplies by phi^2 z. Relative norms transform by B=[[2,3],[3,5]], det B=1. Multiplication by phi, denoted Phi, acts on coordinates (a,b,c,d) as (b,a+b,d,c+d), with Phi^2=Phi+I and Phi L=L Phi. Relative norms satisfy R(Phi y)=phi^2 R(y). Define the new coupling K(x,y)=J(x,y)+J(x,Phi y).

The second probe is a golden-unit read transformation, not an independent advance of a resident clock. Over characteristic 2, R(Ly) cycles directions and two probes J(x,y),J(x,Ly) cover all nonzero pairs. Over characteristic 3, B=-I and no number of L powers can restore a zero determinant. By contrast, multiplication by phi^2 on golden pairs has matrix C=[[1,1],[1,2]], determinant one. The polynomial phi^2-phi-1 is irreducible over both F2 and F3, so phi^2 is not in the base field. The cyclotomic polynomial of z is irreducible in both characteristics (2 and 3 each have order four modulo five). Thus A_p is a field, its relative norm to F_{p^2} is nonzero on nonzero elements. For any nonzero y, R(y) and phi^2 R(y) are linearly independent over F_p. If x is nonzero, d0=det(R(x),R(y)) and d1=det(R(x),phi^2 R(y)) cannot both vanish.

**No cancellation theorem for p=2,3.** K=(d0+d1)x+(d0+d1 phi)y. If exactly one determinant is nonzero, its corresponding J cannot vanish: x=-y or x=-phi y respectively would imply the corresponding determinant zero. If both are nonzero and d0+d1=0, K=d1(phi-1)y is nonzero since phi-1 is a unit. In F2 this exhausts the cases. In F3 the remaining case is d0=d1!=0. If K=0, 2x+(1+phi)y=0 implies x=(1+phi)y. But R(x)=(1+phi)^2R(y)=phi^4 R(y)=-R(y) in characteristic 3, forcing d0=0, a contradiction. Therefore K is nonzero exactly when both operands are nonzero in these fields. Exhaustive tests below independently confirm this. No assertion of that property in other characteristics.

Since Phi commutes with L, K(Lx,Ly)=L K(x,y) over Z and every residue ring. K(-x,-y)=-K(x,y); K(x,0)=K(0,y)=0. Unlike J, K(x,x) can be nonzero and K(y,x) need not equal -K(x,y). This deliberate functional change requires the directed source/destination contract. Gate inversion is subtraction of the same contribution because neither source mass changes during the gate. It does not imply inversion across arbitrary future evolution. The two probes add into the same existing terminal String mode; no new persistent coefficient is allocated. Ordinary nonlinear multiplication remains.

## Fresh execution
An independent polynomial oracle derived Phi by reduction in the fifth-root basis. Symbolic matrix identities were checked. Exhaustive pairs: 256 binary and 6561 ternary; base J nonzero 150 and 4800, two clock probes cover 225 and 4800, two golden probes cover 225 and 6400, and the sum K is nonzero exactly for the 225 and 6400 nonzero-input pairs. All 6817 forward covariance and simultaneous sign checks passed, as did comparisons against the polynomial oracle. Explicit nonadditivity witnesses were found in both fields.

Signed sweep: 3360 cases, 134400 full-state and 120960 untouched checks; inversion, execution order and simultaneous antipodal sign checks each 3360/3360. No adjacent contact persisted in this sweep (zero live same-contact commutation tests); covariance is independently checked on the operator. Continuous six-carrier runs, fresh seed: 1580 total blocks across seven separate runs, 94800 four-vector injections, 4424 directed gates, 2212 swaps and 379200 full-state scalar comparisons. All pass. Binary nonzero 294/336 and ternary 324/336; mod5 152/168, mod11 162/168, mod25 166/168, 256-bit residues 3024/3024, exact 4096-bit inputs 224/224. Maximum final exact coefficient width 20821 bits. Audit body 26.813 s, excluding imports; not hardware timing. Prior route tests and full historical regression suite were not rerun. This revision does not demonstrate independent physical phase scheduling or simultaneous independently specified message routing. No new hardware or physical law is established.

## Reproduce
From IAM_Testbench with the previous dependencies installed:
```
sha256sum -c REVISION7_SHA256SUMS.txt
PYTHONDONTWRITEBYTECODE=1 python engine/audit_dual_arm.py --output /tmp/iam-r7-dual-arm.json
```
The original gate remains available; new code and evidence are additive. The audit reuses the previous signed/online harness, substituting the explicit new class and independent polynomial oracle only in its own process, restoring module bindings afterward. The earlier package is unchanged.

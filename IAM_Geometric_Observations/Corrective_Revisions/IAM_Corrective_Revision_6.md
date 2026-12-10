# IAM corrective revision 6 — relative golden-norm area interaction

## Scope
Additive, opt-in software coupling on the Revision 5 transversal carrier. The previous absolute-norm response collapses in characteristic two because the norm to F2 is one on every nonzero element of F16. This revision retains the intermediate relative norm. Existing payload shape, clocks, seam eligibility and forward transport are unchanged. No primality diagnostic is changed.

## Exact mathematics
In A=Z[z]/(z^4+z^3+z^2+z+1), phi=1+z+z^-1 and x=a+bz with a,b in Z[phi]. Relative conjugation fixes phi and sends z to z^-1. Its relative norm R(x)=a^2+(phi-1)ab+b^2=u+v phi. The inherited boundary transport L multiplies by phi^2 z; hence R(Lx)=phi^4 R(x). In the (1,phi) basis the induced matrix is [[2,3],[3,5]], determinant 1. Define Omega(x,y)=u_x v_y-v_x u_y and J(x,y)=Omega(x,y)(x+y). The determinant is unchanged under common transport, so J(Lx,Ly)=L J(x,y) over Z and every residue ring. Also J(y,x)=-J(x,y), J(-x,-y)=-J(x,y), and J(x,0)=J(x,x)=J(x,-x)=0. Independent sign flips of a single operand need not preserve the response. The orientation of the interaction matters. No division is needed.

After the existing eligible seam aligns the source mass to the destination frame, add J times c^T to the destination direct stream; c is the existing fixed terminal String root. The folded stream and nine other compact modes are unchanged at gate application. Because the gate never alters its own source observables it is inverted by subtracting the same contribution, and successive gates using these unchanged sources commute. This is a proposed coupling made from established arithmetic, not a uniquely forced physical law or a multiplier-free implementation.

## Binary and ternary census
The independent oracle computes x(z)x(z^4) by symbolic polynomial reduction, then converts the result to golden-pair coordinates. The symbolic scaling by the matrix above is verified. In F16, R maps nonzero elements onto F4^* with kernel size five, so there are three nonzero norm classes, each of size five. Distinct nonzero classes have nonzero determinant, and x+y cannot vanish for such pairs. Exactly 150 of 256 ordered pairs give nonzero response; the prior operator gives zero for all. Exhaustive census agrees. A nonadditive binary witness in first operand: x=(0,0,0,1), y=(0,0,1,0), fixed second operand w=(0,0,0,1). In F81 the relative norm onto F9 has nonzero fibers of size ten; 8*6*100=4800 nonzero ordered pairs among 6561, matching the old gate count (not necessarily the same pairs). All 6817 small-field forward covariance comparisons and 300 additional wide/ring comparisons pass. The binary classes cycle under the relative norm transport; common advancement preserves relative distinctions, not a method to supply independently advanced probes. Physical independent relative phase scheduling is unresolved.

## Live tests
Signed sweep: 3360 directed cases in Z and moduli 2,3,5,11,25,2^256-189; 134400 full-state and 120960 untouched checks, 3360 inversions, 3360 gate-order and 3360 simultaneous antipodal reversals. Every assertion passed. The sweep contains a conditional live gate/tick commutation test, but no adjacent block contact persists in that sweep, so it executes zero such tests. The arithmetic covariance is tested separately as above, and moving-carrier behavior is checked against the independent oracle online. No claim of persistent contact or a physical one-tick gate.

Six-carrier continuous runs: 120 blocks each modulo 2 and 3; 60 each modulo 5,11,25; 1080 at modulus 2^256-189; 80 with unrestricted exact 4096-bit input magnitudes. Total 1580 blocks across separate runs, 94800 four-vector injections, 4424 directed gates (4104 nonzero), 2212 exchanges, 379200 full-state scalar comparisons. All pass. Binary 218/336 and ternary 212/336 gates are nonzero. Exact maximum final coefficient width 20814 bits. Audit body 25.141 s including census and sweep, excluding imports; not a timing benchmark.

Route regression: reuse Revision 5 audit, temporarily substituting only the opt-in gate and independent oracle within the audit process. Restore original module bindings afterward. Original and optimal fixed occupancy layouts both tested, signed starts, binary, ternary and exact 4096-bit inputs. Total 384 paired gate/no-gate trials, 598560 full-state, 58320 mass, 41280 mode comparisons, 720 gates. 320 final nonzero differences, including 90/128 binary and 102/128 ternary; exact 128/128. All pass. Route/covariance audit body 16.483 s excluding imports. Zero final differences are permitted. All inputs and outputs remain on the previous matched-block software model, not individual physical ticks. Neither all historical tests nor simultaneous independently specified message routing were rerun or established. Ordinary nonlinear integer products remain. No new resident state, history table or repository change.

## Reproduce
From IAM_Testbench with existing requirements installed, assertions enabled and fresh output paths:
```
sha256sum -c REVISION6_SHA256SUMS.txt
PYTHONDONTWRITEBYTECODE=1 python engine/audit_relative_norm.py --output /tmp/iam-r6-relative.json
PYTHONDONTWRITEBYTECODE=1 python engine/audit_relative_routes.py --output /tmp/iam-r6-routes.json
```
The new class is optional; original launchers and arithmetic are unchanged. JSON and logs in revision6_evidence. Original archive files retained byte-identically.

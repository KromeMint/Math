# IAM: Where = What — intrinsic geometric memory and processing

Date: 2026-12-08  
Continuation of the signed quaternion pentlet / live mass and dynamic memory audits.

## 1. Architectural correction

Previous live-memory ports constructed elapsed-tick inverse operators to access a logical word, using a reserved signed plane key. The present experiment instead selects **geometric type**, not a logical word number or origin identity. It uses only the current native projective phase and signed 8-by-5 icosian coefficient array per carrier. There is no elapsed-time counter, reserved key, side sign register, address-to-data map, stored injection history, or decoded backing payload. Native frame coefficients remain fixed descriptions of the geometry; the reference simulator uses host memory for the current coefficients and transient arithmetic.

The original full-pentlet tick and eligible signed seam updates are unchanged. There is no normalization, reverse tick, new scalar cadence, or alteration of the golden fold. The present experiment proposes additional *type couplings*; their physical implementation is not yet established.

## 2. Exact type algebra

Work in the current geometric frame, with X = [X_U; X_V], each stream 4-by-5. A matched forward block transforms each stream as

    X_U -> L X_U U^T
    X_V -> L X_V V_B^T

where L is the existing integer golden equatorial/axial transport. For the direct five-contrast matrix U and folded V_B,

    chi_U(x) = (x-1)^3 (x^2+1)
    chi_V(x) = (x-1)(x^4-2x^3+x^2-5x+1).

Derive the primitive left/right fixed vectors:

    mu_U = (0,0,1,1,0)^T
    mu_V = (-1,-1,0,1,1)^T
    r_U  = (-1,1,0,0,0)^T
    r_V  = (0,-1,0,0,1)^T

mu_U^T U = mu_U^T; mu_V^T V_B = mu_V^T; U r_U = r_U; V_B r_V = r_V.
The folded mass observable is m = X_V mu_V, a **co-moving** four-vector, not a constant absolute scalar. It satisfies m' = L m. Select it by contracting the current signed icosian array with mu_V, then selecting the folded geometry in the current local chart. No inverse elapsed powers are needed.

The rank-one intertwiners between folded and direct streams,

    J = r_U mu_V^T,    K = r_V mu_U^T

satisfy U J = J V_B, V_B K = K U and therefore commute with the common L-transport. They are directional: K J = 0 while J K = 2 r_U mu_U^T, nonzero over the integers (collapses modulo 2). Their construction reflects native eigenmodes, not assumed physical causality. Exact spectral polynomial identities:

    (U-I)^2(U^2+I) = -r_U mu_U^T
    V_B^4-2 V_B^3+V_B^2-5 V_B+I = -2 r_V mu_V^T.

mu_U^T r_U = 0, mu_V^T r_V = 2. Thus a pure folded eigenmode injection has a factor of two and cannot be inverted over even residue rings. For arbitrary-ring mass input use v=(0,0,0,0,1)^T with mu_V^T v=1. Other folded modes can co-evolve but do not affect this observable.

## 3. Dynamic accumulation is already in the forward tick

Choose the following integral chain lying in ker (U-I)^3:

    a = (-1,0,1,1,0)^T
    b = (2,-1,1,-1,-1)^T
    c = (1,-1,0,0,0)^T

Ua=a+b; Ub=b+c; Uc=c. Therefore U^n a = a+n b+binom(n,2)c.
Let X_U = A0 a^T + A1 b^T + A2 c^T with four-vector coefficients A0,A1,A2.
Within this submodule, three integral contractions read the coefficients:

    a* = (-1,-1,0,0,-1)
    b* = (0,0,0,0,-1)
    c* = (0,-1,0,0,1).

The selected three rows of the chain basis matrix have determinant +/-1, so this read is valid over every integer residue ring, even binary and ternary. It is NOT a unique spectral decomposition of arbitrary direct content; arbitrary quadrature-mode content can overlap these contractions. The input geometry a is a deliberate choice of primitive Jordan-chain generator, not uniquely dictated by the carrier.

An injection adds x v^T to the folded stream; then a coupling adds (X_V mu_V) a^T to the direct stream. Ordinary tick carries the result:

    m'  = L(m+x)
    A0' = L(A0+m+x)
    A1' = L(A1+A0+m+x)
    A2' = L(A2+A1).

No active-memory read-modify-write is needed for the three accumulation stages. The tick itself implements those relations; the coupling adds only the folded mass response into the chosen direct shape. No historical timestamp or arbitrary address is carried by the data.

When impulses x_j are expressed in the common signed initial-chart continuation, after T forward blocks the closed form is

    m_T = sum_{j=0}^{T-1} L^(T-j) x_j
    A_i(T) = sum_{j=0}^{T-1} [binom(T-j+1,i+1) - binom(1,i+1)] L^(T-j) x_j, i=0,1,2.

This holds with no seam or with a path transporting all the contributions through a common signed continuation; additional seam-copy couplings add corresponding terms.

## 4. Intrinsic shape control, not only aggregate accumulation

Four successive injections can set any prescribed four-vector mass plus three four-vector dynamic moments, from the zero state. The coefficient matrix (columns correspond to remaining horizons n=1,2,3,4) is

    B = [[1,1,1,1],
         [1,2,3,4],
         [1,3,6,10],
         [0,1,4,10]]

det B = 1; det L = 1. Thus the 16-observable map is integrally invertible, including over arbitrary moduli, by a fixed four-tick pulse-shaping transformation. The audit uses L^(-n) only for initial pulse design with n<=4 and forward signed route selection; no elapsed-time inverse operation appears in the memory runtime. The reference test shapes pulses for arbitrary targets, all 60 native projected initial phases, and six rings.

This establishes 16 independently controllable *observable* scalars per tested carrier in the chosen functional geometry. It neither increases the 40 underlying coordinates nor claims arbitrary recovery of historical inputs. Superposition in a fixed observable can alias histories.

## 5. Native signed cross-seam coupling

For actual eligible contacts, native seam left multiplication transports the contracted mass eight-vector into the destination frame, then selects the folded four-vector there. Add that four-vector to the destination's direct a-mode. All signs are carried by the raw quaternion geometry. No source key, historical location or extra sign flag is used. A canonical frame is selected from current projected phase only; chart-relative signs of actual data are retained. Tests show incorrect sign-ignorant copying fails.

## 6. Executed audit

Geometry audit across all 120 signed phases and rings Z, mod 2, mod 3, mod 5, mod 2^64, mod (2^256-189):
- 720 stationary coupling/tick commutation tests
- 1,440 signed eligible seam cases (each verifies both stationary covariance and load coupling)
- 720 mass-observable nullspace checks
- 599 failures of negative control that discarded seam orientation (orientation aliases modulo 2).
- 5.635 s.

Live tests: six configurations, 1,559 matched blocks, 8,869 mass injections, 8,869 local mass-to-dynamic couplings, 686 additional cross-seam live couplings, 2,048 actual seam swaps, 177,380 scalar oracle comparisons and 16 independent closed-form scalar comparisons. All passed.

| Run | Blocks | Carriers | Input bits | Seconds |
| --- | ---: | ---: | ---: | ---: |
| Closed-form exact | 97 | 1 | 128 | 0.381 |
| Binary | 61 | 6 | 12 | 0.861 |
| Ternary | 61 | 6 | 12 | 0.775 |
| Modular 64 | 180 | 6 | 64 | 3.101 |
| Modular 256 | 1080 | 6 | 256 | 17.305 |
| Exact wide | 80 | 6 | 4096 | 1.535 |

Main audit including geometry: 29.599 s (excludes import regeneration).
Pulse-control audit: 360 arbitrary target states, 5,760 scalar checks, 1,440 forward blocks, 1.940 s. All passed. Both test scripts are included; fixed seeds regenerate stimuli. Independent reference oracle keeps current signed-frame vectors only in the test harness, not serving the runtime. The reported run is not a hardware benchmark.

During initial smoke testing, the inherited scalar shift/add helper attempted a NumPy fixed-width inference when a contraction produced only scalar outputs; fixed locally by forcing object dtype before modular reduction. The released code and complete audit logs are the post-fix runs.

## 7. Limits and next steps

This is a concrete alternative to logical addressing, not proof of unrestricted content-addressable recall or arbitrary lossless history compression. The folded mass observable is rank four, many folded configurations share it; the active chain read assumes the indicated three-mode submodule. The architecture still selects an immediate geometric frame and a function type. Those are native geometric distinctions, not immutable word addresses. A physical implementation of the proposed coupling and its cost remain open.

Next: derive all independent covariant geometric type interactions, rather than optimize the old elapsed-tick address operators. Study the mixed binary/ternary contrast lattice, quadrature mode, gluing, and additional native directed interactions without division or normalization. Determine whether further independent shape-defined readouts and operations arise naturally from the remaining carrier geometry.

## Reproduce

Requires Python with NumPy and SymPy. From the extracted audit folder:

    python audit_intrinsic_memory.py
    python audit_mode_control.py

The archive includes the fixed geometric certificates, reference transport code, both audit scripts, logs and summary results. No injected data history is included.

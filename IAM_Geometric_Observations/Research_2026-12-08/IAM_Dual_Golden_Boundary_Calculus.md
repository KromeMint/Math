# IAM — Dual golden boundary calculus and projected pentlet recovery

2026-12-08. Continuation of IAM Scalar-Invariant Golden Fold Sewing and IAM Forward Folded Lag Recovery. The computational carrier remains the **pentlet**. Use the stipulated scalar band bounds 2s/phi, 2s phi and the previously verified C-upper / B-lower seam with opposite information polarity. No reverse S tick, physical force law or physical radial propagation inferred.

## 1. Golden conjugation and the native equatorial track

As in the prior scalar audit, let A_n be the direct 5-clock, O_n=A_n-phi A_(n+1), and P_n=phi(A_(n+1)-A_n), a unit native ray perpendicular to Im(g), where Re(g)=phi/2 and Ad_g rotates by 72 degrees. The 12 rotation families each partition the 30 signed native pure rays into A,-A,O,-O,P,-P. The signed C-upper seam representative at matched block n is

    Q_n=s phi^(2n+1) P_n.
    Q_(n+1)=phi^2 Ad_g Q_n.
    Q_(n+2)=phi Q_(n+1)-phi^4 Q_n.

The field conjugation sends phi to psi=1-phi=-phi^-1 and a+b phi to (a+b)-b phi. To express conjugate quaternion coordinates in the original orientation convention, choose the fixed proper signed permutation
    M(w,x,y,z)=(w,y,x,-z).
It swaps the two imaginary coordinates and negates the third, so it preserves the oriented quaternion algebra. Let shadow=M composed with field conjugation. (This choice of mirrored coordinate frame is explicit; it is not a new physical rotation or temporal step.) The audit checks shadow is an involutive group automorphism on all 120 icosians, including all 14,400 products. The naked Galois image has the mirrored coordinate convention.

Define h=-shadow(g)^2. Then h belongs to the original 12 rotations with positive real phi/2. Projectively shadow(g)=h^3, and h-map twice gives g^-1, four times gives g. The 12 rotations therefore partition into three 4-cycles under this construction. These are four-element maps of the fivefold clock rotation labels, not a claim that they equal the four original h30 clock words. For each g and all five starting positions, the shadow P track is exactly the native equatorial P track of h with a fixed offset j and advance +3 positions modulo 5. No sign ambiguity for the 12 chosen deterministic starting frames.

The conjugate boundary String obeys
    Qbar_(n+1)=psi^2 Ad_shadow(g) Qbar_n
    Qbar_(n+2)=psi Qbar_(n+1)-psi^4 Qbar_n.

Here Qbar includes the fixed proper frame transformation, whereas bar on a scalar means field conjugation. The algebraic block index advances +1 in both arms. The second arm contracts by phi^-2 and has 216-degree oriented rotation about h's axis; the negative sign of odd psi powers is a polarity, not a temporal step. Importantly: all 180 conjugated complete ordered phase pairs fail the original positive-neighbor A/B/C selector. Thus shadow is verified as an equatorial **information-direction** track and an algebraic group map, not a second admissible route of the same fixed phase selector. To construct a different shadow phase graph one would have to transform its eligibility relations as well; no such physical or computational chronological extension is asserted here.

## 2. Dual integer String from the two embeddings

Multiply the outward and shadow quadratic factors:
    (E^2 - phi E + phi^4)(E^2 - psi E + psi^4)
      = E^4 - E^3 + 6E^2 + 4E + 1.

Thus either golden coefficient String of the boundary satisfies
    q_(n+4)=q_(n+3)-6q_(n+2)-4q_(n+1)-q_n.

The quartic is irreducible over Q, witnessed by its reduction x^4+x^3+1 over F_2: no roots and not divisible by the only irreducible monic quadratic x^2+x+1. This is the rational minimal characteristic polynomial of the exact 4D linear boundary transport below. Each nonzero vector of that 4D rational space has minimal polynomial four. This need not be the minimal recurrence of every projected read in every finite field.

Write z=u P_0+v P_1 with u=a+b phi, v=c+d phi (coefficients in Z[phi]). The planar basis is native, not a generic Cartesian fitting. Rotation R=Ad_g takes P_0 to P_1 and P_1 to -P_0+phi^-1 P_1, hence phi^2 R maps (u,v) to (-phi^2 v, phi^2 u+phi v). The integer coefficient map on x=(a,b,c,d)^T is

    L=[[0,0,-1,-1],
       [0,0,-1,-2],
       [1,1,0,1],
       [1,2,1,1]].

det L=1 and char(L) is the quartic above. Basis transport agrees exactly in every one of 60 native phase frames, including the conjugate transport (240 arbitrary coefficient payloads). The scale-only operation phi is F=[[0,1],[1,1]]; phi^2 corresponds to F^2=[[1,1],[1,2]]. Its two eigenvalues are phi^2 and psi^2. On this basis L^5=diag(F^10,F^10), F^10=[[34,55],[55,89]]. No independent shadow storage is necessary if the golden coefficient pair is retained; the two real embeddings of a given ring element are algebraically related, not two arbitrary independent payloads. The coupled pentlet test below instead allows arbitrary independent transport-route payloads.

## 3. Scalar-invariant joint curvature norm

Let r_n^2=||Q_n||^2. Then
    r_(n+1)^2=phi^4 r_n^2
    Q_n dot Q_(n+1)=phi r_n^2/2
    D_n=||Q_n cross Q_(n+1)||^2
       = r_n^4 (7+11 phi)/4.

For s in Q(phi), write N(s)=s sigma(s). Since N(phi)=-1, the joint radii product is N(s)^2. The signed inner-product norm is -N(s)^2/4. The area-squared (Gram determinant) norm is 5 N(s)^4/16, because N(7+11 phi)=5. In particular golden-unit scales have constant products 1, -1/4 and 5/16 respectively. This is an algebraic norm identity, not a physical conservation postulate. For actual doubled-coordinate arithmetic the dot4 numerator differs by factor 4 and Gram determinant numerator by factor 16, which the code accounts for. Verify 3,600 cases across 60 starts, 5 scales and 12 blocks.

## 4. A universal single-read obstruction modulo eleven

Take a constant integer scalar row w and observe w L^n x. For each of the four coordinate rows the 4-block observation matrix Smith form is (1,1,1,11), determinant -11. The obstruction is not due to too short a sample window: over F_11 the characteristic polynomial factors (E-5)(E-3)^2(E-1), and ker(L-3I) has dimension two, with a basis (1,1,-3,0)^T, (1,2,0,-3)^T. Every fixed scalar row annihilates a nonzero vector of this eigenspace. That invisible vector persists under all forward powers. For e0 a witness is (0,1,3,-3)^T.

Two reads at two consecutive blocks remove the obstruction, including the paired coefficients (a,b) of u, or (a,c), the constant coefficients of both planar coordinates. All possible paired reads tested:

    row pair   det [C;CL]
    0,1        1
    0,2       -1
    0,3        2
    1,2        2
    1,3       -1
    2,3        1.

The unit cases give integer universal recovery. Thus one does not need four readings per block, but reducing to a universally decodable fixed scalar read loses information. This is a linear observation theorem on the 4D lattice, not a statement about arbitrary nonlinear encodings.

## 5. Couple the boundary String and prior pentlet phase payload

Use the previously proved universal co-moving 5D transport matrices U,V from IAM Forward Folded Lag Recovery (60 phase frames, supplied exact JSON and reproduction script). For a mathematical tensor extension let

    A=L tensor U, B=L tensor V, T=diag(A,B).
    x_(n+1)=A x_n, y_(n+1)=B y_n.

The two streams x,y are arbitrary and independent 20-coordinate integer payloads, not restricted to separable vectors. This is a chosen algebraic extension, not a demonstrated new geometric route. All operations refer to matched-block cadence, one direct step vs two folded steps in the prior phase model, not equal elapsed physical ticks.

With full 20-coordinate differences d=y-x, the stacked observation using three blocks has all 40 Smith invariants equal to one. Project onto the two golden coefficients of the first planar coordinate instead, retaining ten contrast components per block, via C=[I2,0] tensor I5. Set W=[-C,C], and O=[W; WT; WT^2; WT^3]. O is 40 by 40 with

    det O=49171 (prime)
    Smith(O)=(1 repeated 39,49171).

Thus rational recovery is unique from four blocks, but universal modular recovery has exactly one non-unit factor. The next block supplies ten further rows, each of which individually raises the rank from 39 to 40 modulo 49171. Since det O is prime, appending any one row gives an integral left inverse.

Construct one exact integer decoder for each extra row r: with p=49171 and J=adj(O), set v=rJ. Choose k such that v_k is nonzero mod p and take z=J[:,k]/v_k mod p (represented as centered integers); then J-zv is entrywise divisible by p. The 40 by 41 matrix

    D_r=[(J-zv)/p, z]

satisfies D_r [O;r]=I. Verify all ten identities exactly, and their unit Smith forms. Chosen smallest max-norm decoder among those ten has maximum coefficient 582,204,310. This is a certified decoder, not an optimized hardware implementation. 24 independent dense replays include integer arithmetic and 11 residue rings (2,3,5,11,25,121,49171,49171^2,2^32,3^20,2^64-1), at modular block indices beyond a trillion. The integer identity, not the finite sample set, establishes universal modular recovery.

Compare all constant paired-coordinate observations (number of blocks to get all-unit Smith):
    (0,1), (0,3), (1,2), (2,3): 5;
    (0,2), (1,3): 6.
The 4+1 scalar strategy above is more economical in total observations than five full 10-coordinate reads; the decoder's coefficient size remains an efficiency question.

## 6. Exact golden determinant and split embedding

Before expanding into rational integer coefficients, use the 2D golden boundary matrix Lg=[[0,-phi^2],[phi^2,phi]] over Z[phi]. Repeat the above projected observation on the first golden planar coordinate, i.e. five golden contrasts each block and a 20 by 20 square golden observation matrix Og. Its exact determinant is

    det Og=5120799339089 + 8285627380214 phi
          =phi^52(211+25 phi).

The power phi^52 is a unit. N(211+25 phi)=49171, agreeing with the expanded determinant. Golden equation mod 49171 has roots 17711 and 31461. At root 17711, Og has rank 20 and determinant 904 modulo p; at root 31461 it has rank 19, because 211+25*31461=0 mod p. This isolates the alias to one split embedding of the common carrier. The fifth observed scalar removes it; it does not furnish a general prime factorization claim.

## 7. Reproduction and provenance

Python 3 with NumPy and SymPy. This bundle includes native_geometry.py and iam_tick_curvature.py, the prior fold-lag verifier and exact fold_lag_results.json source for U,V, the new verifier, log and new JSON including all integer decoders, split evidence, and 12 clock-pair mappings. To regenerate the previous U,V certificate if desired:

    OPENBLAS_NUM_THREADS=1 python iam_fold_lag_recovery.py

Then run:

    OPENBLAS_NUM_THREADS=1 python iam_dual_boundary.py

The geometry script executes on import and reports its separate runtime. The dual audit checks 14,400 shadow products, all 60 native shadow track positions, 240 arbitrary plane coordinate transformations, 3,600 dual metric cases, 10 left inverses and 24 coupled replays. No external repository files are needed. No repository changes were made. Next target: seek an integral reduced-coefficient decoder derived from the native H5 measurements and inspect noncommuting cross-clock sewing, retaining all four golden-clock labels. The shadow full-state eligibility result above and the chosen tensor extension are explicit boundaries on the claims.

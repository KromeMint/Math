# IAM native two-block folded observation — 2026-12-12

Additive checkpoint, following [Where = What](../Research_2026-12-08/IAM_Where_Equals_What.md), [orthogonal memory completion](../Research_2026-12-08/IAM_Orthogonal_Memory_Completion.md), and [full pentlet implementation](../Research_2026-12-08/IAM_Full_Pentlet_Implementation.md). This is a new isolated reference derivation, not a claim of priority over all archived work or hardware implementation.

## Exact observation

Use the existing B-arrival folded five-contrast map V=V_B, and four-lane boundary map L:
```
V = [[2,1,0,0,1],[0,0,0,0,-1],[1,0,0,0,0],[1,-1,-1,-1,-1],[0,1,1,2,2]]
L = [[0,0,-1,-1],[0,0,-1,-2],[1,1,0,1],[1,2,1,1]]
mu = [-1,-1,0,1,1]
```
mu V=mu. The folded array X is 4 by 5, with sixth contrast the negative sum of the first five. The native folded state advances X' = L X V^T in the common signed local frame. If a known relative chart sign epsilon applies, use X'=epsilon L X V^T. No new tick, state, or stored identity.

Choose zero-based orientation differences r0=e0-e2, r1=e1-e2 as covectors on the first five coordinates. Read mass and these two differences at the opening block, then the same two differences at the next block. For the latter apply only the fixed one-step coefficient conversion epsilon L^-1. This is an observation-coordinate conversion, not a reverse carrier tick or elapsed-time inverse. Stack the five rows:
```
O = [[-1,-1,0,1,1],[1,0,-1,0,0],[0,1,-1,0,0],[1,1,0,0,1],[-1,0,0,0,-1]]
O^-1 = [[0,1,-1,1,1],[0,0,0,1,1],[0,0,-1,1,1],[1,2,-2,3,4],[0,-1,1,-1,-2]]
det O = 1
det L = 1
```
Let R contain the two difference rows. The observed array is Z=[X mu^T | X R^T | epsilon L^-1 X' R^T]=X O^T. Thus X=Z (O^-1)^T. This recovers all twenty opening folded coefficients over every integer residue ring (including even and composite moduli) by additions and fixed signed integer multiples. The maximum absolute inverse coefficient is 4. The four extra four-vector observations are dimension-minimal for unrestricted folded recovery when mass is already known: over a field five scalar contrast unknowns require rank five. The claim is about this observation contract, not the fewest possible physical probes. Five total observations here refer to four-vector reads.

Enumerated all fifteen differences of six orientation coordinates (sixth = negative sum). None of the corresponding single fixed differences measured at four consecutive blocks, plus mass, gives a unit determinant. Enumerated all 105 pairs of distinct differences at two consecutive blocks plus mass: exactly three pairs give unit determinant, namely {(0,2),(1,2)}, {(0,1),(0,2)}, {(0,1),(1,2)}. The first has the smallest inverse coefficient height (4 versus 7 for the other two) among these pairs. Other observation schedules are not excluded.

## Executed reference and reproduction

Python/SymPy exact matrix audit, seed 20261212. Thirty random signed 256-bit states per sign and modulus, exact integer and moduli 2,3,4,5,25,2^64,2^256-189. 480 states, 9600 exact scalar recovery comparisons; all passed. The sign was deliberately supplied to the reference from the simulated chart transition, not recovered from arbitrary payload. The existing signed phase geometry must provide it for any integration.
```python
import sympy as s, random, itertools
V=s.Matrix([[2,1,0,0,1],[0,0,0,0,-1],[1,0,0,0,0],[1,-1,-1,-1,-1],[0,1,1,2,2]])
L=s.Matrix([[0,0,-1,-1],[0,0,-1,-2],[1,1,0,1],[1,2,1,1]])
mu=s.Matrix([[-1,-1,0,1,1]])
R=s.Matrix([[1,0,-1,0,0],[0,1,-1,0,0]])
O=mu.col_join(R).col_join(R*V)
assert mu*V==mu and O.det()==L.det()==1
E=s.eye(5).col_join(-s.ones(1,5))
roots={p:E[p[0],:]-E[p[1],:] for p in itertools.combinations(range(6),2)}
assert all(abs(s.Matrix.vstack(mu,*[r*V**k for k in range(4)]).det())!=1 for r in roots.values())
good=[]
for a,b in itertools.combinations(roots,2):
    A=roots[a].col_join(roots[b])
    H=mu.col_join(A).col_join(A*V)
    if abs(H.det())==1: good.append((a,b,max(map(abs,H.inv()))))
assert len(good)==3 and min(x[2] for x in good)==4
rng=random.Random(20261212)
checks=0
for m in (None,2,3,4,5,25,2**64,2**256-189):
    for sign in (-1,1):
        for _ in range(30):
            X=s.Matrix(4,5,[rng.getrandbits(256)*rng.choice([-1,1]) for _ in range(20)])
            if m: X=X.applyfunc(lambda x:x%m)
            Y=sign*L*X*V.T
            if m: Y=Y.applyfunc(lambda x:x%m)
            Z=(X*mu.T).row_join(X*R.T).row_join(sign*L.inv()*Y*R.T)
            Xhat=Z*O.inv().T
            if m: Xhat=Xhat.applyfunc(lambda x:x%m)
            assert Xhat==X
            checks+=20
print('PASS',checks,'scalar recovery comparisons')
```

## Boundary and next

This is a write-free two-block folded observation; direct-stream terminal-only writes do not affect the folded update under the documented coupling, but arbitrary folded writes during the aperture do. The reference uses ordinary host matrices and assumes access to the specified contrasts; actual port availability, signed seam tracking, concurrent folded injections, fixed-width intermediate bounds, RTL and physical timing are not established. Do not add a side sign register or pretend that the mass observable alone determines the folded stream. This does not add storage or replace the existing full-carrier 42/44/48/50/56-observation decoders. Next establish the live-write correction using only eligible signed geometric interactions, then integrate the terminal-result observation contract of Corrective Revision 13 without removing the quadrature coupling or conflating invariant keys with full payloads.

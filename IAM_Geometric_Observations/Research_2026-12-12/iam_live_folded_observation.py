"""Exact two-block opening-state observation with live folded writes.
All matrix arithmetic is reference-only; no runtime history required by the formulas.
"""
import itertools, random
import sympy as s
V=s.Matrix([[2,1,0,0,1],[0,0,0,0,-1],[1,0,0,0,0],[1,-1,-1,-1,-1],[0,1,1,2,2]])
L=s.Matrix([[0,0,-1,-1],[0,0,-1,-2],[1,1,0,1],[1,2,1,1]])
mu=s.Matrix([[-1,-1,0,1,1]])
R=s.Matrix([[1,0,-1,0,0],[0,1,-1,0,0]])
H=mu.col_join(R); O=H.col_join(R*V); I=O.inv(); K=L.inv()
assert O.det()==L.det()==1 and mu*V==mu
# opening X, pre-step increments A, closing-frame increments B:
# Y=eps*L*(X+A)*V.T+B. Corrections need only 4x2 projected write sums.
assert O*I==s.eye(5)
# correction subspace: A*V.T*R.T and B*R.T each surject onto 4x2
assert R.rank()==(R*V).rank()==2
assert (R*V)[:,[0,1]].det()==1
assert R[:,[0,1]].det()==1
# H has primitive rank 3, closing observation is independent on its kernel.
assert H.rank()==3
assert (H*I[:,3:5])==s.zeros(3,2)
assert (R*V*I[:,3:5])==s.eye(2)
# closing weights: first three observations can be streamed, no decoded X needed.
rng=random.Random(20261212)
def randmat(rows,cols,bits=256):
    return s.Matrix(rows,cols,[rng.getrandbits(bits)*rng.choice((-1,1)) for _ in range(rows*cols)])
def red(X,m):return X.applyfunc(lambda x:x%m) if m else X
counts=dict(states=0,write_free_scalar=0,live_scalar=0,selective_scalar=0,projected_corrections=0,collision=0,wrong_sign=0,uncorrected_fail=0)
for m in (None,2,3,4,5,25,2**64,2**256-189):
    for eps in (-1,1):
        for trial in range(30):
            X=red(randmat(4,5),m); Y0=red(eps*L*X*V.T,m)
            E=X*H.T
            Z=E.row_join(eps*K*Y0*R.T)
            assert red(Z*I.T,m)==X
            counts['write_free_scalar']+=20
            # Four arbitrary rank-one writes per boundary, represented by native orientation root inputs.
            roots=list(itertools.combinations(range(6),2))
            lift=s.eye(5).col_join(-s.ones(1,5))
            A=s.zeros(4,5); B=s.zeros(4,5); Cpre=s.zeros(4,2); Cpost=s.zeros(4,2)
            for _ in range(4):
                a,b=rng.choice(roots); v=lift[a,:]-lift[b,:]; u=randmat(4,1)
                delta=u*v; A=red(A+delta,m); Cpre=red(Cpre+u*(v*V.T*R.T),m)
                a,b=rng.choice(roots); v=lift[a,:]-lift[b,:]; u=randmat(4,1)
                delta=u*v; B=red(B+delta,m); Cpost=red(Cpost+u*(v*R.T),m)
            assert red(Cpre-A*V.T*R.T,m)==s.zeros(4,2)
            assert red(Cpost-B*R.T,m)==s.zeros(4,2)
            counts['projected_corrections']+=16
            Y=red(eps*L*(X+A)*V.T+B,m)
            F=red(eps*K*(Y*R.T-Cpost)-Cpre,m)
            assert red(E.row_join(F)*I.T,m)==X
            counts['live_scalar']+=20
            # Scalar output = first-observation contraction plus final corrected contraction.
            for i in range(4):
                for j in range(5):
                    a=(E[i,:]*I[j,:3].T)[0]
                    b=(F[i,:]*I[j,3:5].T)[0]
                    assert (a+b-X[i,j])%m==0 if m else a+b==X[i,j]
                    counts['selective_scalar']+=1
            # Any unknown change in the two-dimensional closing observation space can alias.
            J=s.zeros(4,2); J[0,0]=1
            D=J*I[:,3:5].T
            assert red(D,m)!=s.zeros(4,5) and D*H.T==s.zeros(4,3)
            assert red(eps*L*(X+D)*V.T+B-eps*L*D*V.T+eps*L*A*V.T,m)==Y
            counts['collision']+=1
            if red(E.row_join(eps*K*Y*R.T)*I.T,m)!=X:counts['uncorrected_fail']+=1
            if red(E.row_join(-eps*K*Y0*R.T)*I.T,m)!=X:counts['wrong_sign']+=1
            counts['states']+=1
print('O=',O.tolist(),'inverse=',I.tolist(),'L inverse=',K.tolist())
print('PASS',counts)

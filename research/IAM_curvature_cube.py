"""Exact signed cube identity and covariant Jacobi test; IAM reference only."""
from IAM_native_invariant_frame_strings import vertices,B,ZERO,raw,div,conj,mat,apply,sub,plus,scale,enc,j
from itertools import product
from collections import Counter
from random import Random
from time import perf_counter

def main():
    start=perf_counter(); G=vertices(); ix={q:i for i,q in enumerate(G)}
    e=ix[B[0]]; z=ix[scale(B[0],-1)]; I=range(120)
    T=[[ix[div(raw(a,b),2)] for b in G] for a in G]
    inv=[ix[conj(a)] for a in G]; M=[mat(a) for a in G]
    def m(a,b): return T[a][b]
    def word(ws):
        a=e
        for b in ws: a=m(a,b)
        return a
    def pull(a,q): return apply(M[inv[a]],q)
    paths=((0,1,2),(1,0,2),(1,2,0),(2,1,0),(2,0,1),(0,2,1))
    edges=[(s,k) for s in range(8) for k in range(3) if not s&(1<<k)]
    assert len(edges)==12
    C=Counter(); rng=Random(20261210)
    basis=[tuple((int(i==k),0) for i in range(4)) for k in range(4)]
    def path(E,s,ws):
        a=e
        for k in ws:
            a=m(a,E[s,k]); s|=1<<k
        return a
    def cube(E):
        P=[path(E,0,w) for w in paths]; L=[]; H=[]
        for k,w in enumerate(paths):
            v=paths[(k+1)%6]; r=next(i for i in range(3) if w[i]!=v[i]); assert r in (0,1)
            s=sum(1<<a for a in w[:r]); g=path(E,0,w[:r])
            f=m(path(E,s,w[r:r+2]),inv[path(E,s,v[r:r+2])]); L.append(f)
            h=m(m(g,f),inv[g]); H.append(h)
            assert h==m(P[k],inv[P[(k+1)%6]])
        assert word(H)==e
        assert H[-1]==inv[word(H[:-1])]
        return P,L,H
    def jacobi(E,Q):
        # Apply nested commutators independently, by evaluating differences on subpaths.
        def d(f,k,s): return sub(pull(E[s,k],f(s|1<<k)),f(s))
        def comm(f,a,b,s): return sub(d(lambda t:d(f,b,t),a,s),d(lambda t:d(f,a,t),b,s))
        R=[]
        for a,b,c in ((0,1,2),(1,2,0),(2,0,1)):
            R.append(sub(d(lambda s:comm(Q,b,c,s),a,0),comm(lambda s:d(Q,a,s),b,c,0)))
        assert plus(plus(R[0],R[1]),R[2])==ZERO
        return R
    def verify(E,Q,P,H):
        q=Q(7); V=[pull(p,q) for p in P]
        for k,h in enumerate(H):
            u=V[(k+1)%6]
            assert sub(V[k],u)==sub(pull(h,u),u)
            assert enc(V[k])==j(G[inv[P[k]]],enc(q))
            C['face_payload_checks']+=1
        R=jacobi(E,Q)
        # Direct six-path Jacobi terms, in cyclic (x,y,z) order.
        expected=[plus(sub(V[0],V[5]),sub(V[3],V[2])),plus(sub(V[2],V[1]),sub(V[5],V[4])),plus(sub(V[4],V[3]),sub(V[1],V[0]))]
        assert R==expected
        C['jacobi_payload_checks']+=1
        C['nonzero_jacobi_terms']+=sum(x!=ZERO for x in R)
    d=110; b=99; b1=m(m(inv[d],b),d); rights=[b,b1,m(m(inv[d],b1),d),d]
    pure=[i for i,g in enumerate(G) if g[0]==(0,0)]
    for name,pool in [('clock',rights),('pure',pure)]:
        for xyz in product(pool,repeat=3):
            E={(s,k):xyz[k] for s,k in edges}; P,L,H=cube(E)
            C[name+'_cubes']+=1; C[name+'_untransported_nonclosure']+=word(L)!=e
            if name=='clock':
                for q in basis: verify(E,lambda s:q,P,H)
    patterns=Counter()
    for signs in product((e,z),repeat=12):
        E=dict(zip(edges,signs)); P,L,H=cube(E)
        assert all(h in (e,z) for h in H); pattern=tuple(h==z for h in H)
        assert sum(pattern)%2==0; patterns[pattern]+=1
        C['central_cubes']+=1
    assert len(patterns)==32 and set(patterns.values())=={128}
    def randq(bits): return tuple(tuple(rng.getrandbits(bits)*rng.choice((-1,1)) for _ in range(2)) for _ in range(4))
    for bits in (32,128,512,2048):
        for name,pool in [('clock',rights),('pure',pure),('full',list(I))]:
            for _ in range(40):
                E={k:rng.choice(pool) for k in edges}; Q={s:randq(bits) for s in range(8)}
                P,L,H=cube(E); verify(E,Q.__getitem__,P,H)
                C['variable_'+name+'_cubes']+=1
                C['variable_untransported_nonclosure']+=word(L)!=e
                # Independent local frame changes: every based loop conjugates at origin.
                g=[rng.randrange(120) for _ in range(8)]
                E2={(s,k):m(m(inv[g[s]],a),g[s|1<<k]) for (s,k),a in E.items()}
                P2,L2,H2=cube(E2)
                assert H2==[m(m(inv[g[0]],h),g[0]) for h in H]
                Q2={s:apply(M[g[s]],q) for s,q in Q.items()}
                assert jacobi(E2,Q2.__getitem__)==[apply(M[g[0]],q) for q in jacobi(E,Q.__getitem__)]
                C['frame_covariance']+=1
    print('exact_group_products',120**2)
    print('central_face_patterns',len(patterns),'edge_assignments_per_pattern',next(iter(patterns.values())))
    print('checks',dict(sorted(C.items())))
    print('PASS CPU seconds',round(perf_counter()-start,4))
if __name__=='__main__': main()

"""Native signed cube and third-order curvature strings; exact golden arithmetic."""
from IAM_native_invariant_frame_strings import vertices,B,ZERO,raw,div,conj,mat,apply,sub,plus,scale
from itertools import product,permutations
from collections import Counter
from random import Random
from time import perf_counter

def main():
    start=perf_counter(); G=vertices(); ix={q:i for i,q in enumerate(G)}
    e=ix[B[0]]; z=ix[scale(B[0],-1)]; I=range(120)
    T=[[ix[div(raw(a,b),2)] for b in G] for a in G]
    inv=[ix[conj(a)] for a in G]; M=[mat(a) for a in G]
    def m(a,b): return T[a][b]
    def pull(a,q): return apply(M[inv[a]],q)
    def J(a,q): return apply(M[a],q)
    def order(a):
        t=e
        for n in range(1,121):
            t=m(t,a)
            if t==e:return n
        raise AssertionError('order')
    orders=list(map(order,I)); rng=Random(20261211); counts=Counter(); clock=Counter()
    ring=((0,1,2),(0,2,1),(2,0,1),(2,1,0),(1,2,0),(1,0,2))
    edges=[(s,a) for s in range(8) for a in range(3) if not s&(1<<a)]
    def path(E,s,w):
        p=e
        for a in w:
            p=m(p,E[s,a]); s|=1<<a
        return p
    def randq(bits):return tuple(tuple(rng.getrandbits(bits)*rng.choice((-1,1)) for _ in range(2)) for _ in range(4))
    def check(E,F,mode):
        P=[path(E,0,w) for w in ring]; H=[]; acc=e
        for i in range(6):
            w=ring[i]; v=ring[(i+1)%6]; h=m(P[(i+1)%6],inv[P[i]])
            j=next(k for k in range(3) if w[k]!=v[k]); pre=w[:j]; s=sum(1<<a for a in pre)
            assert w[j:j+2]==v[j:j+2][::-1]
            u=path(E,s,w[j:j+2]); t=path(E,s,v[j:j+2]); p=path(E,0,pre)
            assert h==m(m(p,m(t,inv[u])),inv[p]); counts['transported_faces']+=1
            H.append(h); acc=m(h,acc)
            assert pull(P[i],F[7])==J(h,pull(P[(i+1)%6],F[7]))
        assert acc==e; counts['signed_cube_closure']+=1
        if mode=='central':
            assert all(h in (e,z) for h in H); n=H.count(z); assert n%2==0
            counts['central_minus_'+str(n)]+=1
        if mode=='clock':clock[tuple(sorted(orders[h] for h in H))]+=1
        def A(a,F):return {s:pull(E[s,a],F[s|(1<<a)]) for s in F if not s&(1<<a) and (s|(1<<a)) in F}
        def D(a,F):return {s:sub(v,F[s]) for s,v in A(a,F).items()}
        def minus(U,V):return {s:sub(v,V[s]) for s,v in U.items() if s in V}
        def C(a,b,F):return minus(D(a,D(b,F)),D(b,D(a,F)))
        cyc=[]
        for a,b,c in ((0,1,2),(1,2,0),(2,0,1)):
            L=minus(D(a,C(b,c,F)),C(b,c,D(a,F)))[0]; cyc.append(L)
            # Independent pure path expansion of the nested commutator.
            W=lambda w:pull(path(E,0,w),F[7])
            assert L==plus(sub(W((a,b,c)),W((a,c,b))),sub(W((c,b,a)),W((b,c,a))))
            # Curvature coefficient transport and discrete product rule.
            def K(s,q):
                h=m(path(E,s,(c,b)),inv[path(E,s,(b,c))]);return sub(J(h,q),q)
            edge=E[0,a]; s=1<<a
            X=W((a,c,b)); Y=W((c,b,a))
            transported=pull(edge,K(s,J(edge,X)))
            assert L==plus(sub(transported,K(0,X)),K(0,sub(X,Y)))
            counts['nested_and_product_checks']+=1
        assert plus(plus(cyc[0],cyc[1]),cyc[2])==ZERO
        counts['additive_jacobi']+=1
        if any(q!=ZERO for q in cyc):counts['nonzero_nested']+=1
        if mode=='central':assert all(q==ZERO for q in cyc)
        if mode=='clock':counts['clock_nonzero_nested']+=int(any(q!=ZERO for q in cyc))
    d=110;b=99;b1=m(m(inv[d],b),d); rights=[b,b1,m(m(inv[d],b1),d),d]
    for abc in product(rights,repeat=3):check({(s,a):abc[a] for s,a in edges},{s:randq(64) for s in range(8)},'clock')
    for bits in (32,128,512,2048):
        for _ in range(100):
            F={s:randq(bits) for s in range(8)}
            check({k:rng.randrange(120) for k in edges},F,'general')
            g=[rng.randrange(120) for _ in range(8)]
            E={(s,a):m(m(inv[g[s]],g[s|(1<<a)]),rng.choice((e,z))) for s,a in edges}
            check(E,F,'central')
    patterns=Counter()
    for mask in range(1<<len(edges)):
        E={k:z if mask>>i&1 else e for i,k in enumerate(edges)}
        P=[path(E,0,w) for w in ring]
        pattern=tuple(P[(i+1)%6]!=P[i] for i in range(6))
        assert sum(pattern)%2==0; patterns[pattern]+=1
    assert len(patterns)==32 and set(patterns.values())=={128}
    print('central sign assignments:',sum(patterns.values()),'patterns:',len(patterns),'assignments per pattern:',128)
    print('four clock ordered triples:',4**3)
    print('clock face signed-order multisets:',dict(sorted(clock.items())))
    print('checks:',dict(sorted(counts.items())))
    print('PASS; CPU wall seconds:',round(perf_counter()-start,4))
if __name__=='__main__':main()

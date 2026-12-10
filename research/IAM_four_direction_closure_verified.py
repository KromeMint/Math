"""Four-direction closure on the established IAM relative quaternion reference.
Standard library, prior invariant module unchanged. Logical paths, not hardware.
"""
from IAM_native_invariant_frame_strings import vertices,B,ZERO,raw,div,conj,mat,apply,plus,scale
from itertools import permutations,combinations,product
from collections import Counter
from random import Random
from time import perf_counter

W=list(permutations(range(4))); N=range(4)
def swap(w,k): return w[:k]+(w[k+1],w[k])+w[k+2:]
def walk(w,ks):
    out=[w]
    for k in ks: out.append(swap(out[-1],k))
    assert out[-1]==w
    return out[:-1]
def cycles(ks):
    return sorted({tuple(sorted(walk(w,ks))) for w in W})
# Enumerate each elementary cycle by a representative starting word.
faces=[]
for ks in ((0,2)*2,(0,1)*3,(1,2)*3):
    seen=set()
    for w in W:
        c=walk(w,ks); key=frozenset(c)
        if key not in seen: seen.add(key); faces.append(c)
assert Counter(map(len,faces))=={4:6,6:8}
GE=sorted({tuple(sorted((w,swap(w,k)))) for w in W for k in range(3)})
assert len(GE)==36

def rank2(rows):
    piv={}
    for v in rows:
        while v:
            k=v.bit_length()-1
            if k in piv: v^=piv[k]
            else: piv[k]=v; break
    return len(piv)

def bracket(a,b):
    c=Counter()
    for x,u in a.items():
        for y,v in b.items(): c[x+y]+=u*v; c[y+x]-=u*v
    return {k:v for k,v in c.items() if v}
def trees(w):
    if len(w)==1: return [{w:1}]
    return [bracket(a,b) for k in range(1,len(w)) for a in trees(w[:k]) for b in trees(w[k:])]
def left(w):
    a={(w[0],):1}
    for k in w[1:]: a=bracket(a,{(k,):1})
    return a

def main():
    start=perf_counter(); C=Counter(); rng=Random(20261210)
    edges=[(s,k) for s in range(16) for k in N if not s&(1<<k)]; ei={e:i for i,e in enumerate(edges)}
    def mask(s,w):
        v=0
        for k in w: v^=1<<ei[s,k]; s|=1<<k
        return v
    pm={w:mask(0,w) for w in W}
    # GF(2) cycle relations on the permutation graph.
    gi={e:i for i,e in enumerate(GE)}
    fr=[sum(1<<gi[tuple(sorted((a,b)))] for a,b in zip(c,c[1:]+c[:1])) for c in faces]
    assert rank2(fr)==13
    assert all(sum((r>>i)&1 for r in fr)==2 for i in range(36))
    # Distinct logical face signs and cube constraints.
    fs=[(s,a,b) for s in range(16) for a,b in combinations(N,2) if not s&((1<<a)|(1<<b))]
    fi={f:i for i,f in enumerate(fs)}
    fm=[mask(s,(a,b))^mask(s,(b,a)) for s,a,b in fs]
    cr=[]
    for abc in combinations(N,3):
        for s in (0,1<<next(k for k in N if k not in abc)):
            v=0
            for a,b in combinations(abc,2):
                k=next(k for k in abc if k not in (a,b))
                v^=(1<<fi[s,a,b])|(1<<fi[s|1<<k,a,b])
            assert not any(sum((v>>i)&1 for i,m in enumerate(fm) if (m>>j)&1)%2 for j in range(32)); cr.append(v)
    assert len(edges)==32 and len(fs)==24 and rank2(fm)==17 and rank2(cr)==7
    assert rank2([pm[w]^pm[W[0]] for w in W])==17
    assert rank2([pm[a]^pm[b] for a,b in GE])==17
    print('path_graph',len(W),len(GE),'faces',dict(sorted(Counter(map(len,faces)).items())),'cycle_rank',rank2(fr))
    print('binary_faces',len(fs),'independent',rank2(fm),'cube_constraints_rank',rank2(cr),'relative_path_sign_rank',17)
    basis=[left((0,)+w) for w in permutations((1,2,3))]; keys=[(0,)+w for w in permutations((1,2,3))]
    assert [[b.get(k,0) for k in keys] for b in basis]==[[int(i==j) for j in range(6)] for i in range(6)]
    expr=[a for w in W for a in trees(w)]; coeff=[]
    for a in expr:
        c=[a.get(k,0) for k in keys]; coeff.append(c)
        assert all(a.get(w,0)==sum(t*b.get(w,0) for t,b in zip(c,basis)) for w in W)
    print('bracket_expressions',len(expr),'basis_size',len(basis),'max_basis_terms',max(sum(t!=0 for t in c) for c in coeff))
    G=vertices(); ix={q:i for i,q in enumerate(G)}; e=ix[B[0]]; z=ix[scale(B[0],-1)]
    T=[[ix[div(raw(a,b),2)] for b in G] for a in G]; inv=[ix[conj(a)] for a in G]; M=[mat(a) for a in G]
    def m(a,b): return T[a][b]
    def path(E,s,w):
        p=e
        for k in w: p=m(p,E[s,k]); s|=1<<k
        return p
    def pull(p,q): return apply(M[inv[p]],q)
    def signed(E):
        P={w:path(E,0,w) for w in W}
        H={(a,b):m(P[a],inv[P[b]]) for a,b in GE}
        for a,b in GE:
            k=next(i for i in range(4) if a[i]!=b[i]); assert b==swap(a,k)
            s=sum(1<<i for i in a[:k]); g=path(E,0,a[:k]); f=m(path(E,s,a[k:k+2]),inv[path(E,s,b[k:k+2])])
            assert H[a,b]==m(m(g,f),inv[g]); C['based_swaps']+=1
        for c in faces:
            p=e
            for a,b in zip(c,c[1:]+c[:1]): p=m(p,m(P[a],inv[P[b]]))
            assert p==e; C['cycle_closure']+=1
        return P
    def lin(a,V):
        q=ZERO
        for w,k in a.items(): q=plus(q,scale(V[w],k))
        return q
    d=110;b=99;b1=m(m(inv[d],b),d); rights=[b,b1,m(m(inv[d],b1),d),d]
    pure=[i for i,g in enumerate(G) if g[0]==(0,0)]
    for xyz in product(rights,repeat=4):
        signed({(s,k):xyz[k] for s,k in edges}); C['constant_clock_cases']+=1
    for bits in (32,128,512,2048):
        for pool in (rights,pure,list(range(120))):
            for _ in range(20):
                E={k:rng.choice(pool) for k in edges}; P=signed(E)
                q=tuple(tuple(rng.getrandbits(bits)*rng.choice((-1,1)) for _ in range(2)) for _ in N)
                V={w:pull(p,q) for w,p in P.items()}; L=[lin(a,V) for a in basis]
                for a,c in zip(expr,coeff):
                    v=ZERO
                    for t,b in zip(c,L): v=plus(v,scale(b,t))
                    assert v==lin(a,V); C['bracket_reconstructions']+=1
                    C['nonzero_brackets']+=v!=ZERO
                # Direct nested covariant differences on independently varying site values.
                Q={s:tuple(tuple(rng.getrandbits(bits)*rng.choice((-1,1)) for _ in range(2)) for _ in N) for s in range(15)}; Q[15]=q
                def D(f,k,s): return plus(pull(E[s,k],f(s|1<<k)),scale(f(s),-1))
                def nest(w,s):
                    if not w: return Q[s]
                    return D(lambda t:nest(w[1:],t),w[0],s)
                a=basis[rng.randrange(6)]; direct=lin(a,{w:nest(w,0) for w in a})
                assert direct==lin(a,V); C['direct_difference_checks']+=1
                C['variable_cases']+=1
    print('exact_group_products',120**2)
    print('checks',dict(sorted(C.items())))
    print('PASS CPU seconds',round(perf_counter()-start,4))
if __name__=='__main__': main()

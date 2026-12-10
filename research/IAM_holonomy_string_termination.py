"""Exact reference: holonomy-twisted terminating strings. No hardware claims."""
from itertools import product, permutations, combinations
from collections import Counter
from random import Random
from math import comb
Z=(0,0); O=(1,0); ZERO=(Z,)*4; E=(O,Z,Z,Z)
def add(a,b): return a[0]+b[0],a[1]+b[1]
def neg(a): return -a[0],-a[1]
def mul(a,b): return a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]
def plus(a,b): return tuple(add(x,y) for x,y in zip(a,b))
def scale(a,n): return tuple((x*n,y*n) for x,y in a)
def minus(a,b): return plus(a,scale(b,-1))
def conj(a): return (a[0],)+tuple(neg(x) for x in a[1:])
def sigma(a): return tuple((x+y,-y) for x,y in a)
def raw(a,b):
    t=((1,2,3,4),(2,-1,4,-3),(3,-4,-1,2),(4,3,-2,-1)); out=[Z]*4
    for i,j in product(range(4),repeat=2):
        k=t[i][j]; v=mul(a[i],b[j]); out[abs(k)-1]=add(out[abs(k)-1],v if k>0 else neg(v))
    return tuple(out)
def div(a,n):
    assert all(x%n==0 for p in a for x in p)
    return tuple((x//n,y//n) for x,y in a)
def vertices():
    G={tuple((s,0) if j==i else Z for j in range(4)) for i,s in product(range(4),(-2,2))}
    G.update(tuple((x,0) for x in s) for s in product((-1,1),repeat=4))
    for p in permutations(range(4)):
        if sum(p[i]>p[j] for i in range(4) for j in range(i+1,4))%2: continue
        for s in product((-1,1),repeat=3):
            v=[Z]+[a if t==1 else neg(a) for a,t in zip((O,(0,1),(-1,1)),s)]
            G.add(tuple(v[i] for i in p))
    assert len(G)==120; return sorted(G)
def j(h,q): return div(raw(raw(conj(h),q),h),4)
def mat(h):
    return tuple(raw(raw(conj(h),tuple(O if a==b else Z for a in range(4))),h) for b in range(4))
def apply(M,q):
    out=ZERO
    for a,col in zip(q,M): out=plus(out,tuple(mul(a,v) for v in col))
    return div(out,4)
def jsum(M,q,m):
    out=ZERO
    for _ in range(m): out=plus(out,q); q=apply(M,q)
    return out
def ev(cs,k):
    out=ZERO; b=1
    for i,c in enumerate(cs): out=plus(out,scale(c,b)); b=b*(k-i)//(i+1)
    return out
def diff(xs,stride=1): return [minus(b,a) for a,b in zip(xs,xs[stride:])]
def filt(xs,p):
    out=[]
    for i in range(len(xs)-len(p)+1):
        s=ZERO
        for k,a in enumerate(p): s=plus(s,scale(xs[i+k],a))
        out.append(s)
    return out
def repeat(xs,p,n):
    for _ in range(n): xs=filt(xs,p)
    return xs
def main():
    G=vertices(); I=range(120); ix={g:i for i,g in enumerate(G)}
    T=[[ix[div(raw(a,b),2)] for b in G] for a in G]; e=ix[scale(E,2)]; ne=ix[scale(E,-2)]
    def gen(a,b):
        s={e}; todo=[e]
        while todo:
            x=todo.pop()
            for y in (a,b):
                k=T[x][y]
                if k not in s: s.add(k); todo.append(k)
        return frozenset(s)
    pure=[i for i in I if G[i][0]==Z]
    blocks=sorted({gen(a,b) for a,b in combinations(pure,2) if T[a][b]==T[ne][T[b][a]]},key=lambda q:sorted(q))
    assert len(blocks)==5 and all(len(q)==8 for q in blocks)
    H=[{i for i,h in enumerate(G) if {ix[j(h,G[x])] for x in q}==q} for q in blocks]
    assert all(len(h)==24 for h in H)
    rng=Random(20261210); checks=Counter(); census=Counter()
    def randq(bits): return tuple(tuple(rng.getrandbits(bits)*rng.choice((-1,1)) for _ in range(2)) for _ in range(4))
    def nz_project(M,m,bits,fixed):
        if m==1 and not fixed: return ZERO
        while True:
            q=scale(randq(bits),4); p=jsum(M,q,m); v=p if fixed else minus(scale(q,m),p)
            if v!=ZERO: return v
    for hset,Q in zip(H,blocks):
        for hidx in sorted(hset):
            h=G[hidx]; M=mat(h); x=tuple(tuple((4,0) if a==b else Z for a in range(4)) for b in range(4)); m=0
            y=x
            while True:
                m+=1; y=tuple(apply(M,c) for c in y)
                if y==x: break
                assert m<6
            assert m in (1,2,3) and (hidx in Q)==(m in (1,2)); census[m]+=1
            for bits in (32,128,512,2048):
                for d0,d1 in ((0,0),(3,1),(1,3),(6,6)):
                    n=max(d0,d1); N=m*(n+2)+1
                    a=[nz_project(M,m,bits,True) for _ in range(d0+1)]
                    b=[nz_project(M,m,bits,False) for _ in range(d1+1)]
                    cs=[plus(a[k] if k<=d0 else ZERO,b[k] if k<=d1 else ZERO) for k in range(n+1)]
                    seq=[]; p=scale(E,2)
                    for k in range(N):
                        q=ev(cs,k); v=j(p,q); seq.append(v)
                        assert sigma(v)==j(sigma(p),sigma(q)); checks['golden_covariance']+=1
                        p=div(raw(p,h),2)
                    for r in range(m):
                        lane=seq[r::m]; z=lane
                        for _ in range(n+1): z=diff(z)
                        assert z and all(t==ZERO for t in z); checks['stride_termination']+=1
                    ordinary=repeat(seq,(-1,1),n+1)
                    assert bool(any(t!=ZERO for t in ordinary))==(m!=1); checks['ordinary_criterion']+=1
                    p0=(-1,1); p1=(1,1) if m==2 else (1,1,1)
                    out=repeat(seq,p0,d0+1)
                    if m!=1: out=repeat(out,p1,d1+1)
                    assert out and all(t==ZERO for t in out); checks['minimal_annihilator']+=1
                    out=repeat(seq,p0,d0)
                    if m!=1: out=repeat(out,p1,d1+1)
                    assert any(t!=ZERO for t in out); checks['fixed_factor_necessary']+=1
                    if m!=1:
                        out=repeat(repeat(seq,p0,d0+1),p1,d1)
                        assert any(t!=ZERO for t in out); checks['rotating_factor_necessary']+=1
                    # Inverse common transport is J_(h^-1) followed by reverse string step.
                    back=mat(conj(h)); assert all(apply(back,apply(M,c))==c for c in cs); checks['frame_reverse_coefficients']+=len(cs)
    print('H24 memberships by relative order:',dict(sorted(census.items())))
    print('checks:',dict(checks)); print('PASS')
if __name__=='__main__': main()

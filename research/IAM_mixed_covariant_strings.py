"""Exact mixed-direction strings, using the prior native invariant module."""
from IAM_native_invariant_frame_strings import (vertices,B,ZERO,raw,div,conj,mat,apply,sub,plus,scale)
from itertools import product
from collections import Counter
from random import Random
from math import comb
from time import perf_counter

def main():
    start=perf_counter(); G=vertices(); ix={q:i for i,q in enumerate(G)}
    e=ix[B[0]]; z=ix[scale(B[0],-1)]; I=range(len(G))
    T=[[ix[div(raw(a,b),2)] for b in G] for a in G]
    inv=[ix[conj(a)] for a in G]; M=[mat(a) for a in G]
    def m(a,b): return T[a][b]
    def J(a,q): return apply(M[a],q)
    def pull(a,q): return J(inv[a],q)
    basis=[tuple((int(i==j),0) for i in range(4)) for j in range(4)]
    counts=Counter(); census=Counter(); purec=Counter(); clockc=Counter()
    pure={i for i,g in enumerate(G) if g[0]==(0,0)}
    d=110; b=99; b1=m(m(inv[d],b),d); rights=[b,b1,m(m(inv[d],b1),d),d]
    def order(h):
        x=e
        for n in range(1,121):
            x=m(x,h)
            if x==e: return n
        raise AssertionError('order')
    orders=[order(h) for h in I]
    def check(a,b,c,d,q):
        # edges x(v), y(v+x), y(v), x(v+y)
        p=m(a,b); r=m(c,d); h=m(r,inv[p])
        u=pull(a,pull(b,q)); v=pull(c,pull(d,q))
        assert u==pull(p,q) and v==pull(r,q)
        assert sub(u,v)==sub(J(h,v),v)
        assert (h in (e,z))==all(J(h,w)==w for w in basis)
        return h
    for a,b in product(I,repeat=2):
        h=m(m(b,a),inv[m(a,b)])
        census[orders[h]]+=1
        if a in pure and b in pure: purec[orders[h]]+=1
        for q in basis:
            assert check(a,b,b,a,q)==h; counts['basis_plaquettes']+=1
    for a,b in product(rights,repeat=2): clockc[orders[m(m(b,a),inv[m(a,b)])]]+=1
    rng=Random(20261210)
    def randq(bits): return tuple(tuple(rng.getrandbits(bits)*rng.choice((-1,1)) for _ in range(2)) for _ in range(4))
    for bits in (32,128,512,2048):
        for _ in range(100):
            a,b,c,d=[rng.randrange(120) for _ in range(4)]
            check(a,b,c,d,randq(bits)); counts['variable_plaquettes']+=1
        for n in (0,2,5,8):
            for _ in range(2):
                N=n+3; sites=list(product(range(N),repeat=2))
                frames={s:rng.randrange(120) for s in sites}
                cs={(a,b):randq(bits) for a in range(n+1) for b in range(n+1-a)}
                def ev(x,y,r,s):
                    q=ZERO
                    for (a,b),v in cs.items():
                        if r<=a<=x+r and s<=b<=y+s: q=plus(q,scale(v,comb(x,a-r)*comb(y,b-s)))
                    return q
                # Random central signs on edges test relative flatness without signed flatness.
                edges={}
                for x,y in sites:
                    for k,(dx,dy) in enumerate(((1,0),(0,1))):
                        t=(x+dx,y+dy)
                        if t in frames: edges[x,y,k]=m(m(inv[frames[x,y]],frames[t]),rng.choice((e,z)))
                def diff(f,k):
                    dx,dy=((1,0),(0,1))[k]
                    return {(x,y):sub(pull(edges[x,y,k],f[x+dx,y+dy]),v) for (x,y),v in f.items() if (x+dx,y+dy) in f}
                for x,y in product(range(N-1),repeat=2):
                    p=m(edges[x,y,0],edges[x+1,y,1]); r=m(edges[x,y,1],edges[x,y+1,0])
                    h=m(r,inv[p]); assert h in (e,z); counts['flat_signed_minus' if h==z else 'flat_signed_plus']+=1
                f={s:J(frames[s],ev(*s,0,0)) for s in sites}; children={(0,0):f}
                for degree in range(1,n+2):
                    for r in range(degree+1):
                        s=degree-r
                        v=diff(children[r-1,s],0) if r else diff(children[r,s-1],1)
                        if r and s: assert v==diff(children[r,s-1],1); counts['mixed_order_checks']+=len(v)
                        assert all(q==J(frames[x,y],ev(x,y,r,s)) for (x,y),q in v.items()); counts['child_checks']+=len(v)
                        if degree==n+1: assert v and all(q==ZERO for q in v.values()); counts['zero_children']+=len(v)
                        children[r,s]=v
                counts['flat_trajectories']+=1
    print('group products:',120**2)
    print('all constant edge pair signed defect orders:',dict(sorted(census.items())))
    print('pure pair signed defect orders:',dict(sorted(purec.items())))
    print('four clock right factor pair signed defect orders:',dict(sorted(clockc.items())))
    print('checks:',dict(sorted(counts.items())))
    print('PASS; CPU wall seconds:',round(perf_counter()-start,4))
if __name__=='__main__': main()

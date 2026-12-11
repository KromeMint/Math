"""Exact golden-unit and dyadic normalization of canonical child strings.
Reference only; no new carrier primitives or physical storage claims.
"""
from IAM_canonical_clock_strings import phases, step, jump
from IAM_canonical_tick_bridge import mulmat
from random import Random
from collections import Counter
from math import gcd
from functools import reduce
from time import perf_counter

def power(v,k):
    # Native phi step (a,b)->(b,a+b), inverse (b-a,a); binary powering.
    a,b,c,d=(0,1,1,1) if k>=0 else (-1,1,1,0)
    k=abs(k)
    while k:
        if k&1:v=tuple(y for x,z in zip(v[::2],v[1::2]) for y in (a*x+b*z,c*x+d*z))
        a,b,c,d=a*a+b*c,a*b+b*d,c*a+d*c,c*b+d*d
        k//=2
    return v

def height(v):return max(map(abs,v),default=0)
def valuation(v):
    g=reduce(gcd,v,0)
    return (g&-g).bit_length()-1 if g else 0

def normalize(v):
    if not any(v):return v,0,0
    s=valuation(v);v=tuple(x>>s for x in v)
    def opt(p):
        def f(n):return height(power(v,p+2*n))
        def rising(n):return f(n+1)>=f(n)
        if rising(0):
            hi=0;lo=-1
            while rising(lo):lo*=2
        else:
            lo=0;hi=1
            while not rising(hi):hi*=2
        while hi-lo>1:
            mid=(hi+lo)//2
            if rising(mid):hi=mid
            else:lo=mid
        return p+2*hi
    k=min((opt(0),opt(1)),key=lambda k:(height(power(v,k)),abs(k),k))
    return power(v,k),-k,s

def recover(a):
    v,e,s=a;return tuple(x<<s for x in power(v,e))

def combine(a,b,sign=1):
    v,e,s=a;w,f,t=b
    if not any(v):return b if sign==1 else (tuple(-x for x in w),f,t)
    if not any(w):return a
    base=min(s,t);other=power(w,f-e)
    u=tuple((x<<(s-base))+sign*(y<<(t-base)) for x,y in zip(v,other))
    n,k,j=normalize(u)
    return (n,e+k,base+j) if any(n) else (n,0,0)

def transport(a,m):
    v,e,s=a;n,k,j=normalize(mulmat(m,v))
    return (n,e+k,s+j) if any(n) else (n,0,0)

def bits(v):return max((max(x.bit_length(),(~x).bit_length())+1 for x in v),default=1)

def main():
    t=perf_counter();r=Random(20261216);M=phases();C=Counter();stats={}
    # Brute force negative control and global optimality on small cases.
    for _ in range(160):
        v=tuple(r.randint(-127,127) for _ in range(8));n,e,s=normalize(v)
        assert recover((n,e,s))==v
        u=tuple(x>>s for x in v)
        assert height(n)==min(height(power(u,k)) for k in range(-40,41));C['brute_optima']+=1
    for W in (8,32,128,512,2048):
        for _ in range(16):
            v=tuple(r.randint(-(1<<(W-1)),(1<<(W-1))-1) for _ in range(8))
            for shift in (-180,-30,0,30,180):
                u=tuple(x<<7 for x in power(v,shift));n,e,s=normalize(u)
                assert recover((n,e,s))==u and s==valuation(u)
                for p in (-1,1):
                    # Both parity minima certified by the convex search and sampled brute window.
                    assert height(n)<=height(power(tuple(x>>s for x in u),-shift+p))
                assert height(n)<=height(tuple(x>>s for x in u));C['wide_roundtrip']+=1
    for kind in ('balanced','common_unit','mixed_units','dyadic'):
        before=after=0;peak0=peak1=0;maxe=maxs=0
        for _ in range(3):
            c=[]
            for j in range(6):
                v=tuple(r.randint(-(1<<31),(1<<31)-1) for i in range(8))
                if kind=='common_unit':v=power(v,90)
                if kind=='mixed_units':v=power(v,(-1)**j*(30+15*j))
                if kind=='dyadic':v=tuple(x<<(24+4*j) for x in v)
                c.append(v)
            a=[normalize(v) for v in c];orig=a[:];ref=c[:]
            g=reduce(gcd,(x for v in c for x in v),0)
            for k in range(61):
                assert [recover(v) for v in a]==ref==jump(c,k,M);C['forward_children']+=len(c)
                assert reduce(gcd,(x for v in ref for x in v),0)==g;C['global_content']+=1
                b0=max(map(bits,ref));b1=max(bits(v) for v,e,s in a)
                before+=sum(8*bits(v) for v in ref);after+=sum(8*bits(v) for v,e,s in a)
                peak0=max(peak0,b0);peak1=max(peak1,b1)
                maxe=max(maxe,max(abs(e) for v,e,s in a));maxs=max(maxs,max(s for v,e,s in a))
                if k<60:
                    a=[transport(combine(x,y),M[1]) for x,y in zip(a,a[1:])]+[transport(a[-1],M[1])]
                    ref=step(ref,M)
            for k in range(60):
                a=[transport(v,M[29]) for v in a]
                for j in range(4,-1,-1):a[j]=combine(a[j],a[j+1],-1)
                assert [recover(v) for v in a]==jump(c,59-k,M);C['reverse_children']+=len(c)
            assert [recover(v) for v in a]==[recover(v) for v in orig]
        # Compare eight equal-width lanes per child, excluding scale metadata and logic.
        stats[kind]=(peak0,peak1,before,after,maxe,maxs)
    # Universal obstruction: a scalar integer n cannot get height below n via a golden unit.
    for n in (1,127,2**32-1,2**2048-1):
        v=(n,0,0,0,0,0,0,0);q,e,s=normalize(v);assert height(q)==n and s==0;C['no_compression_controls']+=1
    print('checks',dict(C));print('kind: raw peak lane bits, normalized peak, raw lane bit-sum, normalized lane bit-sum, max abs phi exponent, max dyadic exponent')
    for k,v in stats.items():print(k,v)
    print('PASS wall seconds',round(perf_counter()-t,3))
if __name__=='__main__':main()

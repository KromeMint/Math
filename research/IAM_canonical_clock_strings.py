"""Canonical-clock Newton strings: exact signed jumps and coefficient bounds."""
from IAM_canonical_tick_bridge import tick, inv, flat, unflat, mulmat
from IAM_native_closed_icosian_strings import enc, dec
from math import comb
from random import Random
from time import perf_counter
from statistics import median
from collections import Counter


def binom(k,r):
    return comb(k,r) if k>=0 else (-1)**r*comb(r-k-1,r)

def add(a,b): return tuple(x+y for x,y in zip(a,b))
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def phases():
    cols=[enc(unflat(tuple(int(i==j) for i in range(8)))) for j in range(8)]
    out=[]
    for k in range(30):
        out.append(tuple(zip(*(flat(dec(q)) for q in cols))))
        cols=[tick(q) for q in cols]
    return out

def jump(c,k,M):
    return [mulmat(M[k%30],tuple(sum(binom(k,r)*c[j+r][i] for r in range(len(c)-j)) for i in range(8))) for j in range(len(c))]

def step(c,M):
    return [mulmat(M[1],add(a,b)) for a,b in zip(c,c[1:])]+[mulmat(M[1],c[-1])]

def signed_extrema(row,weights,W):
    lo=-(1<<(W-1)); hi=-lo-1
    coeff=[a*b for a in weights for b in row]
    lower=[lo if a>=0 else hi for a in coeff]
    upper=[hi if a>=0 else lo for a in coeff]
    return sum(a*b for a,b in zip(coeff,lower)),sum(a*b for a,b in zip(coeff,upper)),lower,upper

def main():
    M=phases(); rng=Random(20261214); C=Counter(); start=perf_counter()
    for W in (8,16,32,128,512,2048):
        for d in (0,1,5,12,24):
            for _ in range(3):
                c=[tuple(rng.randrange(-(1<<(W-1)),1<<(W-1)) for i in range(8)) for j in range(d+1)]
                s=c[:]
                for k in range(61):
                    assert s==jump(c,k,M); C['all_child_phase_states']+=len(c)
                    s=step(s,M)
                for k in (-91,-30,-15,-5,-1,0,1,5,15,30,91,1080):
                    a=jump(c,k,M); assert jump(a,-k,M)==c; C['inverse_jumps']+=1
                    l=rng.randint(-100,100); assert jump(a,l,M)==jump(c,k+l,M); C['composition_jumps']+=1
                    for j,v in enumerate(a):
                        weights=[binom(k,r) for r in range(d-j+1)]
                        for i,row in enumerate(M[k%30]):
                            lo,hi,_,_=signed_extrema(row,weights,W)
                            assert lo<=v[i]<=hi; C['lane_bounds']+=1
    for W in (8,32,512,2048):
        c=[tuple(rng.getrandbits(W)*rng.choice((-1,1)) for i in range(8)) for j in range(6)]
        q=[enc(unflat(v)) for v in c]
        for k in range(31):
            assert [flat(dec(v)) for v in q]==jump(c,k,M); C['direct_quaternion_children']+=len(q)
            q=[tick(tuple(add(x,y) for x,y in zip(a,b))) for a,b in zip(q,q[1:])]+[tick(q[-1])]
    for d in (0,1,5,12,24):
        for k in (-30,-15,-5,-1,0,1,5,15,30,1080):
            weights=[binom(k,r) for r in range(d+1)]
            for i,row in enumerate(M[k%30]):
                lo,hi,x,y=signed_extrema(row,weights,8)
                split=lambda v:[tuple(v[j:j+8]) for j in range(0,len(v),8)]
                assert jump(split(x),k,M)[0][i]==lo and jump(split(y),k,M)[0][i]==hi
                C['sharp_endpoint_pairs']+=1
    print('checks:',dict(C))
    for d in (0,1,5,12,24):
        k=1080; bounds=[signed_extrema(row,[binom(k,r) for r in range(d+1)],32)[:2] for row in M[k%30]]
        lo=min(a for a,b in bounds);hi=max(b for a,b in bounds)
        width=max((~lo).bit_length(),hi.bit_length())+1
        print('32-bit initial lanes, degree',d,'tick 1080 value signed bits:',width)
    print('PASS; verification wall seconds:',round(perf_counter()-start,4))
    for d in (2,8,24):
        c=[tuple(rng.getrandbits(128)*rng.choice((-1,1)) for i in range(8)) for j in range(d+1)]
        times=[[],[]]
        for _ in range(3):
            t=perf_counter(); a=c[:]
            for k in range(1080): a=step(a,M)
            times[0].append(perf_counter()-t)
            t=perf_counter(); b=c[:]
            for k in range(36): b=jump(b,30,M)
            times[1].append(perf_counter()-t)
            assert a==b==jump(c,1080,M)
        x,y=map(median,times)
        print('endpoint-only degree',d,'1080 single ticks ms',round(x*1000,3),'36 full-clock jumps ms',round(y*1000,3),'ratio',round(x/y,3))
if __name__=='__main__': main()

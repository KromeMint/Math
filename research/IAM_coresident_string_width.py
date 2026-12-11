"""216-plate route + canonical Newton strings: logical reference, not RTL.
Requires NumPy and the existing canonical/closed-domain reference modules.
"""
from collections import Counter
from functools import cmp_to_key
from math import comb
from random import Random
from time import perf_counter
import numpy as np
from IAM_canonical_tick_bridge import cmp,tick,flat,unflat
from IAM_native_closed_icosian_strings import enc,dec,qm
from IAM_native_invariant_frame_strings import vertices
from IAM_canonical_clock_strings import phases,jump,signed_extrema

# KromeMint/icosian-216-coresident seams4_h6.json, blob a89433bdaadffcf6170affbb896b30dd17047127.
S=[{0,13,32,55,57,58,61,62,64,87,106,119},{1,11,39,40,45,59,60,74,79,80,108,118},{2,3,10,12,46,48,71,73,107,109,116,117},{4,5,28,31,33,34,85,86,88,91,114,115}]
def route(C,mode):
    out=[]
    for p in range(216):
        a,b,c=p%6,p//6%6,p//36
        for s in range(120):
            q=p
            if s in S[0]: q=(a+1)%6+6*b+36*c
            elif s in S[1] and mode in ('B','AB'): q=a+6*((b+1)%6)+36*c
            elif s in S[2] and mode in ('A','AB'): q=a+6*((b+6*c+1)%36)
            elif s in S[3] and mode in ('B','AB'): q=a+6*b+36*((c+1)%6)
            out.append(120*q+C[s])
    return np.array(out,dtype=np.int64)
def cycles(p):
    seen=set(); out=[]
    for i in range(len(p)):
        if i in seen: continue
        o=[]; x=i
        while x not in seen:
            seen.add(x); o.append(x); x=int(p[x])
        assert x==i; out.append(o)
    return out
def width(M,k,d,W):
    lo,hi=zip(*(signed_extrema(row,[comb(k,r) for r in range(d+1)],W)[:2] for row in M[k%30]))
    return 1+max((~min(lo)).bit_length(),max(hi).bit_length())
def main():
    start=perf_counter(); G=sorted(vertices(),key=cmp_to_key(cmp)); ix={q:i for i,q in enumerate(G)}
    C=[ix[tick(q)] for q in G]; M=phases(); mats=np.array(M,dtype=np.int64); ids=np.arange(25920); rng=Random(20261215); checks=Counter()
    expect={'A':{30:432,180:72},'B':{30:864},'AB':{30:540,90:36,180:36}}
    # Dense degree-two, signed 8-bit initial payloads. Exact int64 is safe by range proof.
    seed=np.random.default_rng(20261215).integers(-128,128,(25920,3,8),dtype=np.int64)
    assert max(width(M,k,2,8) for k in range(181))<63
    for mode in expect:
        p=route(C,mode); assert np.array_equal(np.sort(p),ids)
        assert np.array_equal(p%120,np.tile(C,216)); checks['route_projection']+=len(p)
        os=cycles(p); census=dict(sorted(Counter(map(len,os)).items())); assert census==expect[mode]
        powers={0:ids}; f=ids.copy()
        for k in range(1,181):
            f=p[f]
            if k in (15,30,45,90,180): powers[k]=f.copy()
        assert np.array_equal(powers[180],ids)
        for o in os:
            assert np.array_equal(powers[len(o)][o],np.array(o)); checks['orbit_return']+=len(o)
        f=seed.copy(); dest=ids.copy()
        for k in range(1,181):
            f[:,:-1,:]+=f[:,1:,:]; f=f@mats[1].T; nxt=np.empty_like(f); nxt[p]=f; f=nxt; dest=p[dest]
            if k in powers:
                want=seed.copy()
                for j in range(3):
                    want[:,j,:]=sum(comb(k,r)*seed[:,j+r,:] for r in range(3-j))
                want=want@mats[k%30].T
                assert np.array_equal(f[dest],want); checks['dense_child_vectors']+=len(p)*3
                lo=-(1<<(width(M,k,2,8)-1)); hi=-lo-1
                assert int(f.min())>=lo and int(f.max())<=hi; checks['dense_width_lanes']+=f.size
        # Reverse actual routed evolution, not a second use of the forward jump.
        for k in range(180):
            f=f[p]@mats[29].T
            for j in (1,0): f[:,j,:]-=f[:,j+1,:]
        assert np.array_equal(f,seed); checks['dense_recovered_lanes']+=f.size
        print('mode',mode,'cycles',census,'node shares',{k:k*v for k,v in census.items()})
    # Envelope for every existing unit left/right action, not an atlas scheduling claim.
    basis=[enc(unflat(tuple(int(i==j) for i in range(8)))) for j in range(8)]
    L=np.array([tuple(zip(*(flat(dec(qm(a,v))) for v in basis))) for a in G],dtype=np.int64)
    R=np.array([tuple(zip(*(flat(dec(qm(v,b))) for v in basis))) for b in G],dtype=np.int64)
    bound=0; hist=Counter(); winner=None
    for a in range(120):
        for b in range(120):
            t=L[a]@R[b]; n=int(np.abs(t).sum(axis=1).max()); hist[n]+=1
            if n>bound: bound=n; winner=(a,b,t.copy())
    a,b,t=winner; row=max(t,key=lambda v:sum(map(abs,v))); c=tuple(int(np.sign(x)) for x in row)
    q=enc(unflat(c)); assert max(map(abs,flat(dec(qm(qm(G[a],q),G[b])))))==bound
    for W in (8,32,128,512,2048):
        for _ in range(32):
            c=tuple(rng.randrange(-(1<<(W-1)),1<<(W-1)) for j in range(8)); a,b=rng.randrange(120),rng.randrange(120)
            t=L[a]@R[b]; v=tuple(sum(int(x)*y for x,y in zip(row,c)) for row in t)
            assert v==flat(dec(qm(qm(G[a],enc(unflat(c))),G[b])))
            assert max(map(abs,v))<=bound*(1<<(W-1)); checks['wide_unit_actions']+=1
    print('unit pair row-sum histogram',dict(sorted(hist.items())),'max',bound,'guard bits',(bound-1).bit_length())
    for d in (0,1,5,12,24):
        print('W32 degree',d,'return widths',{k:width(M,k,d,32) for k in (30,90,180,1080)},'max through180',max(width(M,k,d,32) for k in range(181)))
    print('checks',dict(checks)); print('PASS wall seconds',round(perf_counter()-start,3))
if __name__=='__main__': main()

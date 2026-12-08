"""Exact native selectors over the full quadratic quotient rings at p=3 and 5.
For p=5, choose pivots that are units in the ramified ring; one nonunit
component is not treated as invertible.
"""
from native_geometry import *
from itertools import product
from collections import Counter
from functools import lru_cache
from pathlib import Path
from time import perf_counter
import json
V=vertices();O=(1,0);REPS=sorted(set(min(q,qneg(q)) for q in V));assert len(REPS)==60
def exps(d):return [(a,b,c,d-a-b-c) for a in range(d+1) for b in range(d-a+1) for c in range(d-a-b+1)]
@lru_cache(None)
def pg(x,k):
    a=O
    for _ in range(k):a=mul(a,x)
    return a
def mon(q,ee):
    out=[]
    for e in ee:
        a=O
        for x,k in zip(q,e):a=mul(a,pg(x,k))
        out.append(a)
    return out
def solve(p,d,signed):
    # Field(p) performs ring operations regardless of whether p splits/ramifies.
    f=Field(p);ee=exps(d);rhs=lambda q: O if q==ONE else ((-1,0) if signed else O) if q==qneg(ONE) else Z
    rows={q:[f.el(*a) for a in mon(q,ee)] for q in V}
    a=[rows[q][:]+[f.el(*rhs(q))] for q in REPS];piv=[];r=0
    def unit(x):
        u,v=x;return (u*u+u*v-v*v)%p!=0
    for j in range(len(ee)):
        k=next((k for k in range(r,len(a)) if unit(a[k][j])),None)
        if k is None:continue
        a[r],a[k]=a[k],a[r]
        iv=f.inv(a[r][j]);a[r]=[f.mul(x,iv) for x in a[r]]
        for k in range(len(a)):
            if k==r:continue
            x=a[k][j]
            if x!=Z:a[k]=[f.sub(y,f.mul(x,z)) for y,z in zip(a[k],a[r])]
        piv.append(j);r+=1
        if r==len(a):break
    assert r==60,(p,d,signed,r)
    terms=[(j,a[i][-1]) for i,j in enumerate(piv) if a[i][-1]!=Z]
    def ev(q):
        s=Z
        for j,x in terms:s=f.add(s,f.mul(x,rows[q][j]))
        return s
    for q in V:assert ev(q)==f.el(*rhs(q))
    return f,terms,ee, {q:ev(q) for q in V}
start=perf_counter();rs=[]
for p,e in ((3,6),(5,8)):
    f,P,exP,ep=solve(p,e,False)
    _,S,exS,es=solve(p,7,True)
    for r,q in product(V,repeat=2):
        u=qmul(conj(r),q)
        delta=f.div(f.add(ep[u],es[u]),f.el(2))
        assert delta==f.el(int(q==r))
    rr=dict(p=p,even_degree=e,odd_degree=7,even_terms=[dict(exponent=exP[j],coefficient=x) for j,x in P],odd_terms=[dict(exponent=exS[j],coefficient=x) for j,x in S],address_checks=14400)
    rs.append(rr);print(p,'even degree',e,len(P),'odd degree',7,len(S),'address checks 14400')
# At characteristic 5 the residue-field even sextic image is exactly the
# sum-zero subspace: all 84 evaluation columns sum to zero, rank 59.
ff=Field(5,3);m=[mon(q,exps(6)) for q in REPS]
for col in zip(*m):assert sum(ff.el(*x)[0] for x in col)%5==0
# The native q's exhaust the norm-one quadric in F5, using doubled coordinates
# whose squared norm is 4. Verify the identification directly.
Q={tuple(ff.el(*a)[0] for a in q) for q in V}
sphere={x for x in product(range(5),repeat=4) if sum(a*a for a in x)%5==4}
assert Q==sphere and len(Q)==120
# Four Frobenius relations of degree 5: x_i^5 = x_i (||x||²/4)^2
# on the doubled norm-four quadric. Since degree5 rank is 52 (56 monomials)
# the four relations account for the deficit. Verify their independence
# by a modular coefficient rank check (the pure fifth powers cancel).
EE=exps(5);idx={x:i for i,x in enumerate(EE)};rels=[]
for i in range(4):
    a=[0]*len(EE);t=[0]*4;t[i]=5;a[idx[tuple(t)]]=1
    for j,k in product(range(4),repeat=2):
        t=[0]*4;t[i]+=1;t[j]+=2;t[k]+=2
        a[idx[tuple(t)]]=(a[idx[tuple(t)]]-pow(16,-1,5))%5
    for q in Q:assert sum(c*pg0 for c,pg0 in zip(a,[__import__('math').prod(pow(x,k,5) for x,k in zip(q,e))%5 for e in EE]))%5==0
    rels.append(a)
# independent exact modular row rank
rank=0;aa=[r[:] for r in rels]
for col in range(len(EE)):
    k=next((k for k in range(rank,4) if aa[k][col]),None)
    if k is None:continue
    aa[rank],aa[k]=aa[k],aa[rank];iv=pow(aa[rank][col],-1,5);aa[rank]=[x*iv%5 for x in aa[rank]]
    for k in range(rank+1,4):
        t=aa[k][col];aa[k]=[(x-t*y)%5 for x,y in zip(aa[k],aa[rank])]
    rank+=1
    if rank==4:break
assert rank==4
out=dict(selectors=rs,characteristic_5=dict(quadric_points=len(Q),even_sextic_sum_zero=True,frobenius_relations=rank),seconds=perf_counter()-start)
Path(__file__).with_name('small_characteristic_results.json').write_text(json.dumps(out,indent=2))
print(out['characteristic_5'],'seconds',out['seconds'])

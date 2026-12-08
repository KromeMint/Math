"""Native H30 higher-degree observation audit, exact selectors through degree 7.
Run in same directory as independently defined native_geometry.py.
"""
from native_geometry import *
from math import comb,prod
from functools import lru_cache
from pathlib import Path
from time import perf_counter
import json
V=vertices();C=clocks();O=(1,0);P=(0,1)
def exps(d):
    return [(a,b,c,d-a-b-c) for a in range(d+1) for b in range(d-a+1) for c in range(d-a-b+1)]
@lru_cache(None)
def pg(x,k):
    y=O
    while k:
        if k&1:y=mul(y,x)
        k//=2
        if k:x=mul(x,x)
    return y
def productg(xs):
    r=O
    for x in xs:r=mul(r,x)
    return r
def mon(q,ee):
    return tuple(productg(pg(x,e) for x,e in zip(q,ex)) for ex in ee)
def poly(d):
    if d==0:return [(-1,0),O]
    if d==1:return [O,P,P,P,O]
    if d==2:return [(-1,0),Z,Z,(1,-1),Z,Z,(-1,1),Z,Z,O]
    if d==3:return [O,Z,Z,(-1,0),Z,Z,O,Z,Z,(-1,0),Z,Z,O]
    return [((-1)**(d+1),0)]+[Z]*14+[O]
def ann(seq,coeff,n):
    m=len(seq[0]);p=[(i,c) for i,c in enumerate(coeff) if c!=Z]
    for j in range(m):
        v=Z
        for i,c in p:v=add(v,mul(c,seq[(n+i)%30][j]))
        assert v==Z
def rankp(rows,p):
    a=[list(r) for r in rows];r=0
    for j in range(len(a[0])):
        k=next((k for k in range(r,len(a)) if a[k][j]),None)
        if k is None:continue
        a[r],a[k]=a[k],a[r];v=pow(a[r][j],-1,p);a[r]=[(x*v)%p for x in a[r]]
        for k in range(r+1,len(a)):
            v=a[k][j]
            if v:a[k]=[(x-v*y)%p for x,y in zip(a[k],a[r])]
        r+=1
        if r==len(a):break
    return r
def rankfield(rows,f):
    if f.root is not None:return rankp([[q[0] for q in row] for row in rows],f.p)
    a=[list(r) for r in rows];r=0
    for j in range(len(a[0])):
        k=next((k for k in range(r,len(a)) if a[k][j]!=Z),None)
        if k is None:continue
        a[r],a[k]=a[k],a[r]
        v=f.inv(a[r][j]);a[r]=[f.mul(x,v) for x in a[r]]
        for k in range(r+1,len(a)):
            v=a[k][j]
            if v!=Z:a[k]=[f.sub(x,f.mul(v,y)) for x,y in zip(a[k],a[r])]
        r+=1
        if r==len(a):break
    return r
def fieldrows(rows,p,root):
    f=Field(p,root)
    return {q:[f.el(*x) for x in r] for q,r in rows.items()}
def rep(q):return min(q,qneg(q))
REPS=sorted(set(map(rep,V)));assert len(REPS)==60
# Exact phase-support argument: native eigenphase exponents +/-7,+/-13 (mod 30).
support={0};degree_results=[];mat={}
start=perf_counter()
for d in range(10):
    ee=exps(d);rows={q:mon(q,ee) for q in V};mat[d]=rows
    coeff=poly(d)
    n=0
    for clock in C:
        seq=[rows[q] for q in clock]
        for i in range(30):
            ann(seq,coeff,i);n+=len(ee)
    assert len(coeff)-1==len(support)
    # Nonzero minors modulo 61 and 151 imply lower bounds in Q(phi).
    # Degree/parity and the exact annihilator provide matching upper bounds.
    witness=[]
    upper=min(len(ee),60)
    for p in (61,151):
        for root in [a for a in range(p) if (a*a-a-1)%p==0]:
            f=Field(p,root);mm=fieldrows(rows,p,root)
            gr=rankfield([mm[q] for q in REPS],f)
            cr=[rankfield([mm[q] for q in c],f) for c in C]
            assert gr==upper and cr==[len(support)]*4
            witness.append(dict(p=p,phi=root,global_rank=gr,clock_ranks=cr))
    res=dict(degree=d,monomials=len(ee),global_rank=upper,clock_rank=len(support),annihilator=coeff,phase_support=sorted(support),recurrence_checks=n,rank_witnesses=witness)
    degree_results.append(res)
    print('degree',d, 'global',upper,'clock',len(support),'checks',n,flush=True)
    support={(x+y)%30 for x in support for y in (7,13,17,23)}
# Mixed parity dimensions add (characteristic zero): prove also with direct
# modular rank on combined basis for degree 4+5, 6+7.
mixed=[]
for e,o in ((2,3),(4,5),(6,7)):
    mm={q:mat[e][q]+mat[o][q] for q in V}
    expected=degree_results[e]['global_rank']+degree_results[o]['global_rank']
    local=degree_results[e]['clock_rank']+degree_results[o]['clock_rank']
    f=Field(61,18);rows=fieldrows(mm,61,18)
    assert rankfield([rows[q] for q in V],f)==expected
    assert [rankfield([rows[q] for q in c],f) for c in C]==[local]*4
    mixed.append(dict(degrees=[e,o],global_rank=expected,clock_rank=local))
# Native neighbor-based even selector. In doubled coordinates q=(x,v),
# N consists of the 12 vertices with scalar phi.
N=[q[1:] for q in V if q[0]==P];assert len(N)==12
def J6(v):
    a=Z
    for w in N:a=add(a,pg(dot4(v,w),6))
    return a
shells=defaultdict(set);sizes=Counter();numerators={}
for q in V:
    x,v=q[0],q[1:];u=pg(x,2);J=J6(v)
    shells[u].add(J);sizes[u]+=1
    # P is pair-selecting even observable, S is signed odd observable.
    # Pnum = 19200 P, Snum = 30 S.
    p=add(add((2560,0),scale(u,960)),add(scale(pg(u,2),-3600),scale(pg(u,3),1100)))
    p=sub(p,mul((3,4),J))
    s=mul(x,add(add(pg(u,3),scale(pg(u,2),-4)),add(scale(u,4),(-1,0))))
    expected_p=(19200,0) if q in (ONE,qneg(ONE)) else Z
    expected_s=(30,0) if q==ONE else (-30,0) if q==qneg(ONE) else Z
    assert p==expected_p and s==expected_s
    numerators[q]=(p,s)
assert len(shells)==5 and all(len(row)==1 for row in shells.values())
# Rotate the native selector to every anchor. Exact signed Kronecker delta
# with no floating point, square roots or division required.
checks=Counter()
for r,q in product(V,repeat=2):
    rel=qmul(conj(r),q);p,s=numerators[rel]
    assert p==((19200,0) if q in (r,qneg(r)) else Z)
    assert s==((30,0) if q==r else (-30,0) if q==qneg(r) else Z)
    d=add(p,scale(s,640))
    assert d==((38400,0) if q==r else Z)
    checks['pair_selector']+=1;checks['signed_selector']+=1;checks['vertex_selector']+=1
print('mixed',mixed,'exact selectors',dict(checks),flush=True)
# Small field exceptions. Axis determinant was a unit for all odd primes,
# but these particular interpolation polynomials have denominators 2,3,5.
# Determine actual observation ranks rather than assume failure.
mod_results=[]
for p in (3,5,7,11,13,19,23,29,31,37,41,43):
    roots=[a for a in range(p) if (a*a-a-1)%p==0]
    for root in roots or [None]:
        f=Field(p,root);rr=[]
        for d in range(10):
            mm=fieldrows(mat[d],p,root)
            rr.append(rankfield([mm[q] for q in REPS],f))
        mod_results.append(dict(field=f.label(),ranks=rr))
        print(f.label(),rr,flush=True)
# Selector proof also via evaluation of integer numerator identities mod p.
# denominators are invertible for p>5, not automatically for 3 or 5.
results=dict(degree_results=degree_results,mixed_degree=mixed,selector_checks=dict(checks),shells=[dict(x_squared=list(x),J6=list(next(iter(s))),nodes=sizes[x]) for x,s in sorted(shells.items())],modular_ranks=mod_results,seconds=perf_counter()-start)
Path(__file__).with_name('higher_observations_results.json').write_text(json.dumps(results,indent=2))
print('wall',results['seconds'],flush=True)

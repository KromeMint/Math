"""Exact 600-cell relative-frame string calculus, no physical scheduling assumed.
Uses existing doubled icosian convention; standard library only.
"""
from itertools import permutations, product
from collections import Counter
from random import Random
from time import perf_counter
Z=(0,0); O=(1,0); PHI=(0,1); P=(-1,1)
ZERO=(Z,)*4

def add(a,b): return a[0]+b[0],a[1]+b[1]
def neg(a): return -a[0],-a[1]
def mul(a,b): return a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]
def plus(a,b): return tuple(add(x,y) for x,y in zip(a,b))
def scale(a,n): return tuple((x*n,y*n) for x,y in a)
def sub(a,b): return plus(a,scale(b,-1))
def conj(a): return (a[0],)+tuple(neg(x) for x in a[1:])
def sigma(a): return tuple((x+y,-y) for x,y in a)
def raw(a,b):
    t=((1,2,3,4),(2,-1,4,-3),(3,-4,-1,2),(4,3,-2,-1)); out=[Z]*4
    for i,j in product(range(4),repeat=2):
        k=t[i][j]; v=mul(a[i],b[j]); out[abs(k)-1]=add(out[abs(k)-1],v if k>0 else neg(v))
    return tuple(out)
def half(a):
    assert all(v%2==0 for v in a); return tuple(v//2 for v in a)
def div(a,n):
    assert all(x%n==0 for p in a for x in p)
    return tuple((x//n,y//n) for x,y in a)
def vertices():
    G={tuple((s,0) if j==i else Z for j in range(4)) for i,s in product(range(4),(-2,2))}
    G.update(tuple((x,0) for x in s) for s in product((-1,1),repeat=4))
    for p in permutations(range(4)):
        if sum(p[i]>p[j] for i in range(4) for j in range(i+1,4))%2: continue
        for s in product((-1,1),repeat=3):
            v=[Z]+[a if t==1 else neg(a) for a,t in zip((O,PHI,P),s)]
            G.add(tuple(v[i] for i in p))
    assert len(G)==120; return sorted(G)
def j(h,q): return div(raw(raw(conj(h),q),h),4)
# Doubled coordinate view of basis (1,i,j,w), w=(i+phi*j+(phi-1)*k)/2.
B=(( (2,0),Z,Z,Z),(Z,(2,0),Z,Z),(Z,Z,(2,0),Z),(Z,O,PHI,P))
def enc(c):
    out=ZERO
    for a,b in zip(c,B): out=plus(out,tuple(mul(a,x) for x in b))
    return out
def dec(q):
    d=mul(PHI,q[3]); return (half(q[0]),half(add(q[1],neg(d))),half(add(q[2],neg(mul(PHI,d)))),d)
def mat(h): return tuple(dec(j(h,b)) for b in B)
def apply(M,q):
    out=ZERO
    for a,col in zip(q,M): out=plus(out,tuple(mul(a,v) for v in col))
    return out
def ev(cs,k):
    out=ZERO; b=1
    for i,c in enumerate(cs): out=plus(out,scale(c,b)); b=b*(k-i)//(i+1)
    return out
def parity(q): return tuple(tuple(x%2 for x in a) for a in q)
def dot(a,b):
    s=Z
    for x,y in zip(a,b): s=add(s,mul(x,y))
    return s

def main():
    start=perf_counter(); G=vertices(); Gset=set(G); pure=[h for h in G if h[0]==Z]
    I=B[0]; ix={h:i for i,h in enumerate(G)}; assert B[3] in pure
    assert all(div(raw(a,b),2) in Gset for a,b in product(G,repeat=2))
    print('group_products',len(G)**2)
    C=Counter(); mats={h:mat(h) for h in G}
    for h,b in product(G,B):
        q=j(h,b); assert enc(dec(q))==q; assert j(conj(h),q)==b; C['basis_and_inverse']+=1
    residues={parity(h) for h in pure}; line={parity(enc((Z,Z,Z,t))) for t in product(range(2),repeat=2)}
    assert residues==line and len(line)==4
    conjugate_line={parity(sigma(q)) for q in line}; assert len(line&conjugate_line)==1
    for h in pure: assert enc(dec(h))==h; C['pure_span']+=1
    # Orbit of one standard pure direction is the entire pure set.
    assert {j(h,B[1]) for h in G}==set(pure)
    # For integral q the dual criterion is dot(q,w) integral: test all 64 pure residue tuples.
    good=0
    for bits in product(range(2),repeat=6):
        q=(Z,)+tuple(zip(bits[::2],bits[1::2])); dq=scale(q,2)
        dual=all(v%2==0 for v in dot(q,B[3]))
        integral=all(parity(j(h,dq))==ZERO for h in G)
        assert dual==integral; good+=dual; C['integral_core_residues']+=1
    assert good==16
    print('hull_residue_classes',len(line),'conjugate_intersection',len(line&conjugate_line),'integral_core_classes',good,'of',64)
    # Recover representative clock right factors from prior selection.
    # X=L_a R_b, Y=L_c R_d; X_j=Y^j X Y^-j gives right factor d^-j b d^j.
    # Values read from previous exact setup (zero-based sorted embedding).
    # Use explicit representative factors passed in from the established generator output.
    a,b,g,c,d=21,99,46,32,110
    A,Bb,H,Cc,D=(G[i] for i in (a,b,g,c,d))
    qm=lambda x,y:div(raw(x,y),2)
    assert qm(qm(H,A),conj(H))==Cc and qm(qm(H,Bb),conj(H))==D
    rights=[Bb,j(D,Bb),j(D,j(D,Bb)),D]
    lefts=[A,qm(qm(Cc,A),conj(Cc)),qm(qm(Cc,qm(qm(Cc,A),conj(Cc))),conj(Cc)),Cc]
    for l,r in zip(lefts,rights):
        for q in G:
            x=q
            for k in range(30):
                x=qm(qm(l,x),r)
                if k==14: assert x==scale(q,-1)
                if k<29: assert x!=q
            assert x==q; C['clock_period_and_sign']+=1
    rng=Random(20261210)
    def randq(bits): return tuple(tuple(rng.getrandbits(bits)*rng.choice((-1,1)) for _ in range(2)) for _ in range(4))
    for bits in (32,128,512,2048):
        for degree in (0,1,5,12):
            for mode in ('clock','orthogonal','mixed'):
                for _ in range(3):
                    cs=[randq(bits) for k in range(degree+1)]; assert cs[-1]!=ZERO
                    pool=rights if mode=='clock' else pure if mode=='orthogonal' else rights+pure
                    n=degree+16; path=[rng.choice(pool) for k in range(n-1)]; hs=[I]
                    for b in path: hs.append(qm(hs[-1],b))
                    vals=[apply(mats[h],ev(cs,k)) for k,h in enumerate(hs)]
                    for k,v in enumerate(vals):
                        q=enc(ev(cs,k)); assert enc(v)==j(hs[k],q)
                        assert sigma(enc(v))==j(sigma(hs[k]),sigma(q)); C['point_and_conjugate']+=1
                    # Repeated covariant differences in locally transported frame.
                    xs=vals; ds=cs[:]
                    for level in range(1,degree+2):
                        xs=[sub(apply(mats[conj(b)],v),u) for b,u,v in zip(path,xs,xs[1:])]
                        ds=ds[1:]
                        assert xs==[apply(mats[h],ev(ds,k)) for k,h in enumerate(hs[:len(xs)])]
                        C['covariant_children']+=len(xs)
                        if level==degree: assert all(v!=ZERO for v in xs)
                    assert all(v==ZERO for v in xs); C['terminations']+=1
                    # Undo transport on each step and independently recover sample values.
                    for k,b in enumerate(path):
                        assert apply(mats[conj(b)],vals[k+1])==apply(mats[hs[k]],ev(cs,k+1)); C['relative_inverse']+=1
    print('checks',dict(C)); print('PASS CPU seconds',round(perf_counter()-start,4))
if __name__=='__main__': main()

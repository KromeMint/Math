"""Exact coefficient-domain regression: existing 600-cell, golden strings.
Requires IAM_native_invariant_frame_strings.py; no hardware model.
"""
from IAM_native_invariant_frame_strings import (Z,O,PHI,P,ZERO,B,add,neg,mul,plus,sub,scale,conj,sigma,raw,half,div,vertices,parity,ev)
from itertools import product
from collections import Counter
from random import Random
from time import perf_counter

# Doubled coordinates of 1,i,w,t; t=(1+i+j+k)/2.
F=(B[0],B[1],B[3],(O,O,O,O))
def enc(c):
    q=ZERO
    for a,b in zip(c,F): q=plus(q,tuple(mul(a,x) for x in b))
    return q
def dec(q):
    c=add(q[2],neg(q[3])); d=add(mul(PHI,q[3]),neg(mul(P,q[2])))
    return (half(add(q[0],neg(d))),half(add(add(q[1],neg(c)),neg(d))),c,d)
def qm(a,b): return div(raw(a,b),2)
def explicit(a,b):
    # Independent Hamilton component expansion, on doubled coordinates.
    p=[[mul(x,y) for y in b] for x in a]
    rows=(((0,0,1),(1,1,-1),(2,2,-1),(3,3,-1)),
          ((0,1,1),(1,0,1),(2,3,1),(3,2,-1)),
          ((0,2,1),(1,3,-1),(2,0,1),(3,1,1)),
          ((0,3,1),(1,2,1),(2,1,-1),(3,0,1)))
    return tuple(half(tuple(sum(s*p[i][j][k] for i,j,s in row) for k in (0,1))) for row in rows)
def J(h,q): return qm(qm(conj(h),q),h)
def children(values):
    out=[]
    while values:
        out.append(values[0]); values=[sub(b,a) for a,b in zip(values,values[1:])]
    return out

def main():
    start=perf_counter(); C=Counter(); G=vertices(); R=list(product(range(2),repeat=2))
    assert all(b in G for b in F)
    table=[[dec(qm(a,b)) for b in F] for a in F]
    for a,b in product(F,repeat=2):
        q=qm(a,b); assert enc(dec(q))==q==explicit(a,b); C['basis_products']+=1
    for a in F: assert enc(dec(conj(a)))==conj(a); C['basis_conjugates']+=1
    for a in G: assert enc(dec(a))==a; C['vertices']+=1
    for a,b in product(G,repeat=2):
        q=qm(a,b); assert q==explicit(a,b) and enc(dec(q))==q; C['vertex_products']+=1
    for a,b in product(G,F):
        assert enc(dec(qm(a,b)))==qm(a,b) and enc(dec(qm(b,a)))==qm(b,a)
        assert enc(dec(J(a,b)))==J(a,b); C['basis_two_sided_actions']+=2; C['basis_relative_actions']+=1
    # t = i*w+w+1+(1-phi)k, so the old additive hull generates F multiplicatively.
    k=(Z,Z,Z,(2,0)); assert F[3]==plus(plus(qm(F[1],F[2]),F[2]),plus(F[0],tuple(mul(neg(P),x) for x in k)))
    # Exhaust all doubled-coordinate residue classes, not arbitrary payloads.
    lattice={parity(enc((Z,Z,c,d))) for c,d in product(R,repeat=2)}
    other={parity(sigma(q)) for q in lattice}; shared=lattice&other
    assert len(lattice)==len(other)==16 and len(shared)==4
    assert shared=={parity(tuple(mul(c,x) for x in F[3])) for c in R}
    for q in product(R,repeat=4):
        try: v=dec(q); assert enc(v)==q; member=True
        except AssertionError: member=False
        assert member==(q in lattice); C['parity_membership']+=1
    # Distinct conjugate orders: a unit in sigma(F) need not be in F.
    assert parity(sigma(F[2])) not in lattice
    assert qm(F[1],F[1])!=F[1]; C['expected_unseamed_product_failure']+=1
    rng=Random(20261211)
    def randq(bits): return enc(tuple(tuple(rng.getrandbits(bits)*rng.choice((-1,1)) for _ in range(2)) for _ in F))
    for bits in (32,128,512,2048):
        for _ in range(64):
            a,b,c=(randq(bits) for _ in range(3)); h,l,r=(rng.choice(G) for _ in range(3))
            ab=qm(a,b); assert enc(dec(ab))==ab==explicit(a,b); C['wide_products']+=1
            assert qm(ab,c)==qm(a,qm(b,c)); C['wide_associativity']+=1
            assert conj(ab)==qm(conj(b),conj(a)); C['wide_Hamilton_conjugation']+=1
            assert sigma(ab)==qm(sigma(a),sigma(b)); C['wide_golden_covariance']+=1
            assert J(h,ab)==qm(J(h,a),J(h,b)); C['wide_relative_product_covariance']+=1
            x=qm(qm(l,a),r); assert enc(dec(x))==x and qm(qm(conj(l),x),conj(r))==a; C['wide_two_sided_inverse']+=1
            y=qm(qm(l,b),r); bridge=qm(conj(r),conj(l))
            assert qm(qm(x,bridge),y)==qm(qm(l,ab),r); C['wide_two_sided_product_seam']+=1
        for m,n in ((0,0),(1,3),(3,3),(4,5)):
            for _ in range(4):
                A=[randq(bits) for k in range(m+1)]; D=[randq(bits) for k in range(n+1)]; N=m+n
                C0=children([qm(ev(A,k),ev(D,k)) for k in range(N+1)])
                assert all(enc(dec(q))==q for q in C0)
                q=C0[:]; h=F[0]
                for k in range(N+8):
                    v=qm(ev(A,k),ev(D,k)); assert q[0]==v; C['product_string_points']+=1
                    assert J(h,v)==qm(J(h,ev(A,k)),J(h,ev(D,k))); C['product_frame_points']+=1
                    b=rng.choice(G); hn=qm(h,b); nxt=qm(ev(A,k+1),ev(D,k+1))
                    assert sub(J(conj(b),J(hn,nxt)),J(h,v))==J(h,sub(nxt,v)); C['covariant_product_children']+=1
                    q1=[plus(x,y) for x,y in zip(q,q[1:]+[ZERO])]; back=q1[:]
                    for j in range(N-1,-1,-1): back[j]=sub(back[j],back[j+1])
                    assert back==q; C['product_string_reverse']+=1
                    q=q1; h=hn
                assert children([qm(ev(A,k),ev(D,k)) for k in range(N+2)])[-1]==ZERO; C['product_terminators']+=1
    print('basis product table (golden pairs):',table)
    print('doubled residue counts:',len(lattice),len(other),len(shared))
    print('checks:',dict(sorted(C.items())))
    print('PASS CPU seconds:',round(perf_counter()-start,4))
if __name__=='__main__': main()

"""Exact bridge from committed golden_tick.sv constants to the closed icosian basis.
Uses prior two reference modules; no hardware timing claims.
"""
from itertools import product
from functools import cmp_to_key
from random import Random
from collections import Counter
from IAM_native_closed_icosian_strings import F,enc,dec,qm,explicit
from IAM_native_invariant_frame_strings import vertices,conj,scale,plus,sub,ZERO
A=((0,-1),(-1,0),(1,-1),(0,0))
B=((1,0),(0,-1),(0,0),(1,-1))
I=F[0]
def sign(p):
    a,b=p; x=2*a+b
    if not b:return (x>0)-(x<0)
    if x>=0 and b>0:return 1
    if x<=0 and b<0:return -1
    return ((x*x>5*b*b)-(x*x<5*b*b))*(1 if x>0 else -1)
def cmp(a,b):
    for (x,y),(u,v) in zip(a,b):
        s=sign((x-u,y-v))
        if s:return s
    return 0
def tick(q):return qm(qm(A,q),B)
def inv(q):return qm(qm(conj(A),q),conj(B))
def flat(c):return tuple(x for p in c for x in p)
def unflat(c):return tuple(zip(c[::2],c[1::2]))
def mulmat(m,v):return tuple(sum(a*b for a,b in zip(row,v)) for row in m)
def main():
    g=vertices(); G=sorted(g,key=cmp_to_key(cmp)); ix={q:i for i,q in enumerate(G)}
    def order(q):
        x=I
        for n in range(1,31):
            x=qm(x,q)
            if x==I:return n
        raise AssertionError('order')
    assert A==next(q for q in G if order(q)==5)
    assert B==next(q for q in G if order(q)==6)
    p=[ix[tick(q)] for q in G]; seen=set(); cycles=[]
    for i in range(120):
        if i in seen:continue
        j=i;n=0
        while j not in seen:seen.add(j);n+=1;j=p[j]
        assert j==i; cycles.append(n)
    assert cycles==[30]*4
    olda,oldb=g[21],g[99]
    oldp=[ix[qm(qm(olda,q),oldb)] for q in G]
    basis=[enc(unflat(tuple(int(i==j) for i in range(8)))) for j in range(8)]
    columns=basis[:]; matrices=[]; bounds=[]
    for k in range(31):
        M=tuple(zip(*(flat(dec(q)) for q in columns)));matrices.append(M)
        bounds.append(max(sum(abs(x) for x in row) for row in M))
        columns=[tick(q) for q in columns]
    assert matrices[30]==matrices[0] and all(a==-b for x,y in zip(matrices[15],matrices[0]) for a,b in zip(x,y))
    C=Counter(); r=Random(20261213); seam=qm(conj(B),conj(A))
    assert seam==conj(tick(I)) and seam!=inv(I)
    for q in G:
        x=q
        for k in range(31):
            assert enc(unflat(mulmat(matrices[k],flat(dec(q)))))==x
            if k==15:assert x==scale(q,-1)
            if k==30:assert x==q
            assert inv(tick(x))==x; C['vertex_phase_and_inverse']+=1;x=tick(x)
    for bits in (8,16,32,128,512,2048):
        for _ in range(24):
            c=tuple(r.randint(-(2**(bits-1)),2**(bits-1)-1) for _ in range(8));q=enc(unflat(c));x=q
            for k in range(31):
                assert enc(unflat(mulmat(matrices[k],c)))==x
                assert max(map(abs,flat(dec(x))))<=bounds[k]*2**(bits-1)
                C['wide_phase']+=1;x=tick(x)
            d=enc(unflat(tuple(r.randint(-128,127) for _ in range(8))))
            assert qm(qm(tick(q),seam),tick(d))==tick(qm(q,d));C['actual_tick_seam']+=1
    # Exact attained magnitude bound for symmetric coefficient box [-1,1]^8.
    for M,bound in zip(matrices,bounds):
        row=max(M,key=lambda row:sum(map(abs,row)));v=tuple((x>0)-(x<0) for x in row)
        assert max(map(abs,mulmat(M,v)))==bound;C['bound_attainment']+=1
    print('canonical labels:',ix[A],ix[B]);print('cycle lengths:',cycles)
    print('representative and canonical tick matching vertices:',sum(x==y for x,y in zip(p,oldp)))
    print('phase row-sum bounds:',bounds)
    print('max bound:',max(bounds),'signed guard bits:',(max(bounds)-1).bit_length())
    print('one-tick matrix:',matrices[1]);print('checks:',dict(C));print('PASS')
if __name__=='__main__':main()

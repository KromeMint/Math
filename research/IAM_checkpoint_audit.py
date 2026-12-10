"""Independent arithmetic audit of the existing finite IAM reference only."""
from itertools import product
from collections import Counter
from random import Random
from IAM_native_invariant_frame_strings import vertices, raw, div, B, dec, enc, conj, j, mat, apply

def gp(a,b):
    # Multiply polynomials and reduce X^2=X+1 explicitly.
    c=[0,0,0]
    for i,x in enumerate(a):
        for k,y in enumerate(b): c[i+k]+=x*y
    return c[0]+c[2],c[1]+c[2]
def sum_signed(*terms):
    return tuple(sum(s*p[i] for s,p in terms) for i in (0,1))
def explicit(a,b):
    p=[[gp(x,y) for y in b] for x in a]
    return (sum_signed((1,p[0][0]),(-1,p[1][1]),(-1,p[2][2]),(-1,p[3][3])),
            sum_signed((1,p[0][1]),(1,p[1][0]),(1,p[2][3]),(-1,p[3][2])),
            sum_signed((1,p[0][2]),(-1,p[1][3]),(1,p[2][0]),(1,p[3][1])),
            sum_signed((1,p[0][3]),(1,p[1][2]),(-1,p[2][1]),(1,p[3][0])))
def main():
    G=vertices(); idx={g:i for i,g in enumerate(G)}; C=Counter()
    T=[]
    for a in G:
        row=[]
        for b in G:
            c=explicit(a,b); assert c==raw(a,b)
            row.append(idx[div(c,2)]); C['independent_Hamilton_products']+=1
        T.append(row)
    e=idx[B[0]]
    for a,b in product(range(120),repeat=2):
        for c in range(120):
            assert T[T[a][b]][c]==T[a][T[b][c]]; C['associativity']+=1
    for a,g in enumerate(G):
        b=idx[conj(g)]; assert T[a][b]==T[b][a]==e; C['two_sided_inverse']+=1
    rng=Random(20261210+1)
    for bits in (32,128,512,2048):
        for _ in range(64):
            a,b,c=[tuple(tuple(rng.getrandbits(bits)*rng.choice((-1,1)) for _ in (0,1)) for k in range(4)) for _ in range(3)]
            assert explicit(a,b)==raw(a,b)
            assert explicit(explicit(a,b),c)==explicit(a,explicit(b,c)); C['wide_Hamilton_associativity']+=1
            h=rng.choice(G); q=enc(a); x=div(explicit(explicit(conj(h),q),h),4)
            assert enc(apply(mat(h),a))==x==j(h,q); C['independent_wide_transport']+=1
    # Domain boundary: i and w are in L, but i*w has scalar -1/2.
    prod=div(explicit(B[1],B[3]),2)
    assert prod[0]==(-1,0)
    try: dec(prod)
    except AssertionError: C['expected_nonclosure_of_additive_module']+=1
    else: raise AssertionError('product incorrectly admitted to L')
    print(dict(C)); print('i*w doubled coordinates:',prod); print('PASS')
if __name__=='__main__': main()

"""Standalone exact IAM transport / quadratic-observation audit.
No physical quantum-model assumptions are imported.
"""
from pathlib import Path
from fractions import Fraction as Fr
from itertools import permutations
# Independent doubled-coordinate golden 600-cell construction. A pair (a,b)
# represents a+b phi; vertex coordinates are divided by two.
Z=(0,0)
ONE=((2,0),Z,Z,Z)
G5=((0,-1),Z,(1,0),(-1,1))
H=((1,0),(1,0),(1,0),(1,0))
def add(x,y):return x[0]+y[0],x[1]+y[1]
def neg(x):return -x[0],-x[1]
def sub(x,y):return add(x,neg(y))
def mul(x,y):
    a,b=x;c,d=y;return a*c+b*d,a*d+b*c+b*d
def scale(x,n):return x[0]*n,x[1]*n
def qneg(q):return tuple(neg(x) for x in q)
def conj(q):return (q[0],)+tuple(neg(x) for x in q[1:])
def dot4(a,b):
    v=Z
    for x,y in zip(a,b):v=add(v,mul(x,y))
    return v
def qmul(a,b):
    r=rawmul(a,b);assert all(x%2==0 for v in r for x in v)
    return tuple(tuple(x//2 for x in v) for v in r)
def vertices():
    v=set()
    for i in range(4):
        for z in (-1,1):
            q=[Z]*4;q[i]=(2*z,0);v.add(tuple(q))
    for signs in product((-1,1),repeat=4):v.add(tuple((z,0) for z in signs))
    base=(Z,(1,0),(0,1),(-1,1))
    for p in permutations(range(4)):
        if sum(p[i]>p[j] for i in range(4) for j in range(i+1,4))%2:continue
        for signs in product((-1,1),repeat=3):
            z=iter(signs);v.add(tuple(scale(base[i],next(z)) if base[i]!=Z else Z for i in p))
    assert len(v)==120
    return tuple(sorted(v))
def tick(q):return qmul(qmul(G5,q),H)
def clocks():
    s=set(vertices());c=[]
    while s:
        q=min(s);o=[q];u=tick(q)
        while u!=q:o.append(u);u=tick(u)
        assert len(o)==30 and set(o)<=s
        c.append(tuple(o));s.difference_update(o)
    assert len(c)==4
    return tuple(c)
class Field:
    def __init__(self,p=None,root=None):self.p=p;self.root=root
    def cv(self,x):
        x=Fr(x)
        return x if self.p is None else x.numerator*pow(x.denominator,-1,self.p)%self.p
    def el(self,a,b=0):
        a,b=self.cv(a),self.cv(b)
        return ((a+b*self.root)%self.p,0) if self.root is not None else (a,b)
    def red(self,x):return tuple(v%self.p for v in x) if self.p else x
    def add(self,x,y):return self.red(add(x,y))
    def sub(self,x,y):return self.red(sub(x,y))
    def mul(self,x,y):return self.red(mul(x,y))
    def inv(self,x):
        a,b=x;d=a*a+a*b-b*b
        v=Fr(1,d) if self.p is None else pow(d%self.p,-1,self.p)
        return self.red(((a+b)*v,-b*v))
    def div(self,x,y):return self.mul(x,self.inv(y))
    def label(self):return 'Q(phi)' if self.p is None else f'F_{self.p}[phi]' if self.root is None else f'F_{self.p}:phi={self.root}'
from itertools import combinations_with_replacement,product
from fractions import Fraction as Fr
from collections import Counter,defaultdict
from time import perf_counter
import json
F=Field();O=(1,0);P=(0,1)
def rawmul(x,y):
    a,b,c,d=x;w,i,j,k=y
    return (sub(sub(sub(mul(a,w),mul(b,i)),mul(c,j)),mul(d,k)),
            add(add(sub(mul(a,i),mul(d,j)),mul(b,w)),mul(c,k)),
            add(sub(add(mul(a,j),mul(c,w)),mul(b,k)),mul(d,i)),
            add(add(sub(mul(a,k),mul(c,i)),mul(b,j)),mul(d,w)))
def sq(x):return mul(x,x)
def qscale(q,s):return tuple(scale(x,s) for x in q)
def poly_mul(a,b):
    c=[Z]*(len(a)+len(b)-1)
    for i,u in enumerate(a):
        for j,v in enumerate(b):c[i+j]=add(c[i+j],mul(u,v))
    return c
# coefficients ascending. Native rotation has angles alpha +/- beta,
# cos(alpha)=-phi/2, cos(beta)=1/2.

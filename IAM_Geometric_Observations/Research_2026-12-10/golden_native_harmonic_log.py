"""Native Golden String harmonic/logarithm constructors; no rational or float core."""
from golden_stream_arithmetic import (Z, ONE, PHI, INV, add, neg, sub, mul, sg, le,
    power, KEY, contains, Stream, exact, plus, minus, times, divide, exponential, rational)

def scale(x,p,e):
    return Stream(e, lambda l,h,k: contains(l,h,ordered_scale(x.at(k),p)))
def ordered_scale(iv,p):
    a,b=mul(iv[0],p),mul(iv[1],p)
    return (a,b) if sg(p)>=0 else (b,a)
def clipped(a,lo,hi,k):
    u,v=a.at(k);u=max(u,lo,key=KEY);v=min(v,hi,key=KEY)
    if not le(u,v):raise ValueError('input outside specified domain')
    return u,v

def harmonic_small(z,offset):
    # offset 0: cos(sqrt(z)); offset 1: sinc(sqrt(z)); 0<=z<=1.
    def scaled(x,n):
        H=P=ONE
        for j in range(1,n+1):
            P=mul(P,neg(x));H=add(mul(((2*j+offset)*(2*j+offset-1),0),H),P)
        return H
    def fits(l,h,k):
        a,b=clipped(z,Z,ONE,k);n=0;D=1
        while D<2**(k+2):
            n+=1;D*=(2*n+offset)*(2*n+offset-1)
        # Both functions are decreasing on [0,1]. Tail <=1/D.
        return le(mul(l,(D,0)),sub(scaled(b,n),ONE)) and le(add(scaled(a,n),ONE),mul(h,(D,0)))
    return Stream(0,fits)

def harmonic(z):
    # Nonnegative z. Scale using a power of four, then double the angle.
    D=1;s=0
    while not le(power(z.e),(D,0)):D*=4;s+=1
    u=divide(z,exact((D,0))) if s else z
    C,S=harmonic_small(u,0),harmonic_small(u,1)
    for _ in range(s):
        S0=times(S,C);C0=minus(scale(times(C,C),(2,0),2),exact(ONE))
        # Renormalize by known |cos|,|sinc|<=1, avoiding scale inflation.
        C=scale(C0,ONE,0);S=scale(S0,ONE,0)
    return C,S

def sine_cosine(x):
    C,S=harmonic(times(x,x));return times(x,S),C

def log_small(y):
    # phi^-1 <= y <= phi^2; |(y-1)/(y+1)|<1/2.
    def scaled(x,n):
        A=sub(x,ONE);B=add(x,ONE);AA=mul(A,A);BB=mul(B,B)
        H=mul((2,0),A);D=B;P=A;L=1
        for j in range(1,n+1):
            P=mul(P,AA);f=mul((2*j+1,0),BB)
            H=add(mul(f,H),mul((2*L,0),P));D=mul(f,D);L*=2*j+1
        return H,D
    def fits(l,h,k):
        a,b=clipped(y,INV,power(2),k);n=(k+3)//2
        A,D=scaled(a,n);B,E=scaled(b,n);w=power(-2*n)
        return le(mul(l,D),sub(A,mul(D,w))) and le(add(B,mul(E,w)),mul(h,E))
    return Stream(2,fits)

def logarithm(x):
    # x>0. Find a golden scale with a strictly overlapping admissible band.
    k=0
    while True:
        a,b=x.at(k)
        if sg(b)<=0:raise ValueError('nonpositive logarithm')
        if sg(a)>0:
            e=0
            while not le(power(e),a):e-=1
            while le(power(e+1),a):e+=1
            if le(b,power(e+2)):break
        k+=8
    y=scale(x,power(-e),2);r=log_small(y)
    if not e:return r
    # Integer scaling uses the ordered golden ring directly.
    c=log_small(exact(PHI));v=0
    while not le((abs(e),0),power(v)):v+=1
    return plus(r,scale(c,(e,0),v+2))

def quaternion_exp(q):
    a,*v=q;z=exact(Z)
    for t in v:z=plus(z,times(t,t))
    C,S=harmonic(z);E=exponential(a)
    return (times(E,C),*(times(E,times(t,S)) for t in v))

if __name__=='__main__':
    import mpmath as mp
    mp.mp.dps=100
    def gp(p):return mp.mpf(p[0])+mp.mpf(p[1])*mp.phi
    def check(s,r,n):
        a,b=s.at(n);assert gp(a)<=r<=gp(b),(s.e,n,gp(a),r,gp(b))
        assert sub(b,a)==mul((2,0),power(s.e-n))
    count=0
    for a,b in [(0,1),(1,3),(-1,1),(7,3),(-7,3),(9,1)]:
        x=mp.mpf(a)/b;S,C=sine_cosine(rational(a,b))
        for n in (24,64):
            check(S,mp.sin(x),n);check(C,mp.cos(x),n);count+=2
    print('harmonic reference enclosures:',count,flush=True)
    count=0
    for a,b in [(1,1),(1,8),(2,1),(7,3),(81,1),(1,81)]:
        s=logarithm(rational(a,b))
        for n in (24,64):check(s,mp.log(mp.mpf(a)/b),n);count+=1
    print('log reference enclosures:',count,flush=True)
    count=0
    for q in [(0,0,0,0),(1,0,0,0),(0,1,0,0),(-1,1,2,-1)]:
        a,*v=q;r=mp.sqrt(sum(t*t for t in v));E=mp.exp(a)
        ref=[E*mp.cos(r)]+[E*t*(mp.sin(r)/r if r else 1) for t in v]
        for s,t in zip(quaternion_exp([exact((u,0)) for u in q]),ref):
            check(s,t,48);count+=1
    print('quaternion exponential component enclosures:',count,flush=True)

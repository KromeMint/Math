"""Certified Golden String arithmetic. Core: integer pairs, no floating point or Fraction."""
from functools import cmp_to_key

Z=(0,0); ONE=(1,0); PHI=(0,1); INV=(-1,1)
def add(x,y): return x[0]+y[0],x[1]+y[1]
def neg(x): return -x[0],-x[1]
def sub(x,y): return add(x,neg(y))
def mul(x,y):
    a,b=x;c,d=y
    return a*c+b*d,a*d+b*c+b*d
def sg(x):
    a,b=x; A=2*a+b; B=b
    if not B: return (A>0)-(A<0)
    if not A or (A>0)==(B>0): return (B>0)-(B<0)
    z=A*A-5*B*B
    return ((z>0)-(z<0))*((A>0)-(A<0))
def cmp(x,y): return sg(sub(x,y))
def le(x,y): return cmp(x,y)<=0
def abs_g(x): return neg(x) if sg(x)<0 else x
def power(e):
    a=ONE;b=PHI if e>=0 else INV;e=abs(e)
    while e:
        if e&1:a=mul(a,b)
        b=mul(b,b);e//=2
    return a
KEY=cmp_to_key(cmp)
def bounds(xs): return min(xs,key=KEY),max(xs,key=KEY)
def iadd(a,b): return add(a[0],b[0]),add(a[1],b[1])
def ineg(a): return neg(a[1]),neg(a[0])
def imul(a,b): return bounds([mul(x,y) for x in a for y in b])
def contains(lo,hi,iv):return le(lo,iv[0]) and le(iv[1],hi)

class Stream:
    def __init__(self,e,fits):
        self.e=e; self.fits=fits;self.digits=[];self.prefix=[Z];self.weights=[power(e)];self.acc=Z;self.calls=0
    def at(self,n):
        assert n>=0
        while len(self.digits)<n:
            j=len(self.digits)+1;w=mul(self.weights[-1],INV);p=self.prefix[-1];k=j+4
            while True:
                for d in (0,-1,1):
                    q=add(p,(d*w[0],d*w[1]));self.calls+=1
                    if self.fits(sub(q,w),add(q,w),k):break
                else:k+=8;continue
                break
            self.digits.append(d);self.weights.append(w);self.prefix.append(q)
            a,b=self.acc;self.acc=(b+d,a+b)
            assert mul(self.acc,w)==q
        return sub(self.prefix[n],self.weights[n]),add(self.prefix[n],self.weights[n])

def exact(p):
    e=0
    while not le(abs_g(p),power(e)): e+=1
    return Stream(e,lambda l,h,k:contains(l,h,(p,p)))
def plus(a,b):
    return Stream(max(a.e,b.e)+2,lambda l,h,k:contains(l,h,iadd(a.at(k),b.at(k))))
def minus(a,b):
    return Stream(max(a.e,b.e)+2,lambda l,h,k:contains(l,h,iadd(a.at(k),ineg(b.at(k)))))
def times(a,b):
    return Stream(a.e+b.e,lambda l,h,k:contains(l,h,imul(a.at(k),b.at(k))))
def divide(a,b):
    # Precondition: denominator nonzero. Domain certification may not terminate at zero.
    k=0
    while True:
        B=b.at(k)
        if sg(B[0])>0: s=1;low=B[0];break
        if sg(B[1])<0: s=-1;low=neg(B[1]);break
        k+=8
    e=0
    while not le(power(a.e),mul(low,power(e))):e+=1
    def fits(l,h,k):
        A=a.at(k);B=b.at(k)
        if s<0:A=ineg(A);B=ineg(B)
        if sg(B[0])<=0:return False
        return all(le(mul(l,y),x) and le(x,mul(h,y)) for x in A for y in B)
    return Stream(e,fits)
def root(a):
    # Precondition: nonnegative input. No equality test required at zero.
    def fits(l,h,k):
        A=a.at(k)
        if sg(A[1])<0:raise ValueError('negative radicand')
        return (sg(l)<=0 or le(mul(l,l),A[0])) and sg(h)>=0 and le(A[1],mul(h,h))
    return Stream((a.e+1)//2,fits)
def rational(a,b=1):
    assert b
    return divide(exact((a,0)),exact((b,0)))

def source(oracle,e):
    # Optional adapter: rational enclosure endpoints from an external constructor.
    cache={}
    def fits(l,h,k):
        k=((k+63)//64)*64
        if k not in cache:cache[k]=oracle(k)
        a,b=cache[k]
        return le(mul(l,(a.denominator,0)),(a.numerator,0)) and le((b.numerator,0),mul(h,(b.denominator,0)))
    return Stream(e,fits)

def exp_small(a):
    # Precondition |a| <= 1; Taylor endpoints use ring numerators and integer factorials.
    def scaled(x,n):
        H=ONE;P=ONE
        for j in range(1,n+1):
            P=mul(P,x);H=add(mul((j,0),H),P)
        return mul((n+1,0),H)
    def fits(l,h,k):
        A=a.at(k);lo=max(A[0],neg(ONE),key=KEY);hi=min(A[1],ONE,key=KEY)
        if cmp(lo,hi)>0:raise ValueError('exp_small domain')
        n=0;D=1
        while D<2**(k+2):n+=1;D*=n+1
        return le(mul(l,(D,0)),sub(scaled(lo,n),(2,0))) and le(add(scaled(hi,n),(2,0)),mul(h,(D,0)))
    return Stream(3,fits)
def exponential(a):
    # Choose power-of-two normalization from the certified input scale.
    D=1;s=0
    while not le(power(a.e),(D,0)):D*=2;s+=1
    b=exp_small(divide(a,exact((D,0))))
    for _ in range(s):b=times(b,b)
    return b

def qmul(a,b):
    # Each row is a signed Hamilton bilinear form. Fused interval evaluation.
    rows=[[(0,0,1),(1,1,-1),(2,2,-1),(3,3,-1)],[(0,1,1),(1,0,1),(2,3,1),(3,2,-1)],[(0,2,1),(1,3,-1),(2,0,1),(3,1,1)],[(0,3,1),(1,2,1),(2,1,-1),(3,0,1)]]
    e=max(x.e for x in a)+max(x.e for x in b)+3
    def build(row):
        def fits(l,h,k):
            total=(Z,Z)
            for i,j,s in row:
                z=imul(a[i].at(k),b[j].at(k));total=iadd(total,z if s==1 else ineg(z))
            return contains(l,h,total)
        return Stream(e,fits)
    return tuple(build(row) for row in rows)

if __name__=='__main__':
    from fractions import Fraction as F
    from random import Random
    import mpmath as mp
    from golden_transcendental_strings import exp_i,pi_golden,log_i,sin_i
    mp.mp.dps=130
    def check(s,n,r):
        l,h=s.at(n);num,den=r.numerator,r.denominator
        assert le(mul(l,(den,0)),(num,0)) and le((num,0),mul(h,(den,0)))
        assert sub(h,l)==add(power(s.e-n),power(s.e-n))
    def check_real(s,n,r):
        l,h=s.at(n);v=lambda x:mp.mpf(x[0])+mp.mpf(x[1])*mp.phi
        assert v(l)<=r<=v(h),(s.e,n,v(l),r,v(h))
    rng=Random(600);count=0
    for _ in range(40):
        x=F(rng.randint(-60,60),rng.randint(1,45));y=F(rng.choice([i for i in range(-50,51) if i]),rng.randint(1,45))
        a=rational(x.numerator,x.denominator);b=rational(y.numerator,y.denominator)
        for s,r in [(plus(a,b),x+y),(minus(a,b),x-y),(times(a,b),x*y),(divide(a,b),x/y),(root(times(a,a)),abs(x))]:
            for n in (16,48,96):check(s,n,r);count+=1
    # Zero, cancellation, small denominator and non-square roots.
    check(root(exact(Z)),96,F(0));check(minus(exact(PHI),exact(PHI)),96,F(0))
    tiny=rational(1,2**80);check(divide(exact(ONE),tiny),200,F(2**80))
    for k in (2,3,5,17):
        s=root(exact((k,0)));l,h=s.at(160)
        assert sg(l)>=0 and le(mul(l,l),(k,0)) and le((k,0),mul(h,h))
    qc=0
    def hamilton(x,y):
        a,b,c,d=x;e,f,g,h=y
        return a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e
    for _ in range(20):
        x=[F(rng.randint(-8,8),rng.randint(1,9)) for _ in range(4)];y=[F(rng.randint(-8,8),rng.randint(1,9)) for _ in range(4)]
        a=[rational(v.numerator,v.denominator) for v in x];b=[rational(v.numerator,v.denominator) for v in y]
        for s,r in zip(qmul(a,b),hamilton(x,y)):
            for n in (32,96):check(s,n,r);qc+=1
    # Composed transcendental source values, independent high precision references.
    e=source(lambda b:exp_i(1,b),3);p=source(pi_golden,3);l=source(lambda b:log_i(2,b),0);s=source(lambda b:sin_i(F(7,3),b),0)
    for a,b in [(plus(e,p),mp.e+mp.pi),(times(e,p),mp.e*mp.pi),(divide(p,e),mp.pi/mp.e),(root(plus(e,p)),mp.sqrt(mp.e+mp.pi)),(divide(times(e,l),s),mp.e*mp.log(2)/mp.sin(mp.mpf(7)/3))]:check_real(a,160,b)
    a=[e,p,l,s];b=[p,s,e,l];refs=[mp.e,mp.pi,mp.log(2),mp.sin(mp.mpf(7)/3)];rr=[refs[1],refs[3],refs[0],refs[2]]
    for a,r in zip(qmul(a,b),hamilton(refs,rr)):check_real(a,160,r)
    for x in (F(0),F(1),F(-1),F(7,3),F(-7,3)):
        check_real(exponential(rational(x.numerator,x.denominator)),96,mp.exp(mp.mpf(x.numerator)/x.denominator))
    check_real(exponential(root(exact((2,0)))),96,mp.exp(mp.sqrt(2)))
    print('PASS: 6 native exponential checks (no external transcendental source)')
    print(f'PASS: {count} exact rational scalar enclosures; 7 edge/root checks; {qc} rational quaternion component enclosures; 9 transcendental composition reference checks')

"""Exact rational interval constructors and golden signed-digit carrier."""
from fractions import Fraction as F
from math import isqrt, factorial

# Golden field pairs (a,b) representing a+b*phi. Only exact comparisons.
def add(x,y): return (x[0]+y[0],x[1]+y[1])
def neg(x): return (-x[0],-x[1])
def mul(x,y):
    a,b=x;c,d=y
    return (a*c+b*d,a*d+b*c+b*d)
def sign(x):
    a,b=x; A=2*a+b; B=b
    if not B: return (A>0)-(A<0)
    if not A or (A>0)==(B>0): return (B>0)-(B<0)
    z=A*A-5*B*B
    return ((z>0)-(z<0))*((A>0)-(A<0))
def le(x,y): return sign(add(y,neg(x)))>=0

def golden_digits(oracle,N,scale):
    # x = original/scale. oracle(bits) encloses original, width <= 2^-bits.
    p=(0,0); w=(1,0); acc=(0,0); digs=[]; cache={}
    for n in range(1,N+1):
        w=mul(w,(-1,1)) # phi^-n
        bits=N+12
        while True:
            if bits not in cache: cache[bits]=oracle(bits)
            l,h=cache[bits]; l/=scale;h/=scale
            for d in (0,-1,1):
                q=add(p,(d*w[0],d*w[1]))
                if le(add(q,neg(w)),(l,0)) and le((h,0),add(q,w)):
                    break
            else:
                bits+=8;continue
            break
        p=q; digs.append(d); a,b=acc;acc=(b+d,a+b)
        assert mul(acc,w)==p
    return digs,p,w,acc

# Positive geometric-majorant power series, or alternating series.
# ratio(n) = u[n+1]/u[n]; cap(n) bounds all absolute future ratios after u[n+1].
def series(u,ratio,cap,bits):
    u=F(u);s=u;n=0;eps=F(1,2**bits)
    while True:
        v=u*ratio(n); q=cap(n+1)
        if q<1:
            tail=abs(v)/(1-q)
            if 2*tail<=eps:return s-tail,s+tail
        n+=1;u=v;s+=u

def exp_i(x,b):
    x=F(x);return series(1,lambda n:x/(n+1),lambda n:abs(x)/(n+1),b)
def sin_i(x,b):
    x=F(x);return series(x,lambda n:-x*x/((2*n+2)*(2*n+3)),lambda n:x*x/((2*n+2)*(2*n+3)),b)
def log_i(x,b):
    z=(F(x)-1)/(F(x)+1)
    return series(2*z,lambda n:z*z*F(2*n+1,2*n+3),lambda n:z*z,b)
def atan_i(x,b):
    x=F(x);return series(x,lambda n:-x*x*F(2*n+1,2*n+3),lambda n:x*x,b)
def sqrt_i(x,b):
    x=F(x); D=2**b; a=isqrt(x.numerator*D*D//x.denominator)
    return F(a,D),F(a+1,D)
def pi_golden(b):
    # phi = (1+sqrt5)/2; z=sqrt(3-phi)/phi; pi=5 atan z.
    t=b+12
    while True:
        sl,sh=sqrt_i(5,t); pl=(1+sl)/2;ph=(1+sh)/2
        zl=sqrt_i(3-ph,t)[0]/ph; zh=sqrt_i(3-pl,t)[1]/pl
        lo=5*atan_i(zl,t)[0];hi=5*atan_i(zh,t)[1]
        if hi-lo<=F(1,2**b):return lo,hi
        t+=8

def j0_i(x,b):
    z=F(x)**2/4
    return series(1,lambda n:-z/(n+1)**2,lambda n:z/(n+1)**2,b)
def k_norm(m,b):
    m=F(m);return series(1,lambda n:m*F(2*n+1,2*n+2)**2,lambda n:m,b)
def zeta3_i(b):
    # Apery series: (5/2) sum_{n>=1} (-1)^(n-1)/(n^3 C(2n,n)).
    # n here starts at zero, so mathematical index = n+1.
    return series(F(5,4),lambda n:-F((n+1)**3,2*(n+2)**2*(2*n+3)),lambda n:F(1,4),b)
def liouville_i(b):
    s=F(0);n=1;eps=F(1,2**b)
    while True:
        s+=F(1,10**factorial(n));n+=1
        tail=F(2,10**factorial(n))
        if tail<=eps:return s,s+tail

def flat_i(x,b):
    x=F(x);return (F(0),F(0)) if x==0 else exp_i(-1/(x*x),b)

if __name__=='__main__':
    import mpmath as mp
    mp.mp.dps=135
    def mf(x):return mp.mpf(x.numerator)/x.denominator
    def gp(x):return mp.mpf(x[0])+mp.mpf(x[1])*mp.phi
    refs=[('exp(1)',lambda b:exp_i(1,b),mp.e,4),('sin(7/3)',lambda b:sin_i(F(7,3),b),mp.sin(mp.mpf(7)/3),1),('log(2)',lambda b:log_i(2,b),mp.log(2),1),('golden pi',pi_golden,mp.pi,4),('Bessel J0(3)',lambda b:j0_i(3,b),mp.besselj(0,3),1),('normalized K(m=3/4)',lambda b:k_norm(F(3,4),b),2*mp.ellipk(mp.mpf(3)/4)/mp.pi,2),('zeta(3)',zeta3_i,mp.zeta(3),2),('Liouville',liouville_i,sum(mp.mpf(10)**(-factorial(n)) for n in range(1,7)),1),('flat exp(-4)',lambda b:flat_i(F(1,2),b),mp.exp(-4),1)]
    for name,oracle,ref,scale in refs:
        for bits in (32,80,160,256):
            lo,hi=oracle(bits);assert hi-lo<=F(1,2**bits)
            # independent numerical sanity check, not the proof of the rational bound
            assert mf(lo)-mp.mpf('1e-125')<=ref<=mf(hi)+mp.mpf('1e-125'),name
        digs,p,w,acc=golden_digits(oracle,160,scale)
        lo,hi=oracle(256);assert le(add(p,neg(w)),(lo/scale,0)) and le((hi/scale,0),add(p,w)),name
        assert abs(gp(p)*scale-ref)<=gp(w)*scale
        print(f'{name}: 4 interval checks; 160 golden digits; first 24: '+''.join({-1:'-',0:'0',1:'+'}[d] for d in digs[:24]))
    print('PASS: 36 rational enclosures; 1440 signed-digit updates; 9 final golden enclosure checks')

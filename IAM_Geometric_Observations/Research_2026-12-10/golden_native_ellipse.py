"""Native inverse angles and ellipse perimeter: exact ordered golden ring."""
from golden_stream_arithmetic import Z,ONE,add,sub,mul,neg,sg,le,power,KEY,Stream,exact,plus,minus,times,divide,iadd,imul,ineg,contains,rational
from golden_native_harmonic_log import scale
from golden_native_inverse_phase import root,arctangent,golden_pi

def clip(x,lo,hi):
    def fits(l,h,k):
        a,b=x.at(k);a=max(a,lo,key=KEY);b=min(b,hi,key=KEY)
        if not le(a,b):raise ValueError('domain')
        return contains(l,h,(a,b))
    return Stream(0,fits)

def arcsine(x,pi=None):
    x=clip(x,neg(ONE),ONE)
    z=clip(minus(exact(ONE),times(x,x)),Z,ONE)
    return scale(arctangent(divide(x,plus(exact(ONE),root(z))),pi),(2,0),1)

def arccosine(x,pi=None):
    pi=golden_pi() if pi is None else pi
    return scale(minus(divide(pi,exact((2,0))),arcsine(x,pi)),ONE,3)

class Grid:
    def __init__(self,p):self.w=power(-p);self.inv=power(p)
    def point(self,n):return mul((n,0),self.w)
    def floor(self,x):
        a,b=mul(x,self.inv);bound=abs(a)+2*abs(b)+1;l,h=-bound,bound
        while h-l>1:
            m=(l+h)//2
            if le((m,0),(a,b)):l=m
            else:h=m
        return l
    def rnd(self,iv):
        l=self.floor(iv[0]);h=self.floor(iv[1]);u=self.point(h)
        return self.point(l),u if u==iv[1] else self.point(h+1)
    def sum(self,a,b):return self.rnd(iadd(a,b))
    def diff(self,a,b):return self.sum(a,ineg(b))
    def prod(self,a,b):return self.rnd(imul(a,b))
    def half(self,a):return self.point(self.floor(a[0])//2),self.point((self.floor(a[1])+1)//2)
    def bracket(self,pred):
        l,h=0,1
        while pred(self.point(h)):h*=2
        while h-l>1:
            m=(l+h)//2
            if pred(self.point(m)):l=m
            else:h=m
        return self.point(l),self.point(h)
    def sqrt(self,a):
        assert sg(a[1])>=0
        return self.bracket(lambda t:le(mul(t,t),max(Z,a[0],key=KEY)))[0],self.bracket(lambda t:le(mul(t,t),a[1]))[1]
    def div_pos(self,a,b):
        assert sg(b[0])>0 and sg(a[0])>=0
        return self.bracket(lambda t:le(mul(t,b[1]),a[0]))[0],self.bracket(lambda t:le(mul(t,b[0]),a[1]))[1]

def perimeter_point(a,b,p,pi_iv):
    if not le(b,a):a,b=b,a
    assert sg(b)>=0 and le(a,ONE)
    simple=(mul((4,0),a),mul((4,0),add(a,b)))
    if sg(b)==0:return simple
    g=Grid(p);A=g.rnd((a,a));B=g.rnd((b,b))
    W=g.half(g.sum(g.prod(A,A),g.prod(B,B)))
    for n in range(1,2*p.bit_length()+16):
        d=g.diff(A,B);d=(max(d[0],Z,key=KEY),max(d[1],Z,key=KEY))
        c=g.half(d);w=(2**(n-1),0)
        W=g.diff(W,g.prod(g.prod(c,c),(w,w)))
        A,B=g.half(g.sum(A,B)),g.sqrt(g.prod(A,B))
        gap=max(Z,sub(A[1],B[0]),key=KEY);tail=mul(w,mul(gap,gap))
        if le(tail,power(-(p//2))):break
    if sg(B[0])<=0:return simple
    low=max(Z,sub(W[0],tail),key=KEY);high=max(Z,W[1],key=KEY)
    R=g.div_pos((low,high),(B[0],A[1]))
    out=g.prod(g.prod(R,pi_iv),((2,0),(2,0)))
    out=(max(simple[0],out[0],key=KEY),min(simple[1],out[1],key=KEY));assert le(*out)
    return out

def ellipse_perimeter(a,b,pi=None):
    pi=golden_pi() if pi is None else pi
    e=max(a.e,b.e);unit=power(-e);A=clip(scale(a,unit,0),Z,ONE);B=clip(scale(b,unit,0),Z,ONE)
    cache={}
    def fits(l,h,k):
        if k not in cache:
            aa,ab=A.at(k+12);ba,bb=B.at(k+12)
            aa=max(Z,aa,key=KEY);ab=min(ONE,ab,key=KEY);ba=max(Z,ba,key=KEY);bb=min(ONE,bb,key=KEY)
            p=2*k+32;P=pi.at(p+8)
            cache[k]=(perimeter_point(aa,ba,p,P)[0],perimeter_point(ab,bb,p,P)[1])
        return contains(l,h,cache[k])
    return scale(Stream(4,fits),power(e),e+4)

def elliptic_e(m,pi=None):
    m=clip(m,Z,ONE);b=root(clip(minus(exact(ONE),m),Z,ONE))
    return divide(ellipse_perimeter(exact(ONE),b,pi),exact((4,0)))

if __name__=='__main__':
    import mpmath as mp
    mp.mp.dps=100
    def gp(p):return mp.mpf(p[0])+mp.mpf(p[1])*mp.phi
    def check(s,r,n):
        l,h=s.at(n);assert gp(l)<=r<=gp(h),(n,gp(l),r,gp(h));assert sub(h,l)==mul((2,0),power(s.e-n))
    pi=golden_pi();count=0
    for a,b in [(-1,1),(1,1),(0,1),(-1,2),(1,3),(999,1000),(-999,1000)]:
        s=rational(a,b);r=mp.mpf(a)/b;u=arcsine(s,pi);v=arccosine(s,pi)
        for n in (24,64):check(u,mp.asin(r),n);check(v,mp.acos(r),n);count+=2
    print('inverse angle enclosures:',count,flush=True)
    count=0
    for a,num,den in [(1,1,1),(5,3,1),(3,5,1),(1,0,1),(0,0,1),(1,1,2**20),(8,1,1)]:
        s=ellipse_perimeter(exact((a,0)),rational(num,den),pi)
        A=max(mp.mpf(a),mp.mpf(num)/den);B=min(mp.mpf(a),mp.mpf(num)/den)
        ref=4*A*mp.ellipe(1-(B/A)**2) if A else mp.mpf(0)
        for n in (24,64):check(s,ref,n);count+=1
    print('ellipse perimeter enclosures:',count,flush=True)
    count=0
    for a,b in [(0,1),(1,4),(3,4),(1,1),(999,1000)]:
        s=elliptic_e(rational(a,b),pi)
        for n in (24,64):check(s,mp.ellipe(mp.mpf(a)/b),n);count+=1
    print('elliptic E enclosures:',count,flush=True)

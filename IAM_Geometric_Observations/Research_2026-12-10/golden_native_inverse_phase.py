"""Native inverse-angle Strings, golden pi, and H5/H6 phase recovery."""
from golden_stream_arithmetic import (Z, ONE, PHI, INV, add, neg, sub, mul, sg, le,
    power, KEY, contains, Stream, exact, plus, minus, times, divide, iadd, imul, ineg)
from golden_native_harmonic_log import scale, sine_cosine

# Square-root predicate, identical to checkpoint II's real-domain predicate.
def root(a):
    def fits(l,h,k):
        A=a.at(k)
        if sg(A[1])<0:raise ValueError('negative radicand')
        return (sg(l)<=0 or le(mul(l,l),A[0])) and sg(h)>=0 and le(A[1],mul(h,h))
    return Stream((a.e+1)//2,fits)

def atan_small(a):
    # |x|<=phi^-1; H_n/D_n = sum_{j=0}^n (-1)^j x^(2j+1)/(2j+1).
    def numerator(x,n):
        P=H=x;D=1; xx=neg(mul(x,x))
        for j in range(1,n+1):
            P=mul(P,xx);H=add(mul((2*j+1,0),H),mul((D,0),P));D*=2*j+1
        return H,(D,0)
    def fits(l,h,k):
        a0,b0=a.at(k);u=max(a0,neg(INV),key=KEY);v=min(b0,INV,key=KEY)
        if not le(u,v):raise ValueError('atan_small domain')
        n=(k+1)//2;w=power(-2*n-3)
        A,D=numerator(u,n);B,E=numerator(v,n)
        return le(mul(l,D),sub(A,mul(D,w))) and le(add(B,mul(E,w)),mul(h,E))
    return Stream(0,fits)

def golden_pi():
    # tan(pi/10)^2=(2-phi)/(2+phi), exact pentagonal half-angle.
    t=root(divide(exact(sub((2,0),PHI)),exact(add((2,0),PHI))))
    return scale(atan_small(t),(10,0),3)

def arctangent(x,pi=None):
    # Overlapping charts avoid an exact equality test at either seam or zero.
    k=0
    while True:
        a,b=x.at(k)
        if le(neg(INV),a) and le(b,INV):return atan_small(x)
        for s,l,h in ((1,a,b),(-1,neg(b),neg(a))):
            if le(power(-2),l) and le(h,power(2)):chart=1;break
            if le(PHI,l):chart=2;break
        else:k+=8;continue
        break
    y=x if s==1 else scale(x,(-1,0),x.e)
    pi=golden_pi() if pi is None else pi
    if chart==1:
        t=divide(minus(y,exact(ONE)),plus(y,exact(ONE)))
        r=plus(divide(pi,exact((4,0))),atan_small(t))
    else:
        r=minus(divide(pi,exact((2,0))),atan_small(divide(exact(ONE),y)))
    return scale(r,(s,0),1)  # |atan|<pi/2<phi

def unit_angle(w,vnorm,pi=None):
    # Unit quaternion, w>-1, vnorm>=0. Identity is valid including w=1.
    return scale(arctangent(divide(vnorm,plus(exact(ONE),w)),pi),(2,0),3)

def unit_log(w,v,pi=None):
    # Non-real unit quaternion only. At identity return zero separately;
    # at -1 the axis is not uniquely determined. No exact-zero oracle.
    z=exact(Z)
    for a in v:z=plus(z,times(a,a))
    r=root(z);angle=unit_angle(w,r,pi);s=divide(angle,r)
    return tuple(times(a,s) for a in v)

# Hamilton rows, kept explicit to fix handedness in both arithmetic paths.
ROWS=(((0,0,1),(1,1,-1),(2,2,-1),(3,3,-1)),
      ((0,1,1),(1,0,1),(2,3,1),(3,2,-1)),
      ((0,2,1),(1,3,-1),(2,0,1),(3,1,1)),
      ((0,3,1),(1,2,1),(2,1,-1),(3,0,1)))
def doubled_product(a,b):
    out=[]
    for row in ROWS:
        t=Z
        for i,j,s in row:
            p=mul(a[i],b[j]);t=add(t,p if s==1 else neg(p))
        assert not (t[0]%2 or t[1]%2)
        out.append((t[0]//2,t[1]//2))
    return tuple(out)
def interval_product(a,b):
    out=[]
    for row in ROWS:
        t=(Z,Z)
        for i,j,s in row:
            p=imul(a[i],b[j]);t=iadd(t,p if s==1 else ineg(p))
        out.append(t)
    return tuple(out)
def vertices():
    from itertools import permutations,product
    V=set()
    for i in range(4):
        for s in (-2,2):V.add(tuple((s,0) if j==i else Z for j in range(4)))
    V.update(tuple((s,0) for s in x) for x in product((-1,1),repeat=4))
    base=(Z,ONE,PHI,INV)
    for p in permutations(range(4)):
        if sum(p[i]>p[j] for i in range(4) for j in range(i+1,4))%2:continue
        for signs in product((-1,1),repeat=3):
            q=(Z,*[mul((s,0),t) for s,t in zip(signs,base[1:])]);V.add(tuple(q[i] for i in p))
    assert len(V)==120
    for q in V:
        t=Z
        for a in q:t=add(t,mul(a,a))
        assert t==(4,0)
    return V

if __name__=='__main__':
    import mpmath as mp
    mp.mp.dps=100
    def gp(p):return mp.mpf(p[0])+mp.mpf(p[1])*mp.phi
    def check(s,r,n):
        a,b=s.at(n);assert gp(a)<=r<=gp(b),(s.e,n,gp(a),r,gp(b))
        assert sub(b,a)==mul((2,0),power(s.e-n))
    pi=golden_pi()
    for n in (24,64,96):check(pi,mp.pi,n)
    print('golden pi enclosures: 3',flush=True)
    count=0
    for x in [Z,ONE,neg(ONE),INV,neg(INV),PHI,neg(PHI),power(2),(17,0),(-17,0),power(-30),power(30)]:
        s=arctangent(exact(x),pi)
        for n in (24,64):check(s,mp.atan(gp(x)),n);count+=1
    print('atan enclosures:',count,flush=True)
    # Native generator angles derived from exact doubled coordinates.
    count=0
    for w2,v2,angle_ref in [(neg(PHI),[Z,ONE,INV],4*mp.pi/5),(ONE,[ONE,ONE,ONE],mp.pi/3)]:
        w=divide(exact(w2),exact((2,0)));v=[divide(exact(a),exact((2,0))) for a in v2]
        z=Z
        for a in v2:z=add(z,mul(a,a))
        assert add(mul(w2,w2),z)==(4,0)
        r=divide(root(exact(z)),exact((2,0)));angle=unit_angle(w,r,pi)
        for n in (24,64):check(angle,angle_ref,n);count+=1
        S,C=sine_cosine(angle);check(C,gp(w2)/2,48);count+=1
        for a,b in zip(v,v2):check(times(S,divide(a,r)),gp(b)/2,48);count+=1
    print('H5/H6 angle and reconstructed component enclosures:',count,flush=True)
    V=vertices();I=((2,0),Z,Z,Z)
    g5=(neg(PHI),Z,ONE,INV);g6=(ONE,ONE,ONE,ONE)
    assert g5 in V and g6 in V
    tables=[];generator_count=0;log_count=0
    for g,order in [(g5,5),(g6,6)]:
        w=divide(exact(g[0]),exact((2,0)));v=[divide(exact(a),exact((2,0))) for a in g[1:]]
        z=Z
        for a in g[1:]:z=add(z,mul(a,a))
        r=divide(root(exact(z)),exact((2,0)));angle=unit_angle(w,r,pi)
        alpha=mp.acos(gp(g[0])/2)
        for a,t in zip(unit_log(w,v,pi),g[1:]):
            check(a,alpha*gp(t)/mp.sqrt(gp(z)),48);log_count+=1
        axes=[divide(a,r) for a in v];ref=I;exact_table=[];continuous_table=[]
        for j in range(order):
            s,c=sine_cosine(scale(angle,(j,0),7))
            ivs=tuple(a.at(48) for a in (c,*[times(s,b) for b in axes]))
            for iv,t in zip(ivs,ref):
                assert le(mul((2,0),iv[0]),t) and le(t,mul((2,0),iv[1]))
                generator_count+=1
            exact_table.append(ref);continuous_table.append(ivs)
            ref=doubled_product(ref,g)
        assert ref==I
        tables.append((exact_table,continuous_table))
    print('unit quaternion logarithm components:',log_count,flush=True)
    print('generator power component enclosures:',generator_count,flush=True)
    (L,LI),(R,RI)=tables;count=0
    for q in V:
        seen=set();qiv=tuple((a,a) for a in q)
        for n in range(30):
            ref=doubled_product(doubled_product(L[n%5],q),R[n%6]);assert ref in V
            assert ref not in seen;seen.add(ref)
            if n==15:assert ref==tuple(neg(a) for a in q)
            iv=interval_product(interval_product(LI[n%5],qiv),RI[n%6])
            for (a,b),t in zip(iv,ref):assert le(a,t) and le(t,b);count+=1
        assert doubled_product(doubled_product(L[30%5],q),R[30%6])==q
    print('native carrier phase component enclosures:',count,flush=True)

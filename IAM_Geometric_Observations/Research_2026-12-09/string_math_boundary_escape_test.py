from math import comb
from random import Random
from itertools import groupby

def sg(x):return (x>0)-(x<0)
def val(c,n):return sum(v*comb(n,j) for j,v in enumerate(c) if j<=n)
def trim(c):
 while len(c)>1 and not c[-1]:c=c[:-1]
 return c

def runs(c,N):
 c=trim(c)
 if not N or len(c)==1:return [(0,N,sg(c[0]))]
 # all levels use same horizon N; for level above consume only 0..N-1
 prev=[(0,N,sg(c[-1]))]
 for j in range(len(c)-2,-1,-1):
  p=c[j:]; out=[]
  def append(a,b,s):
   if a>b:return
   if out and a<=out[-1][1]:a=out[-1][1]+1
   if a>b:return
   if out and out[-1][2]==s and out[-1][1]+1==a:out[-1]=(out[-1][0],b,s)
   else:out.append((a,b,s))
  for a,b,s in prev:
   if a>=N:break
   b=min(b+1,N)
   if s==0:append(a,b,sg(val(p,a)));continue
   # s*p nondecreasing; find >=0 and >0 boundaries
   def first(strict):
    lo,hi=a,b+1
    while lo<hi:
     m=(lo+hi)//2; z=s*val(p,m)
     if z>0 or (not strict and z==0):hi=m
     else:lo=m+1
    return lo
   l=first(False);r=first(True)
   append(a,l-1,-s);append(l,r-1,0);append(r,b,s)
  prev=out
 return prev

def brute(c,N):
 out=[]
 for s,g in groupby(range(N+1),lambda n:sg(val(c,n))):
  v=list(g);out.append((v[0],v[-1],s))
 return out
rng=Random(600)
count=0;tails=0
for _ in range(3000):
 c=trim([rng.randrange(-40,41) for i in range(rng.randrange(1,13))]);N=rng.randrange(0,180)
 assert runs(c,N)==brute(c,N),(c,N,runs(c,N),brute(c,N));count+=1
 d=len(c)-1
 if d:
  S=sum(map(abs,c[:-1])); den=abs(c[-1]); bound=2*d+(2*d*S+den-1)//den
  assert all(sg(val(c,bound+i))==sg(c[-1]) for i in range(25));tails+=1
# use Newton coeff for (n-A)^2 and 1-(n-A)^2
for k in [32,128,256,512,1024]:
 A=2**k
 c=[1-A*A,2*A-1,-2]
 rr=runs(c,2*A)
 assert rr==[(0,A-2,-1),(A-1,A-1,0),(A,A,1),(A+1,A+1,0),(A+2,2*A,-1)]
 print('delayed isolated escape:',k,'bits exponent, five sign runs verified')
print('random exact comparisons',count,'tail bounds',tails)

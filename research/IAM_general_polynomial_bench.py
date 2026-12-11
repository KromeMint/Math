"""General-purpose exact polynomial trajectory benchmark (not hardware)."""
from random import Random
from time import perf_counter
from statistics import median
import json

def add(a,b): return (a[0]+b[0],a[1]+b[1])
def sub(a,b): return (a[0]-b[0],a[1]-b[1])
def evaluate(a,k):
    z=(0,0)
    for u,v in reversed(a): z=(z[0]*k+u,z[1]*k+v)
    return z

def init(a):
    v=[evaluate(a,k) for k in range(len(a))]; c=[]
    while v:
        c.append(v[0]); v=[sub(b,a) for a,b in zip(v,v[1:])]
    return c

def advance(c,n):
    c=c[:]; out=[]
    for _ in range(n):
        out.append(c[0]); c=[add(a,b) for a,b in zip(c,c[1:])]+[c[-1]]
    return out,c

def run():
    r=Random(20261212); rows=[]; n=2000
    for bits in (32,128,512,2048):
        for degree in (2,8,24):
            a=[tuple(r.getrandbits(bits)*r.choice((-1,1)) for _ in range(2)) for _ in range(degree+1)]
            times=[[],[],[]]
            for _ in range(3):
                t=perf_counter(); baseline=[evaluate(a,k) for k in range(n)]; times[0].append(perf_counter()-t)
                t=perf_counter(); c=init(a); times[1].append(perf_counter()-t)
                t=perf_counter(); out,last=advance(c,n); times[2].append(perf_counter()-t)
                assert out==baseline
                for _ in range(n):
                    for k in range(degree-1,-1,-1): last[k]=sub(last[k],last[k+1])
                assert last==c
            b,i,s=map(median,times)
            rows.append(dict(bits=bits,degree=degree,points=n,repeats=3,horner_ms=round(b*1000,3),init_ms=round(i*1000,3),evolve_ms=round(s*1000,3),ratio=round(b/(i+s),3),max_output_bits=max(abs(x).bit_length() for q in out for x in q)))
    print(json.dumps(rows,indent=2))
if __name__=='__main__':run()

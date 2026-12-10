"""Exact 600-cell frame commutator census; standard library only.
Coordinates are doubled; multiplication divides the raw product by two.
This is finite-group geometry, not an IAM hardware timing model.
"""
from itertools import permutations, combinations, product
from collections import Counter

Z=(0,0)
def add(a,b): return a[0]+b[0],a[1]+b[1]
def neg(a): return -a[0],-a[1]
def mul(a,b): return a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]
def qm(a,b):
    table=((1,2,3,4),(2,-1,4,-3),(3,-4,-1,2),(4,3,-2,-1)); out=[Z]*4
    for i,j in product(range(4),repeat=2):
        k=table[i][j]; v=mul(a[i],b[j]); out[abs(k)-1]=add(out[abs(k)-1],v if k>0 else neg(v))
    assert all(x%2==0 for v in out for x in v)
    return tuple((x//2,y//2) for x,y in out)

def main():
    G=set()
    for i,s in product(range(4),(-2,2)): G.add(tuple((s,0) if j==i else Z for j in range(4)))
    for s in product((-1,1),repeat=4): G.add(tuple((x,0) for x in s))
    for p in permutations(range(4)):
        if sum(p[i]>p[j] for i in range(4) for j in range(i+1,4))%2: continue
        for s in product((-1,1),repeat=3):
            v=[Z]+[a if t==1 else neg(a) for a,t in zip(((1,0),(0,1),(-1,1)),s)]
            G.add(tuple(v[i] for i in p))
    G=sorted(G); assert len(G)==120; I=range(120); ix={g:i for i,g in enumerate(G)}
    e=ix[((2,0),Z,Z,Z)]; ne=ix[((-2,0),Z,Z,Z)]
    T=[[ix[qm(a,b)] for b in G] for a in G]; inv=[row.index(e) for row in T]
    def m(a,b): return T[a][b]
    def c(x,b): return m(m(inv[b],x),b)
    def comm(a,b): return m(m(m(inv[a],inv[b]),a),b)
    def power(a,n):
        x=e
        for _ in range(n): x=m(x,a)
        return x
    orders=[next(n for n in range(1,121) if power(a,n)==e) for a in I]
    def gen(gs):
        out={e}; todo=[e]
        while todo:
            a=todo.pop()
            for b in gs:
                x=m(a,b)
                if x not in out: out.add(x); todo.append(x)
        return frozenset(out)
    pure={i for i in I if G[i][0]==Z}
    blocks=sorted({gen([a,b]) for a,b in combinations(pure,2) if m(a,b)==m(ne,m(b,a))},key=lambda q:sorted(q))
    assert len(blocks)==5 and len(pure)==30 and all(len(q)==8 for q in blocks)
    lookup={q:i for i,q in enumerate(blocks)}
    A=[[lookup[frozenset(c(x,b) for x in q)] for q in blocks] for b in I]
    H=[{b for b in I if A[b][i]==i} for i in range(5)]
    B={(i,j):{b for b in pure if A[b][i]==j} for i,j in combinations(range(5),2)}
    f=ix[((-1,1),(-1,0),Z,(0,-1))]; assert orders[f]==5
    checks=Counter(); records=[]
    for i,Q in enumerate(blocks):
        h=H[i]; assert len(h)==24
        def tally(X,Y,label):
            checks[label]+=len(X)*len(Y)
            return Counter(comm(a,b) for a,b in product(X,Y))
        d1=tally(h,h,'H24_commutator_pairs'); d2=tally(Q,Q,'Q8_commutator_pairs')
        d3=tally({e,ne},{e,ne},'center_commutator_pairs'); lower=tally(Q,h,'mixed_order_commutator_pairs')
        assert set(d1)==Q and set(d2)=={e,ne} and set(d3)=={e} and set(lower)==Q
        returns=[]; locked=[]
        for step in (1,2):
            labels=[i]
            for _ in range(4): labels.append(A[power(f,step)][labels[-1]])
            edges=[tuple(sorted((a,b))) for a,b in zip(labels,labels[1:]+labels[:1])]
            counts=Counter()
            for word in product(*(sorted(B[k]) for k in edges)):
                x=e
                for b in word: x=m(x,b)
                assert A[x][i]==i; counts[x]+=1; checks['signed_fivefold_words']+=1
            assert set(counts)==h; returns.append(counts)
            ll=[]
            for b in sorted(B[edges[0]]):
                x=e
                for n in range(5): x=m(x,c(b,power(f,step*n)))
                assert x in h; ll.append(x); checks['locked_loops']+=1
            locked.append(ll)
        cross=Counter()
        for a,b in product(h,repeat=2):
            cross[comm(a,b)]+=returns[0][a]*returns[1][b]; checks['weighted_cross_pairs']+=1
        lockcross=tally(*locked,'locked_cross_pairs')
        assert set(cross)==Q and sum(cross.values())==6**10 and set(lockcross)<=Q
        def by_order(counts):
            out=Counter()
            for x,n in counts.items(): out[orders[x]]+=n
            return dict(sorted(out.items()))
        def mult(counts): return dict(sorted(Counter(counts.values()).items()))
        rec={'H24_comm':by_order(d1),'Q8_comm':by_order(d2),'mixed_comm':by_order(lower),
             'side_counts':mult(returns[0]),'diagonal_counts':mult(returns[1]),
             'cross_weighted':by_order(cross),'locked_cross':by_order(lockcross),'locked_distinct':len(lockcross)}
        records.append(rec); print('block',i,rec)
    assert all(r==records[0] for r in records)
    print('checks',dict(checks)); print('PASS')
if __name__=='__main__': main()

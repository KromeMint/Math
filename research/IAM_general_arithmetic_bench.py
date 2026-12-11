"""Independent general ring/property checks; no cryptographic workload."""
import json, random, time
from IAM_native_closed_icosian_strings import F, enc, dec, qm, explicit, J
from IAM_native_invariant_frame_strings import vertices, plus, sub, conj, sigma, mul, add, half, ZERO
r=random.Random(20261212); G=vertices(); out=[]
def randq(bits):return enc(tuple(tuple(r.getrandbits(bits)*r.choice((-1,1)) for _ in range(2)) for _ in F))
def norm(q):
    a=(0,0)
    for x in q:a=add(a,mul(x,x))
    return half(half(a))
for bits in (8,32,128,512,2048):
    t=time.perf_counter(); mx=0; count=128
    for i in range(count):
        a,b,c=[randq(bits) for _ in range(3)]; h=r.choice(G)
        ab=qm(a,b); assert ab==explicit(a,b)
        assert enc(dec(a))==a and enc(dec(ab))==ab
        assert qm(a,plus(b,c))==plus(ab,qm(a,c))
        assert qm(plus(a,b),c)==plus(qm(a,c),qm(b,c))
        assert norm(ab)==mul(norm(a),norm(b))
        assert norm(J(h,a))==norm(a)
        assert sigma(sigma(a))==a and conj(conj(a))==a
        assert qm(a,conj(a))==((2*norm(a)[0],2*norm(a)[1]),)+ZERO[1:]
        mx=max(mx,max(abs(v).bit_length() for pair in dec(ab) for v in pair))
    out.append({'bits':bits,'cases':count,'max_product_coefficient_bits':mx,'seconds':round(time.perf_counter()-t,4)})
print(json.dumps(out,indent=2))

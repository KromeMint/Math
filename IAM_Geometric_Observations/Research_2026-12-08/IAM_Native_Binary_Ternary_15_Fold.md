# IAM native binary/ternary signage and the double-double 15-fold
2026-12-08. Continuation of the signed reachability-diamond audit.

## Scope

The original native S selector, forward tick direction, and golden
scalar-band sewing are preserved. This checkpoint reconstructs the
signed 120-vertex phase geometry, distinct from the sign-blind
60-state B projection. No separate spinor flag or signed 40D contrast
gate is used in the native vertex replay. The relationship to the
h30 tick is an exact phase embedding, not a claim of identical
physical tick cadence. No normalization is used; all computations
use doubled golden quaternion coordinates.

## 1. The five h24 groups and the four h30 clocks

Write T(q)=G q H with the existing native convention

    G=(-phi + j + (phi-1) k)/2,
    H=(1+i+j+k)/2.

Then G^5=1, H^3=-1, H^6=1. T partitions the 120 vertices into four
30-cycles. Their order-15 antipodal return is T^15(q)=-q.

Reconstruct the five Q8 subgroups from the orthogonal pure axes and
let N_i be their order-24 normalizers. Conjugation on these five
subgroups is the even permutation action of 2I/{±1} (60 distinct
permutations). All 14,400 group products verify the action exactly.

G permutes the five labels in one 5-cycle, and H fixes two labels
and cycles the other three. Label the five subgroups in the direction
of G, from 0..4. Choose an ordering of H's two fixed labels (gauge).
For q, let (a,b) be the corresponding ordered pair of image labels
under conjugation by q, and d=b-a mod 5. Right multiplication by H
does not change this pair; left multiplication by G increments both
labels. Thus d is invariant along T, and d=1,2,3,4 selects exactly the
four h30 clocks, each size 30. Equivalently d in {+1,+2,-2,-1},
giving orientation and separation-magnitude binary distinctions.

These four labels also have a direct golden-metric read, independent
of the phase origin: the doubled-coordinate dot4(Im G, Im(q H q^-1))
on d=1,2,3,4 respectively equals phi-2,-phi,+phi,2-phi.
The sign is the opposite of signed d, and the magnitude reads its
near/far choice. The same rule works across all 120 vertices for the
stated ordering and reference.

For each d, select a base q_d with pair (0,d), with a consistent
ordered permutation of the remaining three labels. That chooses
the ternary origin, not a new variable. The remaining projective
possibilities are

    q ~ G^a q_d H^v,   v in Z/3.

An ordered pair has exactly three even permutations of the other
three letters. Each permutation lifts to two signed icosians. Let
n be the unique even residue modulo 30 with n mod 5=a, n mod 3=v.
The spin sign is the actual comparison of q with T^n(q_d),
q=(-1)^e T^n(q_d).

Exact native address (d,a,v,e) therefore has 4*5*3*2=120 cases.
T increments a,v and complements e, with d unchanged, tested for
every signed vertex. T^6=G-left, T^25=H-right, T^10=H^4-right
(order 3), T^15=-1. The address is a mixed-residue read from the
existing signed vertex, not independently written storage cells.

## 2. 15 orthogonal-axis octets and five ternary grades

Select a standard quaternion reference Q8=⟨i,j,k⟩ and N=N(Q8) of
order 24 containing H. N/Q8 has order three; H cycles i->j->k->i
by conjugation. The decomposition of every h24 as Q8⋊C3 was
verified (C3 generator h^2 for an order-six h).

There are fifteen right cosets Q8 q, each of size eight, and
five right cosets N q, each containing three octets. A coset N q
corresponds bijectively to the actual conjugated subgroup q^-1 N q
among the five native h24 subgroups. Distinguish these disjoint
cosets from the overlapping subgroups themselves.

In the B embedding below, the octet Q8 q is exactly the set sharing
the unsigned equatorial P axis q^-1 (-i) q. It contains four B phases,
two signed P directions with four vertices each, and the four
antipodal pairs. The ternary group grade labels the three mutually
orthogonal axes in q^-1 Q8 q. All five grades and fifteen octets
were verified. Acting by H on the left cycles the three octets.
The h30 clock chart and octet chart are not identical: nine octets
contain two vertices from each of the four h30 clocks, six octets
contain four vertices from each of two clocks. Both charts recover
the same signed geometry.

Counts: 4*15*2=15*4*2=5*24=10*12=120.

## 3. Mixed binary/ternary arithmetic

In the chosen h24 let the local word be

    j^a k^b (-1)^c H^t,  a,b,c in Z/2, t in {0,1,2}.

All 24 unique words are the actual subgroup elements. The three
binary digits are Q8 (projective double-double plus central spin),
not a Boolean direct product under multiplication. The ternary
digit acts on the first two binary digits. Conjugation by H applies
R(a,b)=(b,a xor b), order three, to the word j^a k^b without a sign
on these chosen representatives. For multiplying x=(a,b,c,t) by
y=(d,e,f,v), first compute (d',e')=R^t(d,e). The product is

    (a xor d', b xor e',
     c+f+a*d'+b*e'+b*d'+floor((t+v)/3) mod 2,
     (t+v) mod 3).

The central carry comes from j²=k²=H³=-1 and k j=-j k.
All 576 products of these actual words agree with native quaternion
multiplication.

The ten h12 subgroups are the normalizers of the ten C6 groups,
equivalently stabilizers of unordered pairs of h24 labels. The
C6 itself is the ordered-pair stabilizer and the intersection of
the two h24 normalizers. Each h12 is generated by h,u with
h³=u²=-1, u h u^-1=h^-1. Thus a native word h^(r+3c) u^b
has ternary r plus binary c,b. Given x=(r,c,b), y=(s,d,e),
let m=r+3c+(-1)^b (s+3d)+3be mod 6. Their product is
(m mod 3, floor(m/3), b xor e). All 1,440 h12 product
checks pass. Each seam pure axis belongs to exactly one h24
and two h12 subgroups, the latter encode two possible pair references.

The result table includes exact bijections among h30 address,
h24 coset/word address (5*3*2*2*2), and h12 coset/word address
(10*3*2*2). Section representatives are explicitly recorded.
All 120 actual signed vertices reconstruct through both charts,
and negating q complements just the central binary digit.

## 4. Native B-phase embedding and fixed seam operators

Choose g_ref=-conj(G^4) (positive real part phi/2) and the unique
B reference with clock g_ref and P_ref in standard Q8. Its P_ref=-i.
Use

    B(q)=Ad_(q^-1)(B_ref).

B(q)=B(-q), every B phase has exactly those two preimages. The
clock step obeys

    T^9(q)=conj(g_ref) q,
    B(T^9(q))=S²(B(q)),

all 120 cases. This is one concrete algebraic embedding of the
matched B step into the h30 cycle. It uses nine forward h30 steps
and is NOT a statement that the physical carrier necessarily has
nine underlying ticks per matched block. B still advances by its
original S², and all scalar band relations are unchanged.

For the positive P-area seam lift ell(s,z) from the last checkpoint,
define seam orientation classes I,II by g_s dot g_z=phi/2,1/2.
In the reference above the entire set of 120 directed seams lifts
to just two fixed left-multiplications:

    L_I(q)=j q,
    L_II(q)=k q.

Specifically, B(L_j q)=z and L_j q=q ell(s,z)^-1. This is valid
at all 120 signed q, both seam choices, 240 exact identities.
In actual quaternion coordinates

    j (w,x,y,z)=(-y,z,w,-x)
    k (w,x,y,z)=(-z,-y,x,w).

These are native sign-and-wire operations on golden component pairs.
Both square to central -1 and anticommute. The same signed seam
applied twice yields -q without an extra sign register, and the
two operations generate the eight vertices of every octet.
The alternative four covariant choices from the last audit
correspond to replacing j,k by independently negated j,k;
same projective seam, same order-four operation. The positive
alignment convention chooses the displayed signs.

## 5. Exact signed reachability replay without signed contrast gate

Replay all 720 earliest signed diamond witnesses from the
previous audit (4 lifts * 5 start phases * 6 sources * 6 destinations).
Rather than propagating a new spinor bit, keep the actual 120-vertex
icosian q. At an eligible seam use the actual fixed j/k multiplication
with the previously chosen orbit signs. Then apply the positive
native T^9 phase embedding. Every B arrival matches original
selector and the original contact eligibility. The scalar band
increments are unchanged at each matched block. All 12,058 route
block checks pass.

For all 720 diamonds the two endpoint q are opposite signed vertices:
same projective B state, same (d,a,v) h30 read, opposite e. They
necessarily share elapsed matched block count and scalar band.
Native signed quaternion coordinates separate all endpoint pairs
mod 3, mod 11, and mod 2^32-5. All 720 mod-2 controls collapse.
There is no appended spinor register, and the replay does not apply
the candidate signed 40D coefficient gate from the earlier turn.
This is a native icosian vertex lift and an actual exact residue read.

## 6. The missing piece is the 40D information readout

An important negative control: unchanged B phase and signed
root-continuation tables return their signed root after 5 matched
blocks (S^10), while T^45 sends q to -q. All 240 tests (120 signed
q times 2 root polarities) return the original root vector.
Therefore the original fixed root polarity is not the h30 spin
sign. The projective 40D reduction and its K transfer cannot alone
distinguish the two. It would be incorrect to claim the old kernel
already transports the extra spinor sign.

The carrier q itself can transport it natively: the route memory
is already in the full vertex geometry and appears under actual
signed coordinate reads. The next implementation must couple
the *existing signed quaternion information*, rather than conflate
root polarity with spinor sign or append a synthetic bit. In
particular, preserving the scalar fold, independent direct/folded
payload streams and their comparative recovery is an open target
for that implementation. No extra capacity or physical timing claim
about the full 40D payload has been concluded here.

## 7. Reproduction and census

Run `python audit_native_signage.py` with Python 3, numpy, sympy.
The archive includes the independently reconstructed geometry,
the previous exact diamond witnesses, this complete mixed-radix
audit, output address table and log. No repository publication.

All exact checks passed:
- 14,400 H24 permutation products;
- 10 H12 pair normalizers, 5 H24/Q8/ternary decompositions;
- 120 signed h30 addresses, 120 native factor checks;
  120 independent golden metric double-double reads;
- 576 compact H24 products, 1,440 compact H12 products;
- 120 cross-chart reconstructions;
- 120 h30-to-B embedding checks, 240 fixed native seam checks;
- 15 octets, 5 ternary cycles, 120 signed wire checks;
- 12,058 actual route blocks, 720 signed endpoint diamonds,
  2,880 native residue reads (including mod-2 negative control);
- 240 signed-root polarity negative controls.

See JSON for measured runtime (about 1.72 seconds) excluding
the earlier phase reconstruction.

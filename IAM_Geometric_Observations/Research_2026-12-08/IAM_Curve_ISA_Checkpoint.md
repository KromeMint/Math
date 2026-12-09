# IAM exact curve geometry: native incidence compiler
2026-12-08 — continuation of the curve/area thread, not the factorization branch.

## Recovered starting point

The preceding research established exact polynomial and harmonic area operators,
golden prime-field geometry, and six-seed incidence arithmetic. The recovered
seed mapping is: zero at the diameter intersection (nodes 1–120), unit node 120,
negative unit node 1, orthogonal units nodes 75 and 46, and the intersection of
chord 108–119 with diameter 1–120 giving phi/2. This prototype uses their
reported plane coordinates as the starting axioms. It does not rederive the node
numbering or modify any repository.

## Incidence architecture

All arithmetic values are homogeneous points [a:0:1] in a projective plane
over Q(phi) or a finite field realization, with phi^2=phi+1. New lines are joins
of two points; new points are intersections (meets) of two lines. Both are the
homogeneous cross-product operation. The compiler records SEED, JOIN and MEET
instructions. The inverse and forward-direction diagonal points at infinity
are obtained as intersections of parallel lines from the four axial seed nodes.
Horizontal and vertical directions follow by intersecting the resulting line at
infinity with the coordinate axes.

Here are the costs for already-constructed scalar operands:
| Operation | JOIN | MEET |
|---|---:|---:|
| Addition | 4 | 3 |
| Negation | 2 | 2 |
| Subtraction | 6 | 5 |
| Multiplication | 5 | 4 |
| Division (nonzero divisor) | 5 | 4 |

The new multiplication/division gadgets are smaller than the previously
reported 7 joins + 5 meets each. These are software projective-incidence
operation counts, not FPGA cycle or gate counts. Scalar literals are compiled
into operations from 0, 1, -1 and phi/2; integers use binary doubling and
addition. Phi is made by doubling phi/2.

## Exact curve-area compiler

For polynomial parametric curves x(t)=sum_i a_i t^i, y(t)=sum_j b_j t^j,
the oriented area contribution between t=l and t=r is

    B = 1/2 sum_(i+j>0) (j-i) a_i b_j (r^(i+j)-l^(i+j))/(i+j).

The compiler constructs this expression through its JOIN and MEET instructions,
starting with curve coefficients, and compares the answer with an independent
direct derivative-convolution and termwise integration oracle.

For closed polygons it compiles 1/2 sum (x_i y_(i+1)-y_i x_(i+1)).

Example: x=t-t^2, y=phi(t^2-t^3), for t in [0,1]. Both endpoints are zero.
Exact signed area: phi/60, golden pair (0,1/60).
This unoptimized example used 598 joins and 472 meets including seed setup
and construction of literals. The instruction list contains an additional six
seed entries (1076 total entries). Optimizations (constant folding, CSE,
finite-difference propagation, reusable local incidence subgraphs) remain open.

For an open curve B is its oriented integral contribution, not automatically
the geometric unsigned area. Closing it by an explicit segment adds that
segment's contribution. Noncontinuous pieces require an explicit closure rule.
General transcendental or arbitrary black-box curves are not proved exactly
integrable. An ellipse's algebraic bivector coefficient can be constructed,
but pi is not in Q(phi).

## Finite-field and bounded chord tests

The test covers Q(phi) and 15 field realizations across p=11,13,17,19,23,29,
31,37,41,43. Split primes are tested at both roots individually; the full
split algebra has zero divisors and is not treated as a field. Inert primes
use the quadratic field. Characteristic 5 (ramified) and small primes at
which required integration denominators vanish were not included.

| Test | Passes |
|---|---:|
| Arithmetic gadgets | 523/523 |
| Closed polynomial curves | 50/50 |
| Open polynomial curves | 50/50 |
| Closed polygons | 64/64 |
| Bounded Euclidean chord steps | 256/256 |
| Prime-field projective reciprocal clock positions | 790/790 |

Aggregate compiler operations for arithmetic/curve/polygon tests:
90,190 joins, 70,795 meets. Wall time 1.2997555 seconds, host software.
The clock is separate and not included in those aggregate compiler counts.

The reciprocal ladder uses C=(-1/2,1/2) and D=(1/2,-1/2).
Starting from X_n=[1:0:n], intersect the line X_n C with the y-axis to
get Y_(n+2)=[0:1:n+2]. Intersect Y_(n+2) D with the x-axis to get
X_(n+4). The Euclidean tests verified every intersection lies within
both finite segments, with starting t=1 and t=1/2, 128 moves each.

Modulo odd prime p, n->n+2 cycles through all p denominator positions.
The complete alternating-axis register returns after 2p moves (not p),
including its point at infinity. The projective clock is a finite-field
incidence result; finite fields do not have a Euclidean segment ordering.

## Bounded-only distinction

Strictly bounded finite chords are not identical to general projective
join/intersection operations. Intersecting finite segments with endpoints
in a fixed convex hull cannot escape that convex hull. Thus arbitrary
unbounded literal affine scalar coordinates cannot be constructed by such a
rule. This is not an obstruction to representing scalars projectively or via
bounded reciprocal registers. The ladder proves indefinitely many nested
reciprocal positions and the tested prime-field closure. It does not prove
a complete arithmetic implementation using bounded segments only. The
next experiment should design a bounded encoding and show its closure under
all four arithmetic operators without relying on points at infinity.

## Reproduction

Python 3.12; standard library only. In the archive run:
    python iam_curve_isa.py

The script generates the JSON results. The supplied run log and result JSON
record the completed run. No factorization code/data is included.

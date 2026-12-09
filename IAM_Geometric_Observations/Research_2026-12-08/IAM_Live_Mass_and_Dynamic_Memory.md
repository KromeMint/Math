# IAM — Live mass memory injection and dynamic arithmetic
2026-12-08. Continuation of the signed quaternion payload coupling.

## 1. Runtime boundary

Six resident pentlets carry only their current 40 evolving coefficients,
their current projective native phase, and one common elapsed matched-block
index. The phase advances only by the original S² selector, with the
existing signed raw quaternion seam operations. No address-to-payload
lookup, replicated initial payload, signed-vertex side register, origin
ID list, prior-state buffer, route log, or external payload RAM is used.
Software represents the current live coefficients in host memory and uses
fixed geometry coefficients and temporary generated operator matrices.
This is a memory-in-carrier simulation, not proof of RAM-free hardware.

For this experiment designate the folded 20-coordinate stream as bulk
mass memory and the direct 20-coordinate stream as dynamic arithmetic.
Reserve one existing folded coefficient (20) for a native identity key,
plane index + 1. The other 19 folded coordinates carry independent values.
Totals: 114 bulk words, 120 dynamic words, 6 in-carrier keys, 240
coefficient slots. The role assignment is chosen for the experiment,
not asserted to be uniquely mandated by the physical model.

## 2. Evolving injection/read duality

Write D=diag(L tensor U,L tensor V_B), with the original integral block
operator; F_q denotes the unimodular signed quaternion chart on all five
contrasts. At elapsed matched block t,

    Y_t = F_q D^t Z.

Z is the logical memory state, not a stored decoded array. A write
increment at logical address a is

    Y_t <- Y_t + F_q D^t e_a delta,

and read at a is

    read_a = e_a^T D^(-t) F_q^-1 Y_t.

The dual product of read row a and injection column b equals delta_ab.
Integer unimodularity gives these identities over arbitrary residue
rings. Additive writes at independent addresses commute and do not
interfere. Replacement reads one old scalar, inserts new-old.
Same-address additions superimpose, so overlapping increments cannot
be separated into their original sources; this collision was tested.

Generate the powers on demand from the small native factors L,U,V_B
and their integral inverses by repeated squaring. There is no stored
time-address-to-data mapping. Operator generation uses small matrix
arithmetic; payload operations use signed binary shifts and adds.
A read is a scalar contraction, and an injection is a rank-one
outer product, neither requiring a complete decoded 40-word memory
array. The inverse factor is a read coordinate operation, not a
backward elapsed tick.

With canonical projective chart c(s), current data satisfy

    Y_t = epsilon F_c(s) D^t Z, epsilon in {+1,-1}.

Reading logical coefficient 20 without a polarity correction gives
+/-(plane index+1). Sign and magnitude are obtained from the actual live
coefficient. They resolve the chart at the instant of each operation.
This key occupies an existing word; it is not independent origin
metadata or a propagated sign flag. A requested key is located by
reading the actual six resident markers, not by consulting a position
table. The one-word signed key codec uses integers or modulus >12;
the other address dualities themselves do not require this restriction.

The original raw tick and hop preserve logical Z (including the
key) except for intentional increments. Only signed coefficients
and projected phase participate in arithmetic transport.

## 3. Active computation with stored mass information

Start with the six keys and no other payload. Run native prograde
ticks and eligible swaps during a warm-up, then inject one mass word
per resident per active block, first covering 19 addresses and then
overwriting selected addresses. Five arithmetic channels read two
mass words, subtract them, and add fresh external input. For each of
four successive inclusive string layers, take the current value A_j,
inject the scalar carry v, then pass A_j+v to the next layer.
This requires one working scalar per active channel at a time, not
a historical input or accumulator array.

Stimuli are generated deterministically as needed. Live arithmetic
uses actual selective mass reads, not regenerated fixture values.
The independent final checker regenerates external stimuli only
after the corresponding live computation. For a string level r,
its independent closed-form expected result is

    A_r = sum_(t=warm)^last binom(last-t+r,r) u_t.

The oracle evaluates the latest external write stimulus for each
mass input u_t as needed. It does not provide this value to the
runtime. All 114 mass and 120 active words per run were checked after
continued tail ticks. Individual arithmetic operations are executed
sequentially at the same matched boundary in this software test;
no simultaneous-cycle hardware throughput is asserted.

## 4. Coherent selective comparative read during overwrites

Given the existing 48-observation left inverse R48, a read of address
a at opening time t0 has weight row

    w = e_a^T D^(-t0) R48.

Split w into four groups w_l corresponding to forward sample rows
C_l (ten difference observations each block, plus four H5 scalars
on the first two). Accumulate w_l C_l X_(t0+l) in a scalar as each
fresh sample arrives. No 48-word observation buffer is needed.

A live delta at address b on block k changes all remaining samples.
Subtract its eventual contribution from the running accumulator at
the time of the write:

    correction = delta * sum_(l=k)^3 w_l C_l D^(t0+l) e_b.

The correction covector is generated from the operator, never from
history. The delta comes from the live write bus. This recovers the
opening-time scalar even when the requested word is overwritten in
the acquisition window. The probe locates the key from its current
geometry each sample, not from saved locations. A second scalar
accumulator in the verifier is an uncompensated negative control;
the working probe needs only its corrected scalar. Its query, time
and operator weights are control scratch, not historical payload
storage. Audit-only previous location is used to count relocations,
not for addressing or recovery.

9 probes passed during 756 write increments on their queried
residents and 13 resident relocations. All 9 uncompensated controls
returned an incorrect opening-time value. Coherence requires access
to the concurrent live write deltas; it is not arbitrary recovery of
overwritten history at a later time.

## 5. Cross-carrier mass-to-dynamic injection on actual seams

A second experiment reads a scalar along the actual native j/k seam
A(u) without materializing a copied 40-word packet. Compose the target
phase read covector directly with A(u) on source data, correcting
representative sign by uq_c(source)=+/-q_c(target) and source key
sign. The resulting scalar equals the source's direct mass read.
Inject that scalar into a selected active word of the other resident
using its evolved injection column. Do this in both directions at
eligible contacts; normal selected packet swaps and forward ticks
continue. This is a proposed selective arithmetic operation at a
native eligible seam, not a claim of an existing physical micro-op.
126 remote mass-to-active injections, 270 local mass writes, and 87
native swaps passed. The independent oracle regenerates the control
sequence and external stimuli for each output, without retaining
carrier snapshots. All 114 bulk and 120 active final words passed.

## 6. Audit results

All runs passed. No runtime payload snapshots or state enumeration tables.

- exact-128: 11 warm-up blocks, 40 active blocks, 17 trailing blocks, 2.488 seconds.
- mod-64: 17 warm-up blocks, 40 active blocks, 23 trailing blocks, 2.658 seconds.
- long-running-256: 1080 warm-up blocks, 32 active blocks, 27 trailing blocks, 9.921 seconds.
- exact-wide-4096: 27 warm-up blocks, 20 active blocks, 27 trailing blocks, 2.518 seconds.

Total primary audit 17.6324 seconds (excluding imported phase reconstruction).

- matched blocks: 1,361
- native seam exchanges: 1,418
- native key reads: 792
- negative geometry key reads: 404
- bulk mass writes: 792
- selective mass reads: 7,920
- dynamic string updates: 15,840
- immediate write read checks: 792
- streaming probe opens: 9
- probe relocations: 13
- writes during streaming probe: 756
- streaming corrected probe passes: 9
- final independent mass recoveries: 456
- final dynamic closed form checks: 480

Remote seam audit: {'actual_gate_swaps': 87, 'mass_writes': 270, 'native_seam_mass_to_dynamic_injections': 126, 'mass_recoveries': 114, 'remote_dynamic_recoveries': 120}; 2.2996 seconds.

No additional unconstrained capacity is asserted: the 240 coefficient slots include the six identity keys. Overwrites replace information; same-address additions alias. The experiment proves selective in-carrier update and use of retained data within the constructed model, not physical memory-free hardware or speed superiority over conventional RAM. Operator cost, physical cadence, RTL synthesis and whether the memory role assignment is uniquely native remain open. No repository publication.

Reproduce using Python 3, NumPy and SymPy: python audit_live_memory.py; python audit_seam_memory.py. The archive includes tests, structural certificates, aggregate results and logs, not injected payload data.

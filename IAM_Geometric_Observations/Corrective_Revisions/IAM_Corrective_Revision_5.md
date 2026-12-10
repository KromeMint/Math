# IAM corrective revision 5 — occupied ternary computational routes

Additive offline audit and alternative initialization fixture, preserving the entire Revision 4 archive. This is a matched-block software result; no hardware or individual physical tick claim. No production seam predicate, carrier fields, clock, or arithmetic kernel is changed.

## 1. Occupancy versus orientation reachability

Revision 4's unrestricted signed orientation graph establishes existence of paths on 120 vertices but not feasibility with six synchronized occupied slots. Here the finite audit state is (block modulo 10, occupied slot, signed orientation). One optional eligible mutual exchange precedes each synchronized forward block. No retrograde step or terminal exchange. Both seam signs are permitted by the existing runtime. Other slots continue ticking; all exchanges involve real occupied carriers. This is a single tracked-payload routing audit, not simultaneous routing of six independently specified messages. The offline search and test oracle track orientation and payload for validation only; no new resident state or address table is introduced. Ten blocks suffice for the periodic phase schedule; breadth-first exhaustion gives exact reachability under these restrictions, not a claim about alternative physical schedules.

Across five start offsets, six slots and two targets hq,h^2q, the original fixture reaches 24/60 projective-start targets, all other 36 in unoccupied families. Both signed starts give identical feasibility by central sign symmetry and are replayed. Shortest block counts: 4:9, 6:10, 7:2, 8:2, 9:1. Finite graph search visits 3600 states summed over starts.

## 2. Exact linear route contract

Use signed frames F_q and local payload X. For a seam w, F_(wq)=A(w)F_q, so the signed local coordinates are unchanged by a seam exchange. One matched block maps (q,X) to (Gq,T(X)), where

T(X_D,X_F)=(L(X_D+(X_F mu)a^T)U^T, L X_F V^T).

Induction on an admissible route gives F_(q_end) T^b(X_initial) after b forward blocks, regardless of its intermediate orientations, provided no injection or nonlinear gate intervenes. Thus same endpoint and same elapsed block count imply identical linear tracked-payload transport; a ternary endpoint alone is not an independent arithmetic gate. Signs are carried through the exact signed orientation lift in this proof. The audit checks this endpoint contract using a second six-carrier run without nonlinear gates.

## 3. Nonlinear route contract

At each actual exchange, apply the existing nonlinear comparative interaction to the arriving tracked payload using the other occupied carrier, after the swap and before the forward block. Let H(M)=N(M)M and I(M,N)=H(M+N)-H(M)-H(N), with the neighbor observable transported by the existing eligible seam. Each gate adds I times c^T to the direct stream only, with Uc=c. For a b-block route, the difference from the no-gate run in signed local coordinates is sum of L^(b-t) I_t c^T for zero-based gate block t, and the folded difference is zero. The forward power counts the current block. The mass observable is consequently unchanged. The nonlinear route depends on actual encountered source payloads; no assertion that distinct routes always give distinct answers. Independent reference implementation recomputes all six states at each forward block. Nine other compact modes are tested unchanged at each gate; final difference is tested in the rank-one c mode with primitive coefficient, also valid over residue rings.

In characteristic 2, A_2 is the field F16 since Phi_5 is irreducible modulo 2. The field norm of every nonzero element to F2 is 1. Hence H(x)=x for every x, including zero, and I(x,y)=0 identically. This is an algebraic limitation of the existing norm-weighted gate, not a routing failure. All 128 binary route trials have zero final gate difference. Other characteristics can also exhibit cancellation; see results. No replacement nonlinear gate is introduced.

## 4. Occupancy optimization

The existing one-carrier-per-plane predicate offers two distinct projective clock families per plane, each with five relative phases. The 2^6=64 family selections have occupancy upper bounds 20 (12 layouts), 24 (20), 36 (20), 40 (12) out of 60 ternary targets. This census examines all five phases of each occupied family, so relative phase offsets cannot improve that occupancy bound. A legal maximum-coverage choice is options indices [0,0,7,9,3,6] versus [0,0,1,9,8,6] originally. It changes two families and retains the original relative clock indices. Its aggregate contact graph is connected and the exact time-expanded audit reaches all 40 available targets (20 unoccupied). Routes range from 3 to 15 matched blocks. This is optimal coverage among fixed six-family one-per-plane layouts, not optimal latency nor full physical routing. Original initialization is retained; alternate fixture is opt-in.

## 5. Fresh live tests

Original: 24 routes x 2 signed starts x 8 domains = 384 paired (gate/no-gate) route trials, including 128-bit exact, mod 2,3,5,11,25, 256-bit modular and 4096-bit exact inputs. Alternative: 40 x 2 x 5 = 400 trials, including mod 2,5,11, 256-bit modular and 4096-bit exact. Each trial advances six occupied carriers in both arms. All assertions pass.

Combined: 1,197,760 full-state scalar comparisons (all six nonlinear-oracle states each block and tracked linear endpoint); 116,640 mass checks against linear control; 81,904 selective mode/final subspace checks; 1,404 nonlinear gates and matched exchange events in each branch; 784 paired route trials. Of these, 593 exhibit nonzero final nonlinear difference. Audit body times 12.388 + 17.631 = 30.019 s, excluding imports. Not a timing benchmark. No full historical regression run this revision; only new occupied-route suites. The production runtime remains unchanged.

## 6. Reproduce

From IAM_Testbench with existing dependencies and assertions enabled:

```
sha256sum -c REVISION5_SHA256SUMS.txt
PYTHONDONTWRITEBYTECODE=1 python engine/audit_occupied_ternary.py --output /tmp/iam-r5-original.json
PYTHONDONTWRITEBYTECODE=1 python engine/audit_ternary_layout.py --output /tmp/iam-r5-layout.json
```

Choose fresh output names; reports use exclusive creation. New source, JSON evidence and logs are included. The prior engine remains untouched. No repository changes made.

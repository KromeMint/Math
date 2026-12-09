# IAM — Dynamic information retention and arrangement-based memory

2026-12-08. Continuation of the full pentlet implementation and bit-width stress. Prompted by the distinction between the dynamic carrier itself and software bookkeeping RAM. Native phase selector, scalar fold bounds, matched-block chronology and exchange eligibility are unchanged.

## 1. Retain information in the live carrier

The previous width benchmark's peak RAM included original seeds, live payloads, collected observations and independent reference arrays. That peak is not the size of the geometric carrier itself. The present 40-coordinate tensor construction has dynamic state D = diag(L tensor U, L tensor V_B), unimodular over the integers. The co-moving local frame ensures that a packet evolves as D^n irrespective of which eligible seam transfers it has used. All 6 resident packets retain independent data. A known elapsed matched-block count is required for an initial-time retrospective read.

Let the previously proved 48-read observation stack O have integral left inverse R, R O = I. If the first observation is opened at block n rather than block 0, its observation vector is O D^n x_0. The exact readout map D^(-n) R produces x_0. It exists over the integers and all residue rings because det D=+1. This is a retrospective information read, not a chronological reversal: the live phase and payload continue exclusively in the prograde direction. Cayley-Hamilton also certifies D^(-1) as an integer polynomial in positive powers of D of degree at most 39, since its characteristic polynomial has constant coefficient 1. The audit verifies this polynomial identity exactly; the implemented retrospective read uses the algebraic inverse matrix/powers, not a physical backwards step or a replay of the stored history. A short forward observation window then suffices regardless of unobserved interval.

The runtime is initialized with six full-width independently generated 40-coordinate packets, discards the initial seed arrays after construction, and runs arbitrary eligible gates. No earlier observations or historical packet states are recorded. When the observation window opens, it samples the chosen moving packet for four consecutive blocks, recovers the state at the first sample, then reconstructs the original information via the read map. For verification only, deterministic seed arrays are regenerated *after* acquisition, and all six final resident packets are independently checked. A late snapshot is used only as a verification oracle for recovered late data, not as decoder input. Packet identity and polarity metadata are present in this reference API.

| Bits per coefficient | Ring | Unobserved blocks | Gates (includes acquisition) | Late decode s | Retrospective read s | Status |
|---:|---|---:|---:|---:|---:|---|
| 256 | integer | 0 | 5 | 0.000459 | 0.000002 | PASS |
| 256 | integer | 27 | 33 | 0.000266 | 0.203155 | PASS |
| 256 | residue | 64 | 66 | 0.000262 | 0.398978 | PASS |
| 256 | integer | 1080 | 1159 | 0.000530 | 0.589422 | PASS |
| 1,024 | residue | 1080 | 1119 | 0.000420 | 0.652295 | PASS |
| 1,024 | residue | 27 | 33 | 0.000382 | 0.034985 | PASS |
| 4,096 | residue | 1080 | 1166 | 0.001239 | 1.491210 | PASS |
| 1,048,576 | residue | 27 | 33 | 0.127586 | 0.542887 | PASS |

8 delayed recoveries, 48 resident checks, no mismatches. The acquisition window for the 1,048,576-bit case visits clocks [4, 2, 0, 3]. The elapsed index remains 30 after acquisition; no reverse selector step is executed. Total audit seconds 33.671 (host software; independent verification included). The exact proof applies to arbitrary n, but the tests themselves use the listed delays and moduli. It does not prove free unlimited capacity or a hardware memory implementation.

## 2. Dynamic arrangement memory

Another mechanism can be tested without increasing the integer width: use six distinct resident marker payloads (unit basis vectors in the local 40-coordinate binary state). Their arrangement is written by selecting eligible seam exchanges while *every clock* advances one original matched block per step. No clock phase reinitialization or new edge. For the chosen prior optimal contact schedule enumerate the reachable placements at each time and starting phase by exact dynamic programming: each active slot allows any subset of its disjoint exchange pairs, including none.

| Starting phase | Blocks to all 720 placements | Counts at blocks 0 onward |
|---:|---:|---|
| 0 | 8 | 1, 4, 8, 32, 64, 128, 368, 568, 720 |
| 1 | 9 | 1, 2, 8, 16, 32, 128, 224, 560, 664, 720 |
| 2 | 8 | 1, 4, 8, 16, 64, 120, 372, 512, 720 |
| 3 | 8 | 1, 2, 4, 16, 32, 120, 204, 384, 720 |
| 4 | 9 | 1, 2, 8, 16, 60, 116, 216, 544, 680, 720 |

At a common read tick 8 from phase 0, every one of the 6!=720 placements is reachable. Derive native comparative signatures from W D^8 over F2, where W reads the 10 native difference channels. Choose six distinct nonzero signature columns; their initial basis indices are [0, 1, 2, 3, 4, 5]. Since all polarities are +1, the local native comparison at each carrier directly identifies its marker, without consulting packet tracking metadata. Execute a separate native network write/read for every one of the 720 placements. All 720 complete reads and 4,320 individual marker reads pass, with 3612 actual exchange operations, in 4.547 seconds. This establishes a 720-symbol writable arrangement alphabet; 9 whole binary bits fit in that alphabet (log2(720) about 9.49).

The arrangement is itself in the live payload states. This is not 9 extra independent bits on top of arbitrary undistinguished payloads: it uses distinguishable existing markers and known timing/codebook. The exchange choices serve as write controls. Similarly the flat relative seam connection means different routes producing the same arrangement and elapsed time are not independently distinguishable history records. A proposed native routing-memory code is tested here; we have not established the capacity of the full original 600-cell IAM architecture.

## 3. Implication for the next implementation

The carrier is not a static register bank plus an obligatory history RAM. There is a mathematically recoverable dynamic state, and the resident arrangement can encode information. The prior large-width RAM estimate describes the host test implementation, not the physical carrier capacity. Distinguished existing information and independent payload values still require representation; the new results do not violate that capacity constraint. Next test should examine native scalar-scale and holonomy-address state as additional information encodings, checking for aliases under the actual phase selector and fixed elapsed tick before claiming additional independent degrees of freedom.

No repository edits. Standalone reproducible tests:

    python test_dynamic_memory.py
    python test_arrangement_memory.py

Requires Python 3 with NumPy and SymPy. The archive contains the implementation, exact prior decoder and schedule certificates, new JSON results and actual logs.

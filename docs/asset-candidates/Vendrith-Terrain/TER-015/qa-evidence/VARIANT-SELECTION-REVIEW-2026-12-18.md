# TER-015 Variant Selection Review — 2026-12-18

## Scope
Compared the canonical v2 mud tile and alternate v3/v4 against the existing base-terrain references TER-002 Dirt, TER-012 Stone, and TER-014 Gravel. Source PNGs were opened directly from the active repository and assembled into `qa-evidence/TER-015-finalist-reference-contact-sheet.png`. Variant 3×3 previews were also inspected.

## Visual findings
- **TER-002 Dirt:** dry granular soil with small irregular speckling.
- **TER-012 Stone:** cool-grey, soft angular rock masses.
- **TER-014 Gravel:** many discrete pebble fragments.
- **TER-015 v2:** clearly brown mud, but large rounded reliefs and bright ridges form a strong repeated motif.
- **TER-015 v3:** retains a cohesive mud identity and soft wet clods; diagonal cadence and highlight landmarks are less dominant than v2, though repetition remains visible.
- **TER-015 v4:** most fragmented and least diagonal, but the repeated curled/ribbon-like shapes risk reading as roots, bark, or woodgrain rather than mud.

## Technical edge diagnostics
Mean RGB absolute difference between opposite border pixels compared with mean adjacent internal-pixel difference (diagnostic only; not a perceptual seam pass):

| Variant | Horizontal border | Vertical border | Horizontal internal | Vertical internal |
|---|---:|---:|---:|---:|
| v2 | 7.026 | 6.068 | 6.375 | 6.574 |
| v3 | 6.443 | 6.214 | 6.206 | 6.029 |
| v4 | 6.510 | 5.432 | 8.018 | 7.892 |

These measurements do not show an extreme border discontinuity, but they do not replace a full toroidal adjacency or in-engine test.

## Recommendation
**Recommend v3 as the current visual finalist, not as an approved production asset.** It has the best balance of readable mud identity and reduced visual motif dominance. v2 remains the canonical source candidate pending owner decision; v4 remains an experimental alternate and is not preferred because its curled motifs can read as wood/root fibers.

## Remaining gates
1. Owner approval of the exact v3 PNG hash is still required before replacing the canonical candidate.
2. Repeat direct TER-002/012/014 comparison against v3 is documented visually, but rights/provenance review for the variant and runtime renderer integration remain open.
3. Full seamless-tile QA and large-area map inspection remain open; the 3×3 repetition caveat is not considered resolved.
4. License status remains UNKNOWN.

No canonical PNG was replaced. No runtime asset was changed. No commit, push, or deployment was performed.

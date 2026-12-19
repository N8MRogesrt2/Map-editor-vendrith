# Stage 8D — TER-007 Cliff Corner Placement Regression Matrix

Date: 2026-11-27
Status: **SOURCE / SEMANTIC CONTRACT MATRIX — SOURCE CHECKS VERIFIED; LOGICAL CORNER OWNERSHIP AND RENDERER TESTS OPEN**

| ID | Invariant / test | Evidence | Required future assertion | Status |
|---|---|---|---|---|
| C7-01 | Exact binary identity | Four SHA-256 digests in source manifest and profile | Load only the exact approved source digest | Source hash check pass |
| C7-02 | Native image format | A–D are 64×64, 8-bit RGBA PNGs | Decode without resampling or mutation | Source check pass |
| C7-03 | Palette and opacity | A/B 15 colors; C/D 14; all alpha 255 | Do not treat alpha or palette mask as footprint | Source QA and fresh decode pass |
| C7-04 | Fixed semantic mapping | A outer-left; B outer-right; C inner-left; D inner-right | Exact variant chosen from explicit topology | Owner semantic mapping approved |
| C7-05 | Convex / concave distinction | A/B convex outer; C/D concave inner | Turn classification must be based on validated feature topology | Semantic contract |
| C7-06 | No synthetic orientation | Left/right assets are not mirror-equivalent | No horizontal/vertical flip or 90°/180°/270° rotation | Contract; source comparison reproduced |
| C7-07 | Outer headland join | A right → B left; mean RGB 2.43 | Preserve exact authored join in renderer golden capture | Source metric reproduced |
| C7-08 | Inner alcove join | C right → D left; mean RGB 3.16 | Preserve exact authored join in renderer golden capture | Source metric reproduced |
| C7-09 | Inner-left to outer-right vertical join | C bottom → B top; mean RGB 10.90 | Preserve documented pairing in renderer | Source metric reproduced |
| C7-10 | Inner-right to outer-left vertical join | D bottom → A top; mean RGB 12.02 | Preserve documented pairing in renderer | Source metric reproduced |
| C7-11 | Corner-to-ridge A | A right → TER-004-A left; mean RGB 4.70 | Test in actual renderer | Existing source report |
| C7-12 | Corner-to-ridge B | B left → TER-004-A right; mean RGB 4.21 | Test in actual renderer | Existing source report |
| C7-13 | Corner-to-ridge C | C right → TER-004-A left; mean RGB 4.06 | Test in actual renderer | Existing source report |
| C7-14 | Corner-to-ridge D | D left → TER-004-A right; mean RGB 4.68 | Test in actual renderer | Existing source report |
| C7-15 | Opaque composite | All 4,096 pixels per image have alpha 255 | One opaque composite role; do not auto-decompose | Contract |
| C7-16 | No inferred crop | Full 64×64 canvas is evidenced; smaller crop unsupported | No palette/alpha-derived crop | Contract |
| C7-17 | Logical vertex ownership | Owner board leaves A–D vertex/boundary owner OPEN | Resolve one explicit topology attachment per corner role | OPEN |
| C7-18 | Composite footprint | No approved logical destination footprint | Approve footprint independently of source pixels | OPEN |
| C7-19 | Straight-placement suppression | No approved rule for replacing ridge/face/foot | Ensure no duplicate opaque corner + straight placements | OPEN |
| C7-20 | Boundary ownership | Map-wide segment collection has one owner per edge | Corner placement must not create a second logical boundary owner | Architecture invariant |
| C7-21 | Destination / scale | TER-007 package states 32×32 logical cell / 2× source convention | Verify active document tileSize and renderer transform | OPEN |
| C7-22 | Anchor / offset / clipping | No source point anchor or renderer clip approved | Require explicit named geometry and composed captures | OPEN |
| C7-23 | Draw ordering | Semantic visual role only | Approve ordering against TER-004/003/005 and objects | OPEN |
| C7-24 | Gameplay separation | Art is not collision or navigation data | Visual corner selection cannot mutate gameplay state | Architecture invariant |
| C7-25 | License / runtime eligibility | Owner asset approval exists; license UNKNOWN; not integrated | Clear license and runtime gates separately | BLOCKED |
| C7-26 | Flip metric reconciliation | Existing QA 63.17% / 75.20%; fresh pixel inequality 63.23% / 75.32% | Define one reproducible metric if numeric reporting is retained | DOCUMENTATION NOTE |
| C7-27 | Renderer composition | Existing previews are authored mockups | Golden captures for outer/inner corners, adjacency, map edges, and multi-feature junctions | NOT EXECUTED |

## Prohibited assumptions

- A/B/C/D do not represent arbitrary texture variants; each has a fixed authored topology role.
- A–D must not be mirrored or rotated to synthesize another role.
- The corner is an opaque composite, not three independent TER-004/003/005 sprites.
- A grass-palette mask bounding box is not a logical footprint or crop.
- A source edge or image center is not an anchor.
- Authored edge compatibility does not prove renderer alignment or gap-free composition.
- A package's 32×32 / 2× convention does not approve a universal destination rectangle.
- The semantic role approval and asset owner approval do not resolve logical vertex ownership, clipping, overlap, license, or runtime acceptance.
- A corner art placement must not create a new CliffFeature, footprint, boundary segment, collision shape, or walkability rule.

## Exit criteria

Stage 8D can close as a source/semantic placement profile when source identity, fixed A–D roles, authored adjacency evidence, opaque-composite behavior, and unresolved geometry gates are recorded. Runtime placement remains blocked until logical vertex ownership, composite footprint, straight-role suppression, renderer geometry, license clearance, and actual-renderer golden tests are separately resolved.

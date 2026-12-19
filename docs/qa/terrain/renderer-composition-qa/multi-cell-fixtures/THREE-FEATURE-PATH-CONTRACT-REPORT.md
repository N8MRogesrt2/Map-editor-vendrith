# Three-Feature Composition Path Contract

**Status:** STAGING SOURCE-TOPOLOGY CONTRACT — NOT A THREE-WAY PIXEL JUNCTION — NOT A RENDERER GOLDEN

## Scope

This test composes three feature roles as a directed adjacency path. Each path consists of two independently documented edge joins. It deliberately does not overlap the three opaque 64×64 canvases or claim that the two joins share a renderer coordinate.

## Paths

| Path | Feature sequence | Directed edge joins |
|---|---|---|
| OUTER-LEFT-CORNER-RIDGE-FACE | TER-007-A → TER-004-A → TER-003-A | OUTER-LEFT-CORNER-TO-RIDGE ; RIDGE-TO-FACE |
| INNER-LEFT-CORNER-RIDGE-FACE | TER-007-C → TER-004-A → TER-003-A | INNER-LEFT-CORNER-TO-RIDGE ; RIDGE-TO-FACE |

## Measured joins

| Join | Mean RGB delta | Max channel delta | Exact edge pixels |
|---|---:|---:|---:|
| OUTER-LEFT-CORNER-TO-RIDGE | 4.70 | 42 | 40/64 |
| RIDGE-TO-FACE | 0.00 | 0 | 64/64 |
| INNER-LEFT-CORNER-TO-RIDGE | 4.06 | 32 | 41/64 |
| RIDGE-TO-FACE | 0.00 | 0 | 64/64 |

## Contract guards

- TER-007 remains one opaque composite and is not decomposed or layered with TER-004/003.
- The corner-to-ridge horizontal join and ridge-to-face vertical join remain separate adjacency relations.
- No common three-way pixel junction, shared anchor, overlap ownership, or draw-order rule is defined.
- No renderer geometry, logical cell occupancy, scale, crop, clipping, collision, or walkability is approved.

## Result

**PASS** when both paths resolve through the existing measured edge relations and preserve the no-overlap/composite constraints. This is a source topology contract only; final perceptual and renderer QA remain open.

**Governance:** staging only. No runtime source, asset binding, schema, branch, commit, push, PR, merge, or deployment changed.

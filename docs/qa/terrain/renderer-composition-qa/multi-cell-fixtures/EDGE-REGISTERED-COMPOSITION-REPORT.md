# TER Multi-cell Edge-Registered Composition Fixture

**Status:** SOURCE-EDGE COMPOSITION QA ONLY — NOT RENDERER CALIBRATION — NO PLANNER GEOMETRY APPROVED

## Method

The fixture places native 64×64 source tiles edge-to-edge at exact source-edge contact. It performs no resampling, overlap, crop, clipping, rotation, mirroring, or renderer coordinate conversion. This tests whether documented source-edge relationships remain visually coherent when inspected as larger compositions. It does not infer logical tile occupancy.

## Compositions

1. **Vertical stack:** TER-004-A → TER-003-A → TER-005-A, using the documented bottom-to-top edge relation. The three source canvases are directly adjacent, with no overlap.
2. **TER-007 horizontal joins:** A-right→TER-004-A-left; B-left→TER-004-A-right; C-right→TER-004-A-left; D-left→TER-004-A-right.
3. **TER-007 vertical joins:** C-bottom→B-top; D-bottom→A-top.

The board includes thin gold source-cell boundary guides. These are inspection guides, not crop or clipping bounds.

## Join measurements

| Join | Mean RGB delta | Max channel delta | Max alpha delta |
|---|---:|---:|---:|
| TER-007-A right → TER-004-A left | 4.7031 | 42 | 0 |
| TER-007-B left → TER-004-A right | 4.2083 | 32 | 0 |
| TER-007-C right → TER-004-A left | 4.0625 | 32 | 0 |
| TER-007-D left → TER-004-A right | 4.6771 | 32 | 0 |
| TER-007-C bottom → TER-007-B top | 10.9010 | 67 | 0 |
| TER-007-D bottom → TER-007-A top | 12.0156 | 77 | 0 |
| TER-004-A bottom → TER-003-A top | 0.0000 | 0 | 0 |
| TER-003-A bottom → TER-005-A top | 10.2656 | 44 | 0 |

## Findings

- Native edge-registered composition is a reproducible way to inspect the authored source-edge relationships without introducing a logical anchor assumption.
- This fixture does not validate 32×32, 0.5×, or any other destination scale.
- The opaque images remain complete 64×64 canvases. No alpha-derived crop or clipping rule is available.
- TER-007 is kept as four authored composite images. The four horizontal and two vertical relationships are shown as isolated edge joins; they are not combined into an invented 2×2 corner topology.
- The vertical TER-004→TER-003→TER-005 composition uses representative A variants only. The complete TER-003×TER-005 matrix remains separately covered by the prior seam tests.

## Gate

**PASS:** deterministic fixture generation, source file hash capture, native edge registration, and edge metric export.

**NOT APPROVED / NOT TESTED:** logical tile coordinates, sprite anchors, offsets, renderer scale, destination bounds, clipping, occlusion, draw bands, runtime golden images, or collision/walkability.

**Governance:** staging only. No runtime files, asset bindings, MapDocument schema, branches, commits, pushes, PRs, merges, or deployments changed.

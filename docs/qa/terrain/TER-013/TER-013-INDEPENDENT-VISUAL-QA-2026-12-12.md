# TER-013 — Independent Visual QA (root candidate)

- Review date: 2026-12-12
- Scope: eight root transition PNGs and `previews/TER-013-preview-contact-sheet.png`.
- Preview dimensions: 1360×1080; nearest-neighbor enlarged examples, cardinal seam strips, and reconstructed 5×5 island composition.
- Sources identified on preview: TER-001 grass and TER-012 stone rev3.
- Disposition: **VISUAL PASS — ROOT CANDIDATE ONLY**

## Independent observations

1. Cardinal transitions (north/east/south/west): grass-to-stone boundary is irregular and organic; no obvious floating lip, detached fragment, or hard rectangular cut.
2. Corner variants (northeast/northwest/southeast/southwest): corner geometry is coherent and closes the diagonal transition without an obvious gap or stray terrain island.
3. Contact treatment: the narrow dark grass contact rim grounds the transition. It is visible but does not read as a separate border or decorative outline.
4. Pixel-art integrity: enlarged nearest-neighbor examples show hard pixel clusters and no obvious blur or anti-aliased fringe.
5. Cardinal continuity: the displayed 3×1 horizontal and 1×3 vertical strips show no obvious seam line or terrain-class break at tile joins.
6. Composition: the displayed 5×5 grass perimeter / transition ring / central stone island reads coherently; no obvious corner pinch or directional mismatch.
7. Content discipline: no unapproved props, debris, flowers, pebbles, cliffs, or extra border elements are visible.

## Limitations and decision

- This is a visual review of the root eight-variant candidate and its registered contact sheet. It does not transfer to `rev2-ter012-rev4-compatible`.
- This pass does not independently prove source-pixel preservation, palette membership, alpha, ZIP integrity, or exact seam metrics; those remain in the separate raster/archive QA records.
- The visual pass does not clear TER-001 parent rights/provenance, TER-012 rights review, runtime/autotile selection, or commercial release.
- The review is not a claim that every possible map arrangement has been tested.

**Result:** the root eight-variant transition set passes visual suitability for candidate staging. Keep release hold until rights/provenance and runtime/editor gates are closed. Rev2 compatibility package requires its own visual QA against TER-012 rev4.

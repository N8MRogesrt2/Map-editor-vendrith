# TER-014 — Single Master Production Prompt (PNG + Full Documentation Package)

Execute this as ONE coordinated production task. Do not split the work into separate prompts or ask the owner to run one instruction per file. Produce the native image, all supporting documentation, previews, QA evidence, and one organized candidate archive as a single deliverable set.

## A. Project and authorization

- Project/repository: Vendrith World / `Map-editor-vendrith`.
- Asset ID: TER-014.
- Name: Gravel Base Terrain.
- Roadmap: Stage 3 — Ground Terrain Expansion; first item in this stage.
- Owner has approved the TER-014 production brief on 2026-12-11.
- Approval scope: production of a candidate asset package only.
- Project asset designation: Vendrith World.
- Do not claim legal/license clearance solely from that designation.
- Do not integrate into the editor or game; do not commit, push, deploy, or change branches.

## B. Create the native PNG

Create exactly ONE original terrain ground-fill tile:

- Filename: `TER-014-gravel-base.png`
- Canvas: exactly 64×64 pixels.
- Format: PNG, 8-bit RGBA.
- Alpha: every pixel fully opaque (255).
- Style: crisp HD top-down 2D RPG pixel art.
- Role: non-directional, walkable, continuous natural gravel ground-fill.

Visual target: compact, small, irregular angular mineral granules integrated into a coherent gravel surface. Use controlled muted natural mineral colors (neutral/warm greys, restrained taupe, limited dark accents). Granules should vary naturally in size and grouping without looking like isolated collectible rocks or large boulders.

Semantic distinction:
- TER-002 = soil/dirt ground; do not make TER-014 soil-dominant.
- TER-012 = more continuous stone ground; TER-014 must read clearly as granular gravel.
- Existing TER-001–TER-013 may inform general pixel-art discipline only. Do not sample, copy, trace, recolor, remix, or reuse any source pixels.

Seam contract: exact periodic repeat left↔right, top↔bottom, including all four corners. Avoid visible bands, obvious repeated motifs, and distinctive edge features without pixel-consistent continuation.

Strict exclusions: perspective, isometric projection, height cues, bevels, cast shadows, cliffs, walls, ridges, slopes, paths, roads, borders, transition bands, water, vegetation, footprints, ore, props, large isolated boulders, text, labels, grid, frame, watermark, gradients, blur, anti-aliasing, photographic texture, sprite sheets, and contact sheets.

If the image system cannot produce a true native 64×64 RGBA PNG, do not silently resize, resample, or claim compliance. Preserve the original output, report its actual dimensions/mode, and mark the required native source as BLOCKED pending a compliant source.

## C. Create the complete documentation set in the same task

Create/update all of these files using the actual output evidence. Do not leave generic boilerplate if the evidence is available; do not invent missing facts.

1. `README.md` — asset overview, status, package contents, usage boundary.
2. `ASSET-METADATA.md` — actual dimensions, bit depth, RGBA mode, alpha range, unique-color count, palette inventory, file size, SHA-256, semantic role, directionality.
3. `TECHNICAL-SPECIFICATION.md` — final accepted technical contract and actual delivered properties.
4. `PRODUCTION-HISTORY.md` — production date, tool/model, prompt version, source provenance, revisions.
5. `OWNER-APPROVAL-RECORD.md` — record only the existing brief approval; do not convert it into source-image approval.
6. `TECHNICAL-QA-REPORT.md` — exact reproducible checks and measured outcomes.
7. `VISUAL-QA-REPORT.md` — native-resolution inspection, cluster quality, tiling review, semantic distinction, artifacts.
8. `LICENSE-AND-PROVENANCE-RECORD.md` — actual creator/tool/source evidence and third-party input review; unknowns remain UNKNOWN/PENDING.
9. `RELEASE-STATUS.md` — explicit gate-by-gate status; default RELEASE HOLD.
10. `SHA256SUMS.txt` — exact checksums for every final payload file.
11. `MANIFEST.md` — complete archive inventory and file sizes/checksums.

## D. Generate separate previews and QA evidence

- Generate 3×3 and 5×5 nearest-neighbor tiling previews from the exact source.
- Keep previews separate from the native source.
- Run PNG signature, dimensions, bit depth, color type, alpha opacity, unique-color, palette, file-size, and SHA-256 checks.
- Run horizontal, vertical, and corner-wrap seam diagnostics. Report method and measured results; do not invent acceptance thresholds.
- Inspect for blur, anti-aliasing, gradients, stray pixels, inconsistent cluster scale, visible seams, and repeated motifs.
- Review whether the tile reads as gravel and remains distinguishable from TER-002 Dirt Base and TER-012 Stone Base.
- Technical QA and visual QA must be separate.
- Any check not actually run must be marked NOT TESTED, not PASS.

## E. Candidate archive

Create exactly one organized candidate ZIP only if a compliant native PNG and all required evidence are available:
`TER-014-gravel-base-candidate-package.zip`

Keep the source PNG, previews, metadata, QA, provenance, and manifest in a clean, predictable folder structure. Validate ZIP CRC and list archive contents. Do not include unrelated TER assets or duplicate revisions. If a compliant PNG cannot be produced, do not create a misleading final ZIP; report the blocker and preserve all useful documentation.

## F. Governance and release gates

Report separately:
- Brief approval: APPROVED.
- Source PNG acceptance: pending owner visual review.
- Technical QA: evidence-based result.
- Visual QA: evidence-based result.
- Provenance/license: pending until evidenced.
- Editor interaction QA: NOT TESTED unless actually performed.
- Runtime integration: NOT INTEGRATED.
- Release: HOLD until all applicable gates and owner decisions are complete.

Do not claim the asset is production-ready or released merely because a PNG exists or offline seam checks pass.

## G. Final handoff report

Return one concise handoff containing:
- every created file and its path;
- exact source dimensions/mode/alpha and SHA-256;
- QA results and evidence;
- archive name, size, CRC result, and manifest result if created;
- unresolved blockers and release status.

Do all possible production and documentation work together in this one task. Do not ask the owner to issue a separate prompt for each file or stage. Preserve existing repository work; do not overwrite TER-001–TER-013.

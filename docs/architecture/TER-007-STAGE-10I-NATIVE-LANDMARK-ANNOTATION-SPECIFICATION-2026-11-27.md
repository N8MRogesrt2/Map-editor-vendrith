# TER-007 Stage 10I — Native Landmark Annotation Specification

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Status: **ANNOTATION METHOD DEFINED — SOURCE IMAGES VISUALLY REINSPECTED — PIXEL LANDMARKS NOT YET OWNER-APPROVED — EIGHT-TURN LOOKUP OPEN — NOT IMPLEMENTED**

## 1. Purpose

Stage 10I defines a reproducible annotation protocol for identifying the logical turn vertex, incident boundary rays, outer arris (D4/D5), and inner gully crease (D0/D1) on the original TER-007 source images.

This stage specifies how evidence must be recorded. It does not fabricate missing pixel coordinates, declare a renderer anchor, or choose A/B/C/D for any directed turn.

## 2. Source files and coordinate convention

| Variant | Semantic role | Native dimensions | Coordinate origin |
|---|---|---:|---|
| TER-007-A | Outer-left / convex | 64×64 | Top-left |
| TER-007-B | Outer-right / convex | 64×64 | Top-left |
| TER-007-C | Inner-left / concave | 64×64 | Top-left |
| TER-007-D | Inner-right / concave | 64×64 | Top-left |

Coordinate convention is fixed:
- Pixel coordinates are integer pixel indices.
- Origin (0,0) is the top-left pixel.
- +X points right/east.
- +Y points down/south.
- Valid pixel indices are x=0..63 and y=0..63.
- Geometric pixel-boundary coordinates may use half-open canvas bounds [0,64)×[0,64), but must be explicitly distinguished from pixel-center indices.
- Do not scale, rotate, mirror, crop, recolor, or resample source images during annotation.

The original PNG files remain the evidence source. An annotation is a separate overlay/record and must never be baked into the source artwork.

## 3. Landmark vocabulary

| ID | Landmark | Required meaning |
|---|---|---|
| V | Logical turn vertex | The topology attachment point where the two incident directed boundary rays meet |
| R-in | Incoming boundary ray | Directed ray approaching V under R1 |
| R-out | Outgoing boundary ray | Directed ray leaving V under R1 |
| H | High-ground side | Side of the directed boundary that must remain on its left |
| D4/D5 | Outer diagonal arris | Ordered pixel-coordinate polyline tracing the authored convex outer ridge/arris |
| D0/D1 | Inner gully crease | Ordered pixel-coordinate polyline tracing the authored concave recessed crease |
| T-cap | Turf-cap boundary | Observable turf-to-cliff transition relevant to the high-ground side |
| T-side | Side turf boundary | Observable second turf boundary where the concave form is framed on two sides |

A visual cue is not automatically a logical landmark. V must be nominated as a topology-to-art attachment point, not simply selected as the visual center or the intersection of a convenient diagonal.

## 4. Required annotation record

Every source-role annotation must contain all fields below. Use `UNRESOLVED` rather than an inferred value when the source does not establish it.

| Field | Format | Requirement |
|---|---|---|
| source_file | Exact filename | Required |
| sha256 | 64-character digest | Required |
| source_size | `64x64` | Required |
| coordinate_origin | `top-left` | Required |
| axis_registration | `+X=east,+Y=south` | Required |
| V_pixel | `[x,y]` or `UNRESOLVED` | Required |
| R_in_polyline | Ordered `[[x,y],...]` or `UNRESOLVED` | Required |
| R_out_polyline | Ordered `[[x,y],...]` or `UNRESOLVED` | Required |
| D4_D5_polyline | Ordered `[[x,y],...]` or `NOT_APPLICABLE` | Required for outer roles |
| D0_D1_polyline | Ordered `[[x,y],...]` or `NOT_APPLICABLE` | Required for inner roles |
| high_ground_side | `left-of-directed-boundary` plus source evidence | Required |
| turf_landmarks | Named points/segments or `UNRESOLVED` | Required |
| authoring_basis | Original layered source / flattened-PNG interpretation | Required |
| reviewer_decision | Pending / approved / rejected | Required |
| notes | Evidence and ambiguity | Required |

For polylines, points must be ordered consistently from the nominated turn vertex outward or along the named feature. The record must state the ordering convention. A list of unordered points is not acceptable.

## 5. Annotation procedure

1. Verify the source filename and SHA-256 against the Stage 8D source identity table.
2. Open the unmodified 64×64 PNG at native pixel scale with a visible integer coordinate grid or pixel inspector.
3. Record the source-art feature being traced before entering coordinates. Do not use color segmentation alone as proof of the logical boundary.
4. Trace D4/D5 on A and B as an ordered polyline. If the visible feature cannot be distinguished consistently from strata, shading, or texture, record it as ambiguous.
5. Trace D0/D1 on C and D using the same rule.
6. Nominate V only if an explicit source-art interpretation links that pixel location to the logical turn attachment. If the artwork does not encode such a point, record V as unresolved.
7. Label the two incident rays and state how each is related to the source canvas. A canvas edge may only be called a ray attachment if evidence explicitly supports that interpretation.
8. Identify the high-ground side and relate it to turf-cap/side-turf evidence while retaining the directed high-ground-left convention.
9. Repeat the annotation independently for left/right members of each family. Do not derive B from a mirror of A or D from a mirror of C.
10. Have the asset owner review the annotation overlay and its coordinate record. Approval must explicitly accept the interpretation as source-art evidence, especially if it is reconstructed from flattened PNGs rather than original layered artwork.

## 6. Per-source annotation status

| Source | Outer/inner landmark | V | Incident rays | Named diagonal | Annotation status |
|---|---|---|---|---|---|
| A | Outer-left convex | UNRESOLVED | UNRESOLVED | D4/D5 coordinates UNRESOLVED | Pending |
| B | Outer-right convex | UNRESOLVED | UNRESOLVED | D4/D5 coordinates UNRESOLVED | Pending |
| C | Inner-left concave | UNRESOLVED | UNRESOLVED | D0/D1 coordinates UNRESOLVED | Pending |
| D | Inner-right concave | UNRESOLVED | UNRESOLVED | D0/D1 coordinates UNRESOLVED | Pending |

Visual reinspection confirms that A/B depict projecting outer forms and C/D depict recessed inner forms, consistent with the metadata and visual QA. This visual classification does not supply exact polyline coordinates or a logical attachment point.

## 7. Annotation-to-turn validation matrix

After owner approval of source annotations, validate all eight directed turns against the annotation records:

| Incoming | Outgoing | Class | Eligible source family | Required validation |
|---|---|---|---|---|
| E | N | Convex | A/B | Verify R-in, R-out, V and D4/D5 under fixed axes |
| E | S | Concave | C/D | Verify R-in, R-out, V and D0/D1 under fixed axes |
| W | N | Concave | C/D | Verify R-in, R-out, V and D0/D1 under fixed axes |
| W | S | Convex | A/B | Verify R-in, R-out, V and D4/D5 under fixed axes |
| N | E | Concave | C/D | Verify R-in, R-out, V and D0/D1 under fixed axes |
| N | W | Convex | A/B | Verify R-in, R-out, V and D4/D5 under fixed axes |
| S | E | Convex | A/B | Verify R-in, R-out, V and D4/D5 under fixed axes |
| S | W | Concave | C/D | Verify R-in, R-out, V and D0/D1 under fixed axes |

The validation must explain why the authored left/right label resolves to one source in each row. It must not assume that suffix left/right means traveler-left/right. All eight rows remain OPEN until this proof exists.

## 8. Evidence quality and rejection rules

Reject or leave pending an annotation if it:
- derives coordinates from a resized preview;
- uses a transformed or mirrored image;
- treats a turf color bounding box as the logical footprint;
- assigns V to the canvas center or a canvas corner without source evidence;
- labels a source image edge as R-in/R-out solely because it joins another tile in a mock composition;
- traces a diagonal using a few visually convenient points without a repeatable pixel criterion;
- silently changes the R1 observer frame or high-ground-left rule;
- derives a left/right variant by mirroring another source;
- claims renderer anchor, crop, destination bounds, or overlap from source-art landmarks alone.

If original layered authoring files are available, they are preferred for determining the intended construction. If only flattened PNGs are available, the result must be labeled a newly approved source-art interpretation, not historical authoring metadata.

## 9. Separation from renderer placement

Even a fully approved annotation does not, by itself, establish:
- logical composite footprint;
- whether one corner replaces one or more straight ridge/face/foot placements;
- destination rectangle or scale;
- renderer anchor/pivot or offset;
- clipping, overlap, occlusion, or draw order;
- collision, navigation, passability, or walkability.

Those remain separate Stage 8D placement gates. Stage 10I does not authorize implementation or integration.

## 10. Stage 10I disposition

**ANNOTATION COORDINATE SYSTEM AND REVIEW PROTOCOL DEFINED; FOUR SOURCE IMAGES VISUALLY REINSPECTED; EXACT V / R-IN / R-OUT / D4-D5 / D0-D1 COORDINATES NOT CLAIMED; OWNER REVIEW REQUIRED; EIGHT-TURN LOOKUP REMAINS OPEN.**

## 11. Change boundary

This stage adds only this annotation specification. The four source PNGs were read-only inspected and remain unchanged. No editor/runtime implementation, map schema, database, candidate source asset, or World-of-vendrith repository was modified. No tests are claimed. No commit, push, PR, merge, branch operation, deployment, or integration was performed. Existing modified and untracked worktree content is preserved.

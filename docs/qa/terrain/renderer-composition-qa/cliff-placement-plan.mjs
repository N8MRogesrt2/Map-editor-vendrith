/**
 * Renderer-neutral cliff placement planner reference.
 * Staging-only: not imported by the Map Editor runtime.
 *
 * Geometry (crop, anchor, offsets, bounds, clipping) remains unresolved.
 * This module plans semantic identity/order only; it does not infer artwork
 * from topology, select real TER assets, or calculate collision.
 */

export const DRAW_BANDS = Object.freeze([
  "GROUND_BASE",
  "CLIFF_FOOT",
  "CLIFF_FACE",
  "CLIFF_RIDGE_TOP",
  "WORLD_OBJECTS",
  "EDITOR_SELECTION_AND_DEBUG",
]);

export const CLIFF_ASSET_ROLE_MAP = Object.freeze({
  CLIFF_RIDGE_TOP: Object.freeze({ assetIds: Object.freeze(["TER-004-A", "TER-004-B", "TER-004-C", "TER-004-D"]), selection: "deterministic-visual-variant" }),
  CLIFF_FACE: Object.freeze({ assetIds: Object.freeze(["TER-003-A", "TER-003-B", "TER-003-C", "TER-003-D"]), selection: "deterministic-visual-variant" }),
  CLIFF_FOOT: Object.freeze({ assetIds: Object.freeze(["TER-005-A", "TER-005-B", "TER-005-C", "TER-005-D"]), selection: "deterministic-visual-variant" }),
  CLIFF_CORNER_OUTER_LEFT: Object.freeze({ assetIds: Object.freeze(["TER-007-A"]), selection: "fixed-authored-orientation", composite: true }),
  CLIFF_CORNER_OUTER_RIGHT: Object.freeze({ assetIds: Object.freeze(["TER-007-B"]), selection: "fixed-authored-orientation", composite: true }),
  CLIFF_CORNER_INNER_LEFT: Object.freeze({ assetIds: Object.freeze(["TER-007-C"]), selection: "fixed-authored-orientation", composite: true }),
  CLIFF_CORNER_INNER_RIGHT: Object.freeze({ assetIds: Object.freeze(["TER-007-D"]), selection: "fixed-authored-orientation", composite: true }),
});

export const TER007_VERTICAL_TURN_PAIRINGS = Object.freeze([
  Object.freeze({ upper: "TER-007-C", lower: "TER-007-B", turn: "left" }),
  Object.freeze({ upper: "TER-007-D", lower: "TER-007-A", turn: "right" }),
]);

const ROLE_TO_BAND = Object.freeze({
  CLIFF_FOOT: "CLIFF_FOOT",
  CLIFF_FACE: "CLIFF_FACE",
  CLIFF_RIDGE_TOP: "CLIFF_RIDGE_TOP",
});

const bandRank = new Map(DRAW_BANDS.map((band, index) => [band, index]));

function assertNonEmptyString(value, label) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(`${label} must be a non-empty string`);
  }
}

function stableStringify(value) {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value).sort().map((key) =>
      `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

// Small deterministic non-cryptographic hash; used only for stable variant choice.
function stableHash(text) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function validateCell(cell, label) {
  if (!cell || !Number.isInteger(cell.x) || !Number.isInteger(cell.y)) {
    throw new TypeError(`${label} must contain integer x and y coordinates`);
  }
}

function identityFor(featureId, intent) {
  const location = intent.sourceBoundary
    ? { boundary: intent.sourceBoundary }
    : { cell: intent.sourceCell };
  return `${featureId}|${stableStringify(location)}|${intent.role}|${intent.orientation ?? "none"}`;
}

/**
 * Build a deterministic semantic placement plan from explicit artwork intents.
 * It intentionally does not infer intents from cornerTopology or junction data.
 *
 * assetCatalog entries must be explicitly marked approved and role-compatible.
 * Test-only synthetic assets may be used in isolated unit tests; this function
 * does not approve real assets or their licenses.
 */
export function resolveCliffPlacementPlan({ documentId, feature, assetCatalog }) {
  assertNonEmptyString(documentId, "documentId");
  if (!feature || typeof feature !== "object") throw new TypeError("feature is required");
  assertNonEmptyString(feature.featureId, "feature.featureId");
  assertNonEmptyString(feature.featureType, "feature.featureType");
  assertNonEmptyString(feature.sourceRevision, "feature.sourceRevision");

  if (!Array.isArray(feature.footprint)) throw new TypeError("feature.footprint must be an array");
  feature.footprint.forEach((cell, index) => validateCell(cell, `footprint[${index}]`));

  if (!Array.isArray(feature.boundarySegments)) {
    throw new TypeError("feature.boundarySegments must be an array");
  }
  feature.boundarySegments.forEach((segment, index) => {
    if (!segment || !segment.start || !segment.end) {
      throw new TypeError(`boundarySegments[${index}] requires directed start and end`);
    }
    validateCell(segment.start.cell, `boundarySegments[${index}].start.cell`);
    validateCell(segment.end.cell, `boundarySegments[${index}].end.cell`);
    assertNonEmptyString(segment.start.edge, `boundarySegments[${index}].start.edge`);
    assertNonEmptyString(segment.end.edge, `boundarySegments[${index}].end.edge`);
  });

  if (!feature.collisionProfile || typeof feature.collisionProfile !== "object") {
    throw new TypeError("feature.collisionProfile must be explicit");
  }
  if (!Array.isArray(feature.placements)) throw new TypeError("feature.placements must be an array");
  if (!assetCatalog || typeof assetCatalog !== "object") {
    throw new TypeError("assetCatalog is required");
  }

  const seenIds = new Set();
  const placements = feature.placements.map((intent, index) => {
    if (!intent || typeof intent !== "object") throw new TypeError(`placements[${index}] is invalid`);
    const roleDefinition = CLIFF_ASSET_ROLE_MAP[intent.role];
    if (!roleDefinition) throw new TypeError(`Unsupported cliff artwork role: ${intent.role}`);
    // TER-007 composite corner band/overlap behavior is not owner-approved yet.
    const band = ROLE_TO_BAND[intent.role] ?? null;
    assertNonEmptyString(intent.assetRef, `placements[${index}].assetRef`);
    assertNonEmptyString(intent.assetRevision, `placements[${index}].assetRevision`);

    if (intent.sourceCell) validateCell(intent.sourceCell, `placements[${index}].sourceCell`);
    if (intent.sourceBoundary) {
      const boundary = intent.sourceBoundary;
      if (!boundary.start || !boundary.end) throw new TypeError("sourceBoundary requires directed start and end");
      validateCell(boundary.start.cell, "sourceBoundary.start.cell");
      validateCell(boundary.end.cell, "sourceBoundary.end.cell");
      assertNonEmptyString(boundary.start.edge, "sourceBoundary.start.edge");
      assertNonEmptyString(boundary.end.edge, "sourceBoundary.end.edge");
    }
    if (Boolean(intent.sourceCell) === Boolean(intent.sourceBoundary)) {
      throw new TypeError("each placement must specify exactly one of sourceCell or sourceBoundary");
    }

    const asset = assetCatalog[intent.assetRef];
    if (!asset || asset.approvalStatus !== "approved") {
      throw new TypeError(`Asset is missing or not approved: ${intent.assetRef}`);
    }
    if (!Array.isArray(asset.roles) || !asset.roles.includes(intent.role)) {
      throw new TypeError(`Asset role mismatch: ${intent.assetRef} cannot serve ${intent.role}`);
    }
    if (asset.revision !== intent.assetRevision) {
      throw new TypeError(`Asset revision mismatch: ${intent.assetRef}`);
    }

    const placementId = identityFor(feature.featureId, intent);
    if (seenIds.has(placementId)) throw new TypeError(`Duplicate placement identity: ${placementId}`);
    seenIds.add(placementId);

    const variants = Array.isArray(asset.variants) && asset.variants.length > 0
      ? [...asset.variants].sort()
      : [intent.assetRef];
    const variantKey = stableStringify({
      documentId,
      featureId: feature.featureId,
      placementId,
      assetRevision: intent.assetRevision,
    });
    const selectedAssetRef = variants[stableHash(variantKey) % variants.length];

    return Object.freeze({
      placementId,
      featureId: feature.featureId,
      role: intent.role,
      compositionKind: CLIFF_ASSET_ROLE_MAP[intent.role].composite ? "OPAQUE_COMPOSITE" : "SINGLE_ROLE_TILE",
      autoDecompose: false,
      assetRef: selectedAssetRef,
      sourceAssetRef: intent.assetRef,
      assetRevision: intent.assetRevision,
      authoredOrientation: intent.orientation ?? null,
      sourceCell: intent.sourceCell ?? null,
      sourceBoundary: intent.sourceBoundary ?? null,
      drawBand: band,
      drawBandStatus: band ? "OWNER_APPROVED" : "UNRESOLVED_OWNER_REVIEW_REQUIRED",
      variantKey,
      geometryStatus: "UNRESOLVED",
      sourceCrop: null,
      anchor: null,
      drawOffset: null,
      destinationBounds: null,
      clipPolicy: null,
      clipBounds: null,
    });
  });

  placements.sort((a, b) =>
    (bandRank.get(a.drawBand) ?? Number.MAX_SAFE_INTEGER)
      - (bandRank.get(b.drawBand) ?? Number.MAX_SAFE_INTEGER)
    || a.placementId.localeCompare(b.placementId));

  return Object.freeze({
    documentId,
    featureId: feature.featureId,
    featureType: feature.featureType,
    sourceRevision: feature.sourceRevision,
    collisionProfile: Object.freeze(structuredClone(feature.collisionProfile)),
    placements: Object.freeze(placements),
    geometryStatus: "UNRESOLVED",
  });
}

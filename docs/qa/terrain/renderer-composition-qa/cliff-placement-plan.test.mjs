import test from "node:test";
import assert from "node:assert/strict";
import {
  CLIFF_ASSET_ROLE_MAP,
  DRAW_BANDS,
  TER007_VERTICAL_TURN_PAIRINGS,
  resolveCliffPlacementPlan,
} from "./cliff-placement-plan.mjs";

const catalog = {
  "fixture:foot": { approvalStatus: "approved", revision: "fixture-r1", roles: ["CLIFF_FOOT"] },
  "fixture:face": { approvalStatus: "approved", revision: "fixture-r1", roles: ["CLIFF_FACE"] },
  "fixture:ridge": { approvalStatus: "approved", revision: "fixture-r1", roles: ["CLIFF_RIDGE_TOP"] },
  "fixture:corner": {
    approvalStatus: "approved", revision: "fixture-r1",
    roles: ["CLIFF_CORNER_OUTER_LEFT", "CLIFF_CORNER_OUTER_RIGHT", "CLIFF_CORNER_INNER_LEFT", "CLIFF_CORNER_INNER_RIGHT"],
    variants: ["fixture:corner-b", "fixture:corner-a"],
  },
};

function feature(placements = []) {
  return {
    featureId: "feature-01",
    featureType: "cliff",
    sourceRevision: "map-r7",
    footprint: [{ x: 2, y: 3 }],
    boundarySegments: [{
      start: { cell: { x: 2, y: 3 }, edge: "south" },
      end: { cell: { x: 2, y: 4 }, edge: "north" },
    }],
    collisionProfile: { walkableCells: [{ x: 2, y: 3 }], blockedCells: [{ x: 2, y: 4 }] },
    placements,
  };
}

const cell = { x: 2, y: 3 };
const makeIntent = (role, assetRef, extra = {}) => ({
  role, assetRef, assetRevision: "fixture-r1", sourceCell: cell, ...extra,
});

test("draw bands follow the owner-approved back-to-front semantic order", () => {
  assert.deepEqual(DRAW_BANDS, [
    "GROUND_BASE", "CLIFF_FOOT", "CLIFF_FACE", "CLIFF_RIDGE_TOP",
    "WORLD_OBJECTS", "EDITOR_SELECTION_AND_DEBUG",
  ]);
});

test("approved semantic asset mapping keeps TER-003/004/005 variants and fixed TER-007 orientations distinct", () => {
  assert.deepEqual(CLIFF_ASSET_ROLE_MAP.CLIFF_RIDGE_TOP.assetIds, ["TER-004-A", "TER-004-B", "TER-004-C", "TER-004-D"]);
  assert.deepEqual(CLIFF_ASSET_ROLE_MAP.CLIFF_FACE.assetIds, ["TER-003-A", "TER-003-B", "TER-003-C", "TER-003-D"]);
  assert.deepEqual(CLIFF_ASSET_ROLE_MAP.CLIFF_FOOT.assetIds, ["TER-005-A", "TER-005-B", "TER-005-C", "TER-005-D"]);
  assert.deepEqual(CLIFF_ASSET_ROLE_MAP.CLIFF_CORNER_OUTER_LEFT.assetIds, ["TER-007-A"]);
  assert.deepEqual(CLIFF_ASSET_ROLE_MAP.CLIFF_CORNER_OUTER_RIGHT.assetIds, ["TER-007-B"]);
  assert.deepEqual(CLIFF_ASSET_ROLE_MAP.CLIFF_CORNER_INNER_LEFT.assetIds, ["TER-007-C"]);
  assert.deepEqual(CLIFF_ASSET_ROLE_MAP.CLIFF_CORNER_INNER_RIGHT.assetIds, ["TER-007-D"]);
});

test("TER-007 vertical turn pairings preserve approved C-over-B and D-over-A topology", () => {
  assert.deepEqual(TER007_VERTICAL_TURN_PAIRINGS, [
    { upper: "TER-007-C", lower: "TER-007-B", turn: "left" },
    { upper: "TER-007-D", lower: "TER-007-A", turn: "right" },
  ]);
});

test("TER-007 placements are marked as opaque composites and never auto-decomposed", () => {
  const plan = resolveCliffPlacementPlan({
    documentId: "doc-A",
    feature: feature([makeIntent("CLIFF_CORNER_INNER_LEFT", "fixture:corner", { orientation: "C" })]),
    assetCatalog: catalog,
  });
  assert.equal(plan.placements[0].compositionKind, "OPAQUE_COMPOSITE");
  assert.equal(plan.placements[0].autoDecompose, false);
});

test("TER-007 composite band remains unresolved until its overlap mapping is approved", () => {
  const plan = resolveCliffPlacementPlan({
    documentId: "doc-A",
    feature: feature([makeIntent("CLIFF_CORNER_INNER_LEFT", "fixture:corner", { orientation: "C" })]),
    assetCatalog: catalog,
  });
  assert.equal(plan.placements[0].compositionKind, "OPAQUE_COMPOSITE");
  assert.equal(plan.placements[0].drawBand, null);
  assert.equal(plan.placements[0].drawBandStatus, "UNRESOLVED_OWNER_REVIEW_REQUIRED");
});

test("planner sorts placements by semantic band, independent of input order", () => {
  const intents = [
    makeIntent("CLIFF_RIDGE_TOP", "fixture:ridge"),
    makeIntent("CLIFF_FACE", "fixture:face"),
    makeIntent("CLIFF_FOOT", "fixture:foot"),
  ];
  const a = resolveCliffPlacementPlan({
    documentId: "doc-A", feature: feature(intents), assetCatalog: catalog,
  });
  const b = resolveCliffPlacementPlan({
    documentId: "doc-A", feature: feature([...intents].reverse()), assetCatalog: catalog,
  });
  assert.deepEqual(a.placements.map(p => p.drawBand), ["CLIFF_FOOT", "CLIFF_FACE", "CLIFF_RIDGE_TOP"]);
  assert.deepEqual(a.placements, b.placements);
});

test("variant choice is deterministic for the same document and feature identity", () => {
  const input = feature([makeIntent("CLIFF_CORNER_OUTER_LEFT", "fixture:corner", { orientation: "A" })]);
  const first = resolveCliffPlacementPlan({ documentId: "doc-A", feature: input, assetCatalog: catalog });
  const second = resolveCliffPlacementPlan({ documentId: "doc-A", feature: input, assetCatalog: catalog });
  assert.equal(first.placements[0].assetRef, second.placements[0].assetRef);
  assert.ok(["fixture:corner-a", "fixture:corner-b"].includes(first.placements[0].assetRef));
});

test("changing document identity may change the deterministic variant key", () => {
  const input = feature([makeIntent("CLIFF_CORNER_OUTER_RIGHT", "fixture:corner", { orientation: "B" })]);
  const a = resolveCliffPlacementPlan({ documentId: "doc-A", feature: input, assetCatalog: catalog });
  const b = resolveCliffPlacementPlan({ documentId: "doc-B", feature: input, assetCatalog: catalog });
  assert.notEqual(a.placements[0].variantKey, b.placements[0].variantKey);
});

test("placement identity includes authored orientation", () => {
  const a = resolveCliffPlacementPlan({
    documentId: "doc-A",
    feature: feature([makeIntent("CLIFF_CORNER_OUTER_LEFT", "fixture:corner", { orientation: "A" })]),
    assetCatalog: catalog,
  });
  const b = resolveCliffPlacementPlan({
    documentId: "doc-A",
    feature: feature([makeIntent("CLIFF_CORNER_OUTER_RIGHT", "fixture:corner", { orientation: "B" })]),
    assetCatalog: catalog,
  });
  assert.notEqual(a.placements[0].placementId, b.placements[0].placementId);
});

test("directed boundary identity preserves its full coordinates and edge direction", () => {
  const makeBoundaryIntent = (startX, startEdge, endX, endEdge) => ({
    role: "CLIFF_FACE", assetRef: "fixture:face", assetRevision: "fixture-r1",
    sourceBoundary: {
      start: { cell: { x: startX, y: 3 }, edge: startEdge },
      end: { cell: { x: endX, y: 4 }, edge: endEdge },
    },
  });
  const a = resolveCliffPlacementPlan({
    documentId: "doc-A", feature: feature([makeBoundaryIntent(2, "south", 2, "north")]), assetCatalog: catalog,
  });
  const b = resolveCliffPlacementPlan({
    documentId: "doc-A", feature: feature([makeBoundaryIntent(3, "south", 3, "north")]), assetCatalog: catalog,
  });
  const reversed = resolveCliffPlacementPlan({
    documentId: "doc-A", feature: feature([makeBoundaryIntent(2, "north", 2, "south")]), assetCatalog: catalog,
  });
  assert.notEqual(a.placements[0].placementId, b.placements[0].placementId);
  assert.notEqual(a.placements[0].placementId, reversed.placements[0].placementId);
});

test("duplicate placement identities are rejected", () => {
  const intent = makeIntent("CLIFF_FACE", "fixture:face");
  assert.throws(() => resolveCliffPlacementPlan({
    documentId: "doc-A", feature: feature([intent, intent]), assetCatalog: catalog,
  }), /Duplicate placement identity/);
});

test("unapproved assets and role mismatches are rejected", () => {
  const unapprovedCatalog = {
    ...catalog,
    "fixture:face": { ...catalog["fixture:face"], approvalStatus: "candidate" },
  };
  assert.throws(() => resolveCliffPlacementPlan({
    documentId: "doc-A",
    feature: feature([makeIntent("CLIFF_FACE", "fixture:face")]),
    assetCatalog: unapprovedCatalog,
  }), /not approved/);
  assert.throws(() => resolveCliffPlacementPlan({
    documentId: "doc-A",
    feature: feature([makeIntent("CLIFF_RIDGE_TOP", "fixture:face")]),
    assetCatalog: catalog,
  }), /role mismatch/);
});

test("directed boundaries require explicit integer cells and edge names", () => {
  const bad = feature([{
    role: "CLIFF_FACE", assetRef: "fixture:face", assetRevision: "fixture-r1",
    sourceBoundary: { start: { cell: { x: 1.5, y: 2 }, edge: "east" }, end: { cell, edge: "west" } },
  }]);
  assert.throws(() => resolveCliffPlacementPlan({ documentId: "doc-A", feature: bad, assetCatalog: catalog }), /integer x and y/);
});

test("exactly one source cell or directed boundary is required", () => {
  const neither = { role: "CLIFF_FACE", assetRef: "fixture:face", assetRevision: "fixture-r1" };
  assert.throws(() => resolveCliffPlacementPlan({
    documentId: "doc-A", feature: feature([neither]), assetCatalog: catalog,
  }), /exactly one/);
});

test("collision profile passes through independently of visual role", () => {
  const input = feature([makeIntent("CLIFF_RIDGE_TOP", "fixture:ridge")]);
  const plan = resolveCliffPlacementPlan({ documentId: "doc-A", feature: input, assetCatalog: catalog });
  assert.deepEqual(plan.collisionProfile, input.collisionProfile);
  assert.equal(plan.placements[0].role, "CLIFF_RIDGE_TOP");
  assert.equal(plan.geometryStatus, "UNRESOLVED");
});

test("geometry stays explicitly unresolved; planner invents no crop or anchor values", () => {
  const plan = resolveCliffPlacementPlan({
    documentId: "doc-A",
    feature: feature([makeIntent("CLIFF_FACE", "fixture:face")]),
    assetCatalog: catalog,
  });
  const placement = plan.placements[0];
  assert.equal(placement.geometryStatus, "UNRESOLVED");
  assert.equal(placement.sourceCrop, null);
  assert.equal(placement.anchor, null);
  assert.equal(placement.drawOffset, null);
  assert.equal(placement.destinationBounds, null);
  assert.equal(placement.clipPolicy, null);
  assert.equal(placement.clipBounds, null);
});

test("missing explicit collision profile is rejected", () => {
  const input = feature([makeIntent("CLIFF_FACE", "fixture:face")]);
  delete input.collisionProfile;
  assert.throws(() => resolveCliffPlacementPlan({ documentId: "doc-A", feature: input, assetCatalog: catalog }), /collisionProfile must be explicit/);
});

# Vendrith World Core ↔ Map Editor Boundary Audit

- **Date:** 2026-12-10
- **Repository inspected:** `Map-editor-vendrith`
- **Branch observed:** `main`
- **Purpose:** Verify whether this repository contains the implementation of the licensed Vendrith World Core or only supporting editor infrastructure.
- **Disposition:** **BOUNDARY DOCUMENTED — CORE IMPLEMENTATION NOT PRESENT IN THIS REPOSITORY**

## 1. Executive finding

The inspected repository is named and structured as **Vendrith Map Editor**. Its current implementation includes a React/Vite editor application and a framework-neutral editor-state subsystem under `editor/core/`.

The presence of a directory named `editor/core/` does **not** establish that it is the Vendrith World game engine or the canonical Vendrith World Core described by the owner. The code and documentation inspected describe editor lifecycle, map snapshots, history, recovery, persistence, provenance, and map-object contracts.

No evidence in the inspected repository establishes a game-engine core with game bootstrapping, game loop, simulation, gameplay systems, or a multi-game host/runtime. This is a bounded finding about this repository, not a claim that such code does not exist elsewhere.

## 2. Repository evidence

| Evidence | What it establishes | What it does not establish |
|---|---|---|
| Root `package.json` | Project package is named `vendrith-map-editor`; React and Vite are the application stack | A game-engine package or canonical game core |
| Root `README.md` | Repository is a dedicated Map Editor and asset-custody workspace; World of Vendrith integration is a separate workstream | That this repository implements the game engine |
| `editor/README.md` | `editor/core/` contains combined-state revision/history/recovery, map snapshot, persistence, provenance, and editor runtime services | Game loop, simulation, game boot, or multi-game runtime |
| `editor/core/map-editor-runtime.mjs` | Framework-neutral editor lifecycle coordinator | Vendrith World game runtime |
| `app/src/App.tsx` and `app/src/MapCanvas.tsx` | Map Editor UI and canvas boundary | Full game rendering/simulation engine |
| `docs/architecture/OBJECT-SYSTEM-ARCHITECTURE-BASELINE-2026-11-27.md` | Map objects are an editor document concern; placement/rendering semantics remain gated | General game entity/component or gameplay runtime |

## 3. License-to-code alignment result

The owner-confirmed license model is:

1. One canonical Vendrith World Core.
2. Multiple distinct games may be built using that same core.
3. Those games may be sold and monetized.
4. Use of covered core/materials is limited to the Vendrith World ecosystem.
5. Standalone redistribution of the core and covered source asset packs is not granted without separate written permission.

These are recorded as owner policy decisions in the license draft. However, **the actual canonical Vendrith World Core source has not been identified or inspected in this repository**. Therefore, no source-code file list, module boundary, API surface, game-host contract, or implementation-level enforcement can responsibly be attached to the license yet.

The Map Editor is treated as a separate supporting tool. Its source code is not automatically declared to be part of the licensed game-engine core merely because it is in the Vendrith project family. Its own licensing and distribution status should be decided separately if needed.

## 4. Required evidence from the canonical core repository

Before claiming implementation alignment, inspect the actual Vendrith World Core repository and identify:

- Canonical repository, branch, and commit.
- Core entry point and boot/lifecycle contract.
- Runtime/game-loop ownership, if implemented.
- Shared systems/services that every game consumes.
- Game-specific extension or registration boundary.
- Asset loading and content-pack boundary.
- Build and distribution boundary between the core and finished games.
- Tests proving that more than one game configuration can use the same core without creating a forked core.
- Third-party dependencies and their license notices.

Do not infer these capabilities from names, plans, or the Map Editor implementation. If a capability is not implemented, mark it as planned or not present.

## 5. Safe next action

Open or connect the existing Codespace/workspace containing the canonical **World-of-vendrith** source repository through the already-authorized Desktop Commander connection. Then perform a read-only architecture and license-scope audit first.

Do not copy editor modules into the game repository, merge repositories, alter runtime code, or change branches as part of this audit. Any implementation change requires a separately agreed scope.

## 6. Final status

- Owner license model: RECORDED.
- Map Editor role: SUPPORTING EDITOR TOOL, separate from the game core.
- Vendrith World Core implementation in this repository: NOT FOUND.
- License-to-core source mapping: BLOCKED pending inspection of the canonical core repository.
- Code changes to game runtime: NONE.
- Commit/push/merge/deploy: NONE.


## 7. Owner repository strategy update — 2026-12-11

This section supersedes the proposed next action in Section 5 and the repository-inspection dependency in Section 6 for the current workstream. The owner has directed that all current Map Editor, Vendrith Terrain, licensing, and governance work remain in `Map-editor-vendrith`. Do not move these files or this work into the existing `World-of-vendrith` repository.

After the Map Editor work is completed, the owner intends to create a separate repository named `Vendrith World Building` to bring together all Vendrith ecosystem components. That future repository does not exist as part of this action and must not be assumed created. Until it is explicitly created and its scope is approved, `Map-editor-vendrith` remains the active work location. This is a repository-placement decision; it does not change the technical finding that the current Map Editor code is not, by itself, evidence of the canonical game-engine core.

No repository migration, file move, branch operation, commit, push, or integration is authorized by this update.

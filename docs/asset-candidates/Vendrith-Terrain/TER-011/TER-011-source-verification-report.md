# TER-011 Source Verification Evidence Report

- **Project:** Vendrith Map Editor
- **Asset Series:** `TER-011` — Shallow Water <-> Deep Water Transition
- **Verification Timestamp:** `2026-12-10 15:19:46 UTC`
- **Execution Environment:** Python `3.10.16` on `Linux 4.19.0-gvisor (x86_64)`, workspace `/home/bard`
- **Classification:** `CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`

---

## 1. Source Location & Binary Identity Comparison

The approved immutable source tiles `TER-009A-shallow-water.png` and `TER-009B-deep-water.png` were located inside the approved `TER-009` archive at `/home/bard/TER-009-water-deliverables-corrected.zip` (also mirrored at `/home/bard/TER-009-water-qa-correction/TER-009-water-deliverables-corrected.zip` and `/home/bard/TER-009-water-qa-correction/final/TER-009-water-deliverables-corrected.zip`).

| Source ID | Located Path | Actual Byte Size | Expected SHA-256 | Actual Calculated SHA-256 | Byte-Identical Match | Final Result |
| :--- | :--- | ---: | :--- | :--- | :--- | :--- |
| `TER-009A` | `/home/bard/TER-009-water-deliverables-corrected.zip::TER-009A-shallow-water.png` | `2,403` | `4695b1f4bc99c45ce292c100ea57bfecfba052a782d7c9717d6dc6261d1f452a` | `4695b1f4bc99c45ce292c100ea57bfecfba052a782d7c9717d6dc6261d1f452a` | `YES` | **PASS** |
| `TER-009B` | `/home/bard/TER-009-water-deliverables-corrected.zip::TER-009B-deep-water.png` | `2,195` | `df935a763f3e3b9fedd4cc245d2b3f7ba8e49c254eae983b88ffeddf33bd6e09` | `df935a763f3e3b9fedd4cc245d2b3f7ba8e49c254eae983b88ffeddf33bd6e09` | `YES` | **PASS** |

---

## 2. Verification Script & Recorded Output

### Command / Script Executed

```python
import zipfile, hashlib

with zipfile.ZipFile("/home/bard/TER-009-water-deliverables-corrected.zip", "r") as zf:
    shw_bytes = zf.read("TER-009A-shallow-water.png")
    dpw_bytes = zf.read("TER-009B-deep-water.png")

print("TER-009A:", len(shw_bytes), hashlib.sha256(shw_bytes).hexdigest())
print("TER-009B:", len(dpw_bytes), hashlib.sha256(dpw_bytes).hexdigest())
```

### Actual Recorded Output

```text
TER-009A: 2403 4695b1f4bc99c45ce292c100ea57bfecfba052a782d7c9717d6dc6261d1f452a
TER-009B: 2195 df935a763f3e3b9fedd4cc245d2b3f7ba8e49c254eae983b88ffeddf33bd6e09
```

---

## 3. Explicit Limitations

- **Repository Inspection Scope:** The `World-of-vendrith` Git repository is not mounted inside this sandboxed runtime (`/home/bard` contains no `.git` directory). Accordingly, repository-level Git state, Map Editor runtime/resolver files, and external repository branches were not directly inspected in this environment.
- **Local Artifact Scope:** Local archives in `/home/bard` (`TER-009-water-deliverables-corrected.zip`, `TER-010-sand-shallow-water-transition-deliverables-corrected.zip`, and `TER-008-sand-base-deliverables.zip`) were verified untouched in place.

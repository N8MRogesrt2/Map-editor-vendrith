# Vendrith Terrain Consolidated Package Manifest (`TER-001` – `TER-007`)

- **Package Name:** `Vendrith-Terrain-TER-001-TER-007`
- **Package Version:** `1.0.0-consolidated-staging`
- **Target Repository (Future Staging):** `Map-editor-vendrith` (`NOT INTEGRATED` — zero commit, push, merge, or deploy executed)
- **Outer ZIP Checksum Policy:** Outer ZIP byte size and SHA-256 digest are computed directly upon final packaging and reported in the handover summary (not embedded inside internal files to avoid self-referential hash invalidation).

---

## 1. Summary Matrix (`TER-001` – `TER-007`)

| Folder | Asset Name | Selected Version | Source Archive(s) | Source Archive SHA-256 | Approval Status | License Status | QA Status | Repo / Runtime |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `TER-001/` | Walkable Grass Base (Canonical ID: VMA-GRASS-003) | v1.0 (VMA-GRASS-003) | `VMA-GRASS-003.zip` (56,844 B) | `6926873d679d35e419cff8ce3bf2aaeac4aec350de82326479fdd0a3b18f8477` | CANDIDATE — QA_PENDING (Awaiting Owner Sign-Off) | `UNKNOWN` | CONDITIONAL PASS (64x64 RGBA, 8 colors; native high-contrast turf grammar) | `NOT INTEGRATED` / `NOT TESTED` |
| `TER-002/` | Dirt Base (Walkable Dirt Ground) | v2 | `TER-002-dirt-base-v2.zip` (30,372 B) | `1583b1e1d9afad3882cda4d069e12a12913ffcbcfd50711b2aef9e497902ab83` | CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL | `UNKNOWN` | PASS (64x64 RGBA, 8 colors; reduces v1 blotch & pebble periodicity; walkable ground distinct from TER-003 cliff face) | `NOT INTEGRATED` / `NOT TESTED` |
| `TER-003/` | Dirt Cliff Face (Vertical Non-Walkable Cliff Wall) | v4 (Multi-Variant Set A, B, C, D) | `TER-003-dirt-cliff-face-v4.zip` (53,905 B) | `ced0ff731be8beab17cbfb30b3df9972159d65049f6032a1c135df02334ee290` | CANDIDATE — PENDING PROJECT OWNER REVIEW | `UNKNOWN` | TECHNICAL & VISUAL PASS (4 variants A-D, 64x64 RGBA, 8 colors; staggered geological strata; 0.00 self-wrap seam delta) | `NOT INTEGRATED` / `NOT TESTED` |
| `TER-004/` | Grass Edge / Cliff Top Transition | v1.0 (qa-revision2 + visual-arrangement-audit-revision1) | `TER-004-grass-edge-cliff-top-v1-qa-revision2.zip` (133,530 B)<br>`TER-004-visual-arrangement-audit-revision1.zip` (496,247 B) | `8011b9a80395de6abca2ffe0d759e68f6827264a119cf5e2221982098cec2059`<br>`b942580018e414ee80b59d1564800efe80a7b3edc1b5ea3c0c7ec31bfcf7a2ea` | CANDIDATE — ARCHIVE INTEGRITY RECONCILIATION COMPLETE — AWAITING OWNER REVIEW | `UNKNOWN` | VISUAL ARRANGEMENT APPROVED WITH CAVEATS (4 variants A-D, 16 colors; 0 px lip jump; avoid adjacent X-X placement on ridges >= 4 tiles) | `NOT INTEGRATED` / `NOT TESTED` |
| `TER-005/` | Dirt Cliff Foot Transition | v1.0 | `TER-005-dirt-cliff-foot-transition-v1.0.zip` (48,666 B) | `5580cb68096169eda9ee544ce3f4cbad65857d0ddfe5bbbf60f30ead312c00af` | CANDIDATE — PENDING OWNER REVIEW | `UNKNOWN` | PASS (4 variants A-D, 64x64 RGBA, 8-12 colors <= 16; bottom row y=63 matches TER-002 top row y=0) | `NOT INTEGRATED` / `NOT TESTED` |
| `TER-006/` | Snow Terrain | v1.0 Revision 1 (Documentation Corrected Final) | `TER-006-revision1-correction1-final.zip` (65,433 B) | `9d6d096a69bdef4afb34ff39333082bce5e4e1784d1cb994fe770afa80fbbdf6` | CANDIDATE — REVISION 1 — DOCUMENTATION CORRECTED — AWAITING OWNER REVIEW | `UNKNOWN` | PASS (self-wrap 0.00, 8 colors S0-S7) / PASS WITH CAVEATS (Normal <-> Compact texture-frequency transitions) | `NOT INTEGRATED` / `NOT TESTED` |
| `TER-007/` | Dirt Cliff Corner Transitions | v1.0 | `TER-007-dirt-cliff-corner-transitions-v1.0.zip` (84,985 B) | `2fcb66da77ea553960e7da68af0336473f7ba04fd2604cd0d3d913604b494645` | CANDIDATE — NOT INTEGRATED — AWAITING OWNER REVIEW | `UNKNOWN` | PASS (4 variants A-D outer/inner left/right corners, 64x64 RGBA, 14-15 colors <= 16; non-mirrored directional lighting) | `NOT INTEGRATED` / `NOT TESTED` |

---

## 2. Revision Selection Rationale & Governance Notes

- **`TER-001` (Walkable Grass Base (Canonical ID: VMA-GRASS-003)):** No separate file named TER-001.zip exists in project archives; VMA-GRASS-003 (grass_base.png) is the canonical walkable grass base tile preceding TER-002 across all Vendrith Terrain Pack specifications and seam audits.
- **`TER-002` (Dirt Base (Walkable Dirt Ground)):** Selected v2 (TER-002-dirt-base-v2.zip) over superseded v1 (TER-002.zip). Note TER-002-dirt-base-v2.zip.zip is merely a nested wrapper container with identical 7 internal payloads.
- **`TER-003` (Dirt Cliff Face (Vertical Non-Walkable Cliff Wall)):** Selected v4 over v1 (single base), v2 (single base), and v3 (4 variants with horizontal stripe banding). v4 resolves horizontal strata repetition with staggered 14-22 px shelves. TER-003-dirt-cliff-face-v4.zip.zip contains identical 10 payloads.
- **`TER-004` (Grass Edge / Cliff Top Transition):** All 7 PNGs are byte-identical across v1, qa-revision1, and qa-revision2. Selected qa-revision2 for complete provenance & archive reconciliation docs, paired with visual-arrangement-audit-revision1 in subdirectory TER-004-visual-arrangement-audit-revision1/.
- **`TER-005` (Dirt Cliff Foot Transition):** Single canonical archive TER-005-dirt-cliff-foot-transition-v1.0.zip preserved intact with all 10 files.
- **`TER-006` (Snow Terrain):** Selected TER-006-revision1-correction1-final.zip (reconciled against audited TER-006 revisi.zip, 65,898 bytes, SHA-256 6b408bb1e83cdec61aaaab8d9de60d56e65ab88069bc6ecd397c94d5b0456cd7). All 6 PNGs are byte-identical to baseline.
- **`TER-007` (Dirt Cliff Corner Transitions):** Selected TER-007-dirt-cliff-corner-transitions-v1.0.zip (84,985 bytes). Note TER-007.zip (95,256 bytes) has identical 10 internal payloads with higher container overhead.

---

## 3. Complete File Inventory & SHA-256 Digests per Folder

### `TER-001/` — Walkable Grass Base (Canonical ID: VMA-GRASS-003) (`7` files)

| Path in ZIP | Size (Bytes) | SHA-256 Digest |
| :--- | :---: | :--- |
| `TER-001/ASSET_METADATA.txt` | `652` | `ef81e5f142a1fb89da16acc802b4b0760e99496873c31ba9eeffa91cb620e42f` |
| `TER-001/SHA256SUMS.txt` | `271` | `30a182c2953f6930c72bc924aa202a5db7680947ac32fd9590b32b4489a41845` |
| `TER-001/grass_base.png` | `5048` | `97682afaae999f282d06047b590d0725accb484c3c9735827a58291a8f573a32` |
| `TER-001/grass_max_delta_investigation_report_v1.md` | `4060` | `b2af50542bd62c09ab33afbc16fd8575877628dba4bd7a7f7877888a86cd4185` |
| `TER-001/grass_seam_diagnostic_report_v1.md` | `6253` | `934ad0516ffdb86997db85348e5c51bbd22cab97bd37f73a3f22e6cd41f902fb` |
| `TER-001/preview_3x3_native_192x192.png` | `15684` | `de4ffd0cdb0e0de50d77fd681da791c336f2c4e798b327f4486262f52d09b2f0` |
| `TER-001/qa_preview_sheet_final.png` | `46015` | `3d0e81e4dfbabc0d8480dd13318e1f76823994dccece1b40adf2cb3a1b8e624d` |

### `TER-002/` — Dirt Base (Walkable Dirt Ground) (`7` files)

| Path in ZIP | Size (Bytes) | SHA-256 Digest |
| :--- | :---: | :--- |
| `TER-002/SHA256SUMS.txt` | `273` | `7500c3ac70ae71fa3bd12709c7311aaf416c981cbe0e477b0ec1a86ac006635e` |
| `TER-002/dirt_base_v2.png` | `2459` | `c5ffea87b4dd5515801a49a2e6ee43c4bc5413e1acd952a13ad4499e43dddfc9` |
| `TER-002/dirt_base_v2_metadata.txt` | `768` | `aac025b2ec0367350d4e37ba8b9cf12530af33d6703bcbf9dd6b08ae5cc1fa1f` |
| `TER-002/dirt_base_v2_seam_diagnostic.md` | `1213` | `50861c710430c35fd5625e2b82253b5943caae3e376a1b27838c3d80279f2b00` |
| `TER-002/dirt_base_v2_visual_qa.md` | `1587` | `83ed88e75c33b48132fd21902f759ec3e4b95d23a32df1aab1e5f768594acf7f` |
| `TER-002/preview_3x3_dirt_base_v2.png` | `8158` | `42d2dc4475b0d3daa2e765d0962e4bc97b323be4469bcb3bb2d0c84633a0c1e3` |
| `TER-002/preview_5x5_dirt_base_v2.png` | `15026` | `648a04e5ca6a7ca5ce06ea896f20c4be80dafbfba0d2f2c18466a5f039dc4d5f` |

### `TER-003/` — Dirt Cliff Face (Vertical Non-Walkable Cliff Wall) (`10` files)

| Path in ZIP | Size (Bytes) | SHA-256 Digest |
| :--- | :---: | :--- |
| `TER-003/SHA256SUMS.txt` | `560` | `de0781522c2a49b5baa30ec3a775c80da0e0f08ba3ba16fca09ec4802217f915` |
| `TER-003/dirt_cliff_face_A_v4.png` | `1546` | `fa0c6d81a2738edc174e7326b079ff2f1128a48a99015bc8089284d58d29eb53` |
| `TER-003/dirt_cliff_face_B_v4.png` | `1701` | `baa3ac5ab5ff474a6f3cb24b82aabf623069143962a7e1a346c2c1258709d238` |
| `TER-003/dirt_cliff_face_C_v4.png` | `1871` | `b48ce454545585bba191557ce475beef6d5ee041c893192125e648b47b655774` |
| `TER-003/dirt_cliff_face_D_v4.png` | `1732` | `aa91957329845e13a902b673857b994bee2b1ad816a05c6bc7a9a62b39e5e195` |
| `TER-003/dirt_cliff_face_metadata.txt` | `1482` | `7b84113ab9fd61d459334a167032c4a48e0aab13d23d8cdc5dc54e2ebe89a589` |
| `TER-003/dirt_cliff_face_preview_3x3.png` | `11522` | `a03a788bbebdf2c0466a7d588a8386a9c7e881dde580c1d50ab83aed5eebf7a8` |
| `TER-003/dirt_cliff_face_preview_5x5.png` | `25284` | `5132127224dad241917d9a22400aa7042cfd09acb386ad535eb5233c5134b60c` |
| `TER-003/dirt_cliff_face_seam_diagnostic.md` | `4088` | `0e190dac8b1ac607a8de33a764a0d34310ea54c761be64e5a1636371031fc132` |
| `TER-003/dirt_cliff_face_visual_qa.md` | `2813` | `0b0f0d907f4f0b33e86869741ee32640a3bce07464e171b7426d5dfa646ebd9a` |

### `TER-004/` — Grass Edge / Cliff Top Transition (`21` files)

| Path in ZIP | Size (Bytes) | SHA-256 Digest |
| :--- | :---: | :--- |
| `TER-004/SHA256SUMS` | `1106` | `d0059e759d7ef32b5b15ff62e69a91b10704f9cbdd7895e955fbd14ef7a38f89` |
| `TER-004/TER-004-A.png` | `3599` | `a6288244d0682263ff267b016b3dab691a36450074ba7d324e4673f542910436` |
| `TER-004/TER-004-B.png` | `3721` | `7874f4a2583763410778740858d0d6d39082fd56a196c7dff2857df8b4896604` |
| `TER-004/TER-004-C.png` | `3672` | `3f9e89c647955dd879afcd79fcba9b00f058d35b65920f2bb5621aa9982a0beb` |
| `TER-004/TER-004-D.png` | `3812` | `d7aed42325edb34b5df0ae8bc3fd1b5a18e8c18cf3d198e8df9178473a80493d` |
| `TER-004/TER-004-visual-arrangement-audit-revision1/SHA256SUMS` | `558` | `f6e545bf5b82049adf473f2bbfa8737de20b594d1566193ae674dd2b86cf193e` |
| `TER-004/TER-004-visual-arrangement-audit-revision1/arrangement_audit_report.md` | `10328` | `f4bbcb1ad6a860f71be190d34ba2f4613318facd16a1d17e610d12b769f7ddbe` |
| `TER-004/TER-004-visual-arrangement-audit-revision1/arrangement_preview_01.png` | `257207` | `cd0b6acdb5452d1656392179581e01ac894380033c441e9ad59bb375497a1db4` |
| `TER-004/TER-004-visual-arrangement-audit-revision1/arrangement_preview_02.png` | `233364` | `9d8adeba56d0235b671a978de7583ae66f13a96861d38ac3a59751210bd70bd7` |
| `TER-004/TER-004-visual-arrangement-audit-revision1/arrangement_preview_03.png` | `41068` | `7b669d699863eaa7d4569ac12d6a4b3dd6da2bacfe02274b438355a27ed603ce` |
| `TER-004/TER-004-visual-arrangement-audit-revision1/revision_changelog.md` | `2640` | `6411ad8d338a913606177c404c226b9b91e7a04d5682d994c63af2352750f1a8` |
| `TER-004/TER-004-visual-arrangement-audit-revision1/variant_repetition_analysis.md` | `5168` | `e8dad4f70c21bb57af8e380683a83c4e2e8abd111da040a2ea2c01a02b9cccf3` |
| `TER-004/archive_integrity_reconciliation.md` | `11778` | `c32bc1b191d75d72aa5707ec9e30feb04747cd766fbc99e1b3d6a2fe92626b30` |
| `TER-004/metadata.json` | `13292` | `4f107175ce6261486366e16cc9065d2c37b02ca466dcdd1548dd6a95e968ea51` |
| `TER-004/pixel_provenance_audit.md` | `8135` | `780c777e4de3aa4ab1d537c4455a6ad5d661de0ba52752f0c6a8dd6fdc79f572` |
| `TER-004/preview_3x3.png` | `17286` | `e54ff17ddc425966d7a23c6313418be403702da61684abfe11fcfae9f50e7cec` |
| `TER-004/preview_5x5.png` | `33333` | `f8f1d890b8407f97155faad0ab569c88fe897d2fa5cc454b85a06b8dcfcc0d17` |
| `TER-004/revision_changelog.md` | `5917` | `1b494dc9ea6800f411b59cf95b6914c3cbbcdf326bfbea406b27b77b0630b8f5` |
| `TER-004/seam_diagnostic.md` | `6907` | `2f4d9bcb464fd20fbad3fbb272c63605c46ca8437e07cc8fab83859fd45ffd28` |
| `TER-004/variant_comparison.png` | `48976` | `dcc8cceca9a052edc2a364504ea4b281d06432f6eadb1bd009afcc90b9a5aea5` |
| `TER-004/visual_qa_report.md` | `4726` | `49b2150eb590510f85643c11151e85b7b5d458b2d8ba2047a1e71477e9bbd1ac` |

### `TER-005/` — Dirt Cliff Foot Transition (`10` files)

| Path in ZIP | Size (Bytes) | SHA-256 Digest |
| :--- | :---: | :--- |
| `TER-005/SHA256SUMS.txt` | `767` | `50f447e61c91f8ed9eecb1183ea786f53c0e6aea47b01ab72da27e71840c0c1e` |
| `TER-005/TER-005-A.png` | `2533` | `9f511bc375027cf6ed1b84e2ac4a2adc2bb2114b52272fa028b2502a1c856a50` |
| `TER-005/TER-005-B.png` | `2469` | `21bc169b89a3de39db8b17ca74519c6f01e32c34478c5cc5f3df63f7f008efa3` |
| `TER-005/TER-005-C.png` | `2525` | `fb9bac3c40c56d332524d751b626d3edc297a239d95e143e4c1b99f262e30da3` |
| `TER-005/TER-005-D.png` | `2517` | `d2942161db58e2a0be8d04c3e757460c69f6719c9fc2eecd509c3359de3870c9` |
| `TER-005/TER-005_metadata.txt` | `1432` | `855f7577f3a7d653fde92263cba1e6ab2f243fc976c5e1877e44a7436012ccf8` |
| `TER-005/TER-005_preview_3x3.png` | `12022` | `90cc88ee139a5224e266b272c671cd881099583e5d6b225bc81b6a2da7f7b118` |
| `TER-005/TER-005_preview_5x5.png` | `23950` | `e0a36ecdf854b95a3f99edcdab381f7dabd057b56543e88d60c98e2990174f18` |
| `TER-005/TER-005_seam_diagnostic.md` | `495` | `fcd266f8d5c6ee2e2a07f4d9572d9e87820fb50180c516e192d2a947333a2ce8` |
| `TER-005/TER-005_visual_qa.md` | `795` | `8be059064f13888158a04b73bf0dea996ed3ced489d969a8199a603b8d182b81` |

### `TER-006/` — Snow Terrain (`10` files)

| Path in ZIP | Size (Bytes) | SHA-256 Digest |
| :--- | :---: | :--- |
| `TER-006/SHA256SUMS.txt` | `767` | `d1416d30c5675ac5ca1668746855197af541bf00f9b0cc6a4356b2cda3677c65` |
| `TER-006/TER-006-A.png` | `1692` | `7f49ec1dd8a4efea1787b7f01bba28fe2d43347ee1bd2278b25dc2403a8f779b` |
| `TER-006/TER-006-B.png` | `1591` | `86bd000a7c86e5906c673a8f70b0f2183ea53ba92e84658455018d3ba9eaa005` |
| `TER-006/TER-006-C.png` | `2714` | `9f55d7cdae42e6a698d5be71c8462b6ce3b4d75628d642e2352bf4df068d6771` |
| `TER-006/TER-006-D.png` | `2565` | `bf1262d60105ee34efeb19c55a34b2393436784f5b8f81db4ee4501af5ffd57b` |
| `TER-006/TER-006_metadata.txt` | `4408` | `b14f4bdd236edeb258b1a346895d130f19ba1e24e626f470081c624e5eee3d8d` |
| `TER-006/TER-006_preview_3x3.png` | `14452` | `4abe4f2a6d13d08b784289c2f7dc008353316d32342b582318bdd16ec026d703` |
| `TER-006/TER-006_preview_5x5.png` | `36441` | `f18b27de08829640d9806b1eb8dbacb5cd5c4d588d6fb932f8b536d8de216dab` |
| `TER-006/TER-006_seam_diagnostic.md` | `12129` | `0966a78bc366a55d81bf78980e73bb8e86821dc630dd56fca37b0088950c9ddc` |
| `TER-006/TER-006_visual_qa.md` | `7326` | `91cc6ef365de88e311cc1ef4c9537e78492d90920fac916f655a2b3329a0d181` |

### `TER-007/` — Dirt Cliff Corner Transitions (`10` files)

| Path in ZIP | Size (Bytes) | SHA-256 Digest |
| :--- | :---: | :--- |
| `TER-007/SHA256SUMS.txt` | `767` | `4489830d6f4ebf706547eaa3766c464537f1af11e19df06a2e61f884a770d9c0` |
| `TER-007/TER-007-A.png` | `3008` | `c5dc70f2b052622bfd5d932bf0bcc124603176f1d261e2891f8637aa563a8c7c` |
| `TER-007/TER-007-B.png` | `2800` | `8c6f9f897b18a099957173ea36b8ec9e106e928d37903cbcaf9feac4cf57080c` |
| `TER-007/TER-007-C.png` | `4351` | `317058624f7eac6bd47e21f2312a38b5d0fa2d944202de5519b7911e48e9ad48` |
| `TER-007/TER-007-D.png` | `4584` | `93ddcd9187b95a4115ad5d73fddeb95dec09613a9e20a76ea27a8546e627cf54` |
| `TER-007/TER-007_metadata.txt` | `2542` | `836ec48b4cd20556279a640ac7d88f8d678c460fe0cae983d5081497f56f4f11` |
| `TER-007/TER-007_preview_3x3.png` | `21082` | `f9969f62a4efa3098839ce564a2ea0aacb041d084456511af93616a4e3ee9aff` |
| `TER-007/TER-007_preview_5x5.png` | `47640` | `b5b5f6c5d923af87cd6dadb9b62360d47f001332f8da7f23811e038f3ebcdf2e` |
| `TER-007/TER-007_seam_diagnostic.md` | `3707` | `85e081f1b49e03908139a5681d120fb5dcd616872672a210f27a664d7d58fc5a` |
| `TER-007/TER-007_visual_qa.md` | `3477` | `95e89229958e1fbe55092be240c705223fc0c504f1bc7401125e2718620efa52` |


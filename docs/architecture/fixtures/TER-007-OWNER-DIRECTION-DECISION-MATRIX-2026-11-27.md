# TER-007 Owner Direction Decision Matrix

Date: 2026-11-27  
Status: **REVIEW TEMPLATE — NOT OWNER-APPROVED — NO VARIANT LOOKUP ASSERTIONS**

This matrix is the compact sign-off companion to `TER-007-OWNER-DIRECTION-REFERENCE-DECISION-2026-11-27.md`.

## A. Reference frame sign-off

| Decision | Owner entry |
|---|---|
| Selected frame (R1–R5 or custom) | OPEN |
| Observer/view direction or basis definition | OPEN |
| Definition of left | OPEN |
| Definition of right | OPEN |
| How frame remains deterministic around the entire perimeter | OPEN |
| Can every supported turn be assigned exactly one A/B/C/D role? | OPEN |
| Are any directed turns unsupported? | OPEN |
| Unsupported-turn fallback | OPEN |

## B. Eight-row variant sign-off

| Incoming | Outgoing | Class (verified) | Approved variant (A/B/C/D or UNSUPPORTED) | Fallback if unsupported |
|---|---|---|---|---|
| E | N | Convex | OPEN | OPEN |
| E | S | Concave | OPEN | OPEN |
| W | N | Concave | OPEN | OPEN |
| W | S | Convex | OPEN | OPEN |
| N | E | Concave | OPEN | OPEN |
| N | W | Convex | OPEN | OPEN |
| S | E | Convex | OPEN | OPEN |
| S | W | Concave | OPEN | OPEN |

Validation rule for owner response: convex rows may select only A or B; concave rows may select only C or D. Every supported row must have exactly one variant. Unsupported rows must have an explicit fallback.

## C. Related but separate decisions

| Question | Owner disposition |
|---|---|
| A/B and C/D are independent turn placements or paired topology objects? | OPEN |
| If paired, what exact topology relation binds the pair? | OPEN |
| Does this decision authorize any straight-role suppression? | NO — separate renderer/footprint approval required |
| Does this decision authorize transforms? | NO — authored orientation remains fixed |
| Does this decision approve runtime integration? | NO |

## D. Approval record

| Field | Entry |
|---|---|
| Owner / approver | OPEN |
| Approval date | OPEN |
| Decision revision | OPEN |
| Evidence / rationale | OPEN |
| Explicitly deferred items | OPEN |

No test should assert a specific A/B/C/D lookup until Sections A, B, and D are completed and approved. The existing Stage 9B tests continue to validate only geometric turn classification, not semantic source selection.

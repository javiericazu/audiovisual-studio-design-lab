# AV-DS-001 · Visual Identity
Version 1.0 · Approved · 2026-12-13

## Scope and authority
Consolidated visual reference, not production implementation. Derived from the approved Home v1.6 (`9a1a738cf3e6471635ce20d758188bb0ff0ebbcb`), its invariant v1.5 global header (`4507ebca83cc697d2323c566d638aa233c51f491`), approved Projects v0.1 (`ba0746daf04594f3464b639f95790f717e959e60`), [visual foundations](../../docs/visual-style.md) and [shared CSS](../../assets/studio-visual.css). No new brand direction or production architecture. v0.1 remains in Git history at `31cf2507ae48cf02f7597ff1deba2317016e0f8c`.

## Surface hierarchy
| Token | Value | Role |
|---|---|---|
| Base | #151A24 | Compact header and limited dark accents |
| Panel | #1F2431 | Broad workspace |
| Section | #303A4B | Cards and selected surfaces |
| Accent | #EBCF59 | Primary actions, focus and selection |
| Text | #F1F3F7 | Primary text |
| Muted | #AAB6C8 | Secondary text |
| Border | #485365 | Dividers and outlines |

The broad workspace must not be dominated by Base. Use colors in proportion. Yellow is not an ordinary warning.

## Typography and components
Inter preferred with native fallback (no external download; installed face not independently verified). Section headings 20 px/600, card titles 17 px/500, body 16 px/400, primary navigation 16 px/500. Operational metadata, counts, states and controls at least 14 CSS px; weights 400/500 as appropriate. Use 600 selectively for headings; allow larger text when useful. Card radius 12 px; control radius 8 px. Line icons approximately 1.5 stroke. Primary actions yellow with dark text, secondary actions neutral. Preserve Home's neutral New Project and yellow Open Project / New Production Format action hierarchy. Visible focus and comfortable click targets.

## Semantic system
| Meaning | Foreground | Subtle background |
|---|---|---|
| Completed / Verified / Approved | #85CEAA | #233B35 |
| In Progress / Pending / Needs review | #F0B35A | #3A3123 |
| Error / Failed / Blocked | #E58A84 | #3B2528 |
| Neutral / Laboratory | #AAB6C8 | existing neutral surface |

Do not confuse ordinary pending work with errors. Laboratory is an environment, not a workflow status. Pair text/icon with color; show actual data.

## Global header
Reuse the exact Home header grouping, identity, spacing and outlined Studio Guide with book icon. Home · Projects · Tools, then Libraries, with Data and Studio Guide at far right. Only active navigation changes across screens. Use a single shared component in production. This reference reuses Home markup and its header styles; Home is shown active as an example, not as the identity screen's navigation state.

## Usability
Desktop-first panoramic layout, use width before height. Above the fold is desirable, never mandatory. Reflow and scroll rather than compress typography. Remove redundancy and decorative elements; show distinct useful information only. Results appear close to triggering action except explicit navigation. Preserve existing effective editing layouts and workflows.

## Prototype and acceptance
[Prototype](prototype.html) demonstrates the shared tokens, typography, semantic states, sample cards, controls and approved header. Samples are fictional; controls are illustrative (local sample filter/search feedback; Home and Projects links open approved prototypes). No business operations, data changes or external calls. The specimen's layout and sample content are presentation choices for this reference, not new production requirements. Rendered appearance reviewed on the intended iMac and explicitly approved on 2026-12-13. In future implementation, verify legibility, keyboard focus, contrast and fidelity using existing components and shared services; preserve behavior, data and editorial protections. No production certification. Preview PNG pending.

## History
- v1.0, 2026-12-13: consolidate approved design foundations, real header and components; approved after desktop review.
- v0.1, 2026-12-08: initial reconstructed branding prototype; preserved in Git history, not approved as final identity.

## Approval record
2026-12-13: explicit creative acceptance following desktop screenshots of the palette, typography, semantic states, components and usability principles. Reviewed prototype commit: `2b67123bff93edeebafdbb677d57f45f49cd4f2a`. Approval does not certify production implementation.

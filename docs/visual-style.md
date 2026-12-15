# A+ Studio · Visual foundations
Working shared reference — 2026-12-08, derived from AV-DS-001 v0.1 and AV-004-D01 v1.5. Home v1.5 rendered appearance approved by user on the iMac on 2026-12-08. Home v1.6 was visually approved on 2026-12-13; it adds Image Showcase and the planned Format Builder entry without changing visual foundations or global header. Reuse this accepted baseline; global AV-DS-001 v1.0 was explicitly approved on 2026-12-13 after desktop review. Use the reusable CSS in [assets/studio-visual.css](../assets/studio-visual.css) for future Studio prototypes, without altering the Design Lab gallery or existing production workflows.

## Surface hierarchy
#151A24 compact header; #1F2431 broad workspace; #303A4B cards and selected navigation; #EBCF59 primary action, focus and selected accents. Avoid a nearly black dominant workspace. Neutral text #F1F3F7, secondary text #AAB6C8, border #485365. Use color in proportion, not decoration.

## Typography and components
Prefer Inter when available, with native system sans-serif fallbacks. No external font downloads are required by the prototype; the exact installed face is not guaranteed. Default 16 CSS px; card titles 17 px, primary navigation 16 px, headings 20 px, all operational text/metadata/counts/buttons at least 14 CSS px. Do not shrink typography to fit above the fold; let the layout reflow and scroll naturally. Weights 400 for text, 500 for controls/card titles, 600 for headings; avoid blanket bold. Soft card radius 12 px and control radius 8 px, lighter outline icons (~1.5 stroke). Keep comfortable click targets and visible keyboard focus. Apply these as a baseline for review, not a rigid limit on larger text where needed.

## Semantic colors
| Meaning | Foreground | Subtle background |
| --- | --- | --- |
| Completed / Verified / Approved | #85CEAA | #233B35 |
| In Progress / Pending / Needs review | #F0B35A | #3A3123 |
| Error / Failed / Blocked | #E58A84 | #3B2528 |
| Neutral / Laboratory | #AAB6C8 | existing neutral surface |

Yellow is the primary action accent, not an ordinary warning indicator. Orange indicates normal unfinished work; red is reserved for actual problems, not mere incompletion. Use visible text labels with color, never color alone. Laboratory is a project type/environment marker, not a failure or completion state.

## Information density
Show information once: a project name, production format, actual status and local Open Project action. Include descriptions only if they provide genuinely distinct useful information. Avoid repeating a state in a subtitle. Remove redundant content before reducing text sizes. Keep approved Home, project editing layouts, navigation and behavior intact.

## Reuse and review
Read these foundations before designing a new Studio screen. Use the shared tokens and compare with the current approved Home reference. Keep visual refinements separate from functional changes and preserve earlier approved versions. AV-DS-001 v1.0 is the approved consolidated design-system reference (reviewed source commit `2b67123bff93edeebafdbb677d57f45f49cd4f2a`). Approved Home v1.6 reference source commit: `9a1a738cf3e6471635ce20d758188bb0ff0ebbcb`. Previous v1.5 and invariant global header reference: `4507ebca83cc697d2323c566d638aa233c51f491`. The exact installed font has not been independently inspected; check actual production rendering in the target desktop when implemented.

## Desktop First · approved 2026-12-15
Audiovisual Studio is a Mac desktop-first production workspace, not a mobile layout enlarged on a desktop. Use the available horizontal space before vertical scrolling; keep legible type and comfortable targets. Compact confirmations and simple messages remain around 400–480 CSS px. Configuration dialogs use roughly 600–800 px; New Project and Project Overview up to 1,200 px; resource selectors up to 1,400 px; complex editors use the main workspace. These are maximums adapted to actual viewport and content, not rigid widths. No narrow scroll-heavy work modal. Use responsive columns (four music approaches side by side when viewport permits, two or one on narrower windows). Keep primary continuation, save and cancel actions visible for the main setup dialog; scroll the content only if necessary. Maintain focus accessibility and viewport constraints; do not hide mandatory information or approval gates. Consolidate duplicate explanatory text; additional detail can be expanded. Shared sizing tokens and specific selectors must override legacy compact-dialog limits. Preserve approved colors, typography, navigation, workflow semantics and compact simple confirmations. Apply this criterion to future interiors as well; do not introduce new features solely for this refinement.

## Scoped visual acceptance · 2026-12-15
Javier explicitly approved the updated wide New Music Video Project dialog (Projects v1.1) and the shared Desktop First layout criterion. Reviewed source commit: 2e8725a979cb86b8bcdf5b3079429d1c6a5c5803. The New Project visual correction is closed; reuse this component for all seven formats. This acceptance does not ratify unrelated screens, workflow details or production implementation. No prototype code changed by this approval record.

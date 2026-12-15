# AV-004-D04 · Projects — Project Catalog
Version 1.1 · Approved · 2026-12-13 · Parent AV-004

## Purpose
Projects is the complete production catalog, distinct from Home's recent projects. Reuse existing project records, IDs, services and navigation. Do not build a parallel manager. The design is a functional proposal for desktop review, not a production feature or verified inventory.

## Common global header — invariant
Reuse the exact approved Home v1.5 header, source commit 4507ebca83cc697d2323c566d638aa233c51f491, including identity, grouped Home/Projects/Tools, divider before Libraries, right-aligned Data and outlined Studio Guide with book icon and secondary surface. Only the active destination changes. Same geometry, typography, spacing, responsive behavior and colors. Do not redesign individual menus per screen. This prototype copies the approved header markup and stylesheet rules to preserve the appearance; production should use one shared component. Future prototypes must inherit the same header; do not modify approved Home to match a later mockup.

## Workspace
- Desktop-first, left sidebar of 235 CSS px, results on right. Three equal project-card columns at wide desktop viewports (above 1390 CSS px), two at intermediate widths, one when necessary; no font shrinking. Keep column widths fixed under filtering; natural scroll is acceptable.
- Top heading Projects and + New Project. Search by name, brand, format and known creative approach. Results count and Recently Updated / Name A–Z sort.
- Production Formats: All Projects and the seven approved conceptual formats, including Image Showcase. Counts show the entire illustrative catalog per format; filters combine with AND semantics. Brand, Status, Environment (All / Production / Laboratory), Clear Filters. Laboratory is an environment, not a status. Empty state with reset. No fake production data.
- Cards: project name, production format, optional brand, creative approach when recorded, actual status, explicit Laboratory label where applicable. Show last workspace only when a valid saved destination exists. No duplicate descriptions or status.
- Continue (primary) opens saved last valid workspace; Project Start (secondary) provides direct access to start. When no valid last workspace exists, Open Project takes the user to the existing start/default. Completed projects remain accessible. Persist existing context where available; do not create a second state store unnecessarily. Exact persistence contract to be agreed with contextual-return design; invalid/deleted context falls back safely, without altering editorial state.
- + New Project opens existing format selection/creation flow shared with Home. Do not add a separate creation service. Filtered catalog does not implicitly create projects.
- No deletion, archive, statistics, task management or new project lifecycle operations requested in this design.

## v0.2 — Align with Home v1.7
Retain the approved v0.1 visual layout and filter behavior. Add Image Showcase to the format filter and + New Project chooser. Existing six fictional project examples remain unchanged except for a fictional Thematic Music Video approach on Music Project 001; Image Showcase has zero examples. Do not invent a missing mode for real projects. Display and search a known music approach without making it an independent production format. The Music Video selection in + New Project opens the same approved four approaches and six editable creative components as Home v1.7 (reviewed source commit dda6c4011155a53b217f637787a6480da7ef4960). Hybrid starts with none selected, Master Audio is the protected reference; Continue shows simulated summary, Back preserves choices. This prototype reuses the Home dialog markup/styles/logic; production must use one shared component/service. Other six creation paths remain illustrative; no real Project Start routing or project operations. Preserve previous approval at ba0746daf04594f3464b639f95790f717e959e60. No lifecycle expansion (archive, duplicate, delete) decided in this revision. Library preview synchronized to AV-004-D06.

## Visual foundations
Use ../../assets/studio-visual.css and ../../docs/visual-style.md. Home v1.5 is the approved baseline; 14 CSS px minimum operational text, 400/500/600 weights, 17 px card titles, 20 px section heading, approved blue-gray surfaces and yellow primary actions. Completed mint, incomplete orange, real errors red, lab neutral. Font stack prefers Inter with native fallback.

## Prototype interaction
The sample catalog is fictional. Filters, search, sort, empty state and reset work locally. Home opens the existing Home prototype; Libraries disclosure matches Home; Tools, Data, Studio Guide and project destinations are illustrative dialogs pending their own designs. New Project allows a format choice; Music Video opens the approved initial setup and local summary, while other formats retain illustrative dialogs. Continue/Project Start/Open Project demonstrate intent, not actual persistence or production actions. Home's existing approved prototype is unchanged; its Projects action remains an illustrative destination until cross-screen prototype integration is agreed.

## Acceptance for later implementation
1. Header is one reusable component with only active state changing; preserve exact Home appearance and separate Studio Guide treatment.
2. On the iMac, three columns when comfortably wide, visible left filters, readable cards and no unnecessary horizontal scrolling. At smaller widths reflow, not compression.
3. Combined filters, search, count, sorting, clearing and empty state operate on real project data. No fabricated statuses, brands or counts. Preserve status/environment distinction and existing IDs.
4. Continue restores a valid saved workspace, Project Start explicitly opens the start, fallback is safe, New Project uses the existing common flow. Preserve project approvals, locks, timeline and source assets.
5. Business capabilities use existing shared UI/MCP services; expose/verify new or modified operations as needed, not UI-only controls. Verify focused cases rather than repeat broad audits.
6. Review against actual desktop before approval. No production implementation, new engines or branding-wide changes in this prototype.

## Approval record
2026-12-08: explicit user approval of the Projects prototype, both design and intended functionality, following desktop review. Approved prototype source commit: `ba0746daf04594f3464b639f95790f717e959e60`. This is creative and functional-design acceptance, not evidence of production implementation or exhaustive runtime tests. Project destinations and persistence remain illustrative. No preview PNG has been published. Preserve the approved Home header and shared visual foundations.

## v0.3 — Navigation alignment
Tools now opens the real AV-004-D05 directory prototype; all v0.2 behavior and layout unchanged. Library links synchronized to AV-004-D06. v0.2 preserved at eb23b23348fe5c0ced54514d0b48b898b903e1c2.

## Libraries navigation alignment · 0.4
Preserve layout and prior approvals. Existing Libraries dropdown now links to AV-004-D06 Resource Center and six scoped previews; visible B-roll Library becomes Visual Library (no ID, media or service migration). Prior revision preserved at e1a448463bea918770e8404b8ae318215d037aec. No other behavior changed.

## Brand context alignment · 0.5
Brand and series filters use fictional shared brand registry values; Unassigned distinguished. Combined filters and inbound brand/format/series. New Project chooser inherits and allows changing optional brand and series; music setup displays context, no real project creation. Actual version pinning belongs to Project Start.
Approved conceptual requirement: zero/one/many associated brands for resources; project identity optional and pinned version when implemented. No exclusive tool assignment, physical duplication or automatic rebranding. Sample data only. Previous revision 0.4 preserved at 8e7abf6e0b8f408f6b4ff309d9b334d9abac493e. Review visual behavior separately.

## Data navigation alignment · 0.6
Only Data navigation changes: opens AV-004-D07 Resource Center (Operations Center), global by default. Preserve all prior visual approvals and unchanged behavior. Previous revision 0.5 at 396546751e57e31df180301f416ceb5e2e315e0b; Home filter visual confirmation still pending. No production changes.

## Studio Guide navigation alignment · 0.7
Only Studio Guide navigation changes: opens AV-004-D08. Preserve previous visual approvals, features and pending visual checks. Previous revision 0.6 at 89ccec70b7e6970a52388a08d767ad68fb4eb9da. No production changes.


## Design Freeze alignment · 0.8
Retain current catalog layout, filters (project format, brand, series, status, environment), six fictional records and New Project/Music Video dialog. Interview Project 002 demonstrates four independently tracked videos: two Delivered, one In Production, one Planned. One card per project; aggregate status remains In Progress while work exists; last workspace identifies piece and phase. Project Overview opens the shared preview; Continue opens selected last valid piece. Single-video cards keep direct Project Start/Continue/Open; preview includes Overview access. The shared overview illustrates Videos, Shared Resources and Deliveries, active piece switching, local New Video (blank, derived or creative variant), and independent states; no real editing or creation; local additions reset on reload. Revision is evolution of a piece, creative variant may coexist, extra render/delivery of same revision is not a new piece. Full vertical workspace and persistent data contract remain pending. No new global section.


## Design Freeze · project workflow entry v0.9
Featured Content terminology aligned. Same simplified New Project as Home, optional Brand/Series, independent Workflow Preset, four Music approaches without six creative checkboxes, Audio to Video route and Master Audio. Continue opens Project Start entry with active route and pinned configuration snapshot; shared Project Workflow editor, independent piece context and Save as Preset. Existing Project Overview/Continue retained; Project Start link in piece preview opens editor. Format defaults → preset → piece/project snapshot, no silent propagation. Existing Editorial macro navigation preserved (Storyboard contains Original Sources, analysis/narrative, cards IN/OUT, Rough Cut/Reviewed Storyboard/Reviewed Transcript/Editorial Lock; Final Assembly in Delivery). Multicam macro route preserves existing detailed rules; full internal stages not reinvented. Hook/Rough Cut require actual Resolve timeline reconciliation before acceptance, not text approval. No real project writes, execution or persistence outside session preview.


## Design Freeze · workflow hierarchy 1.0
Shared workflow-preview.js now distinguishes macro stages, ordered substeps, internal views, associated existing tools and human review gates for Multicam Interview and Editorial Video. Multicam retains six-stage navigation (Project Start / Multicam Edit / Hook Studio / Visual Edit / Sound Design / Delivery) as Design Freeze mapping of canonical 00–07 workflow and common workspace; Storyboard representation retained, no extra editor; historical checkpoint/archive lifecycle distinct. Editorial retains five-stage navigation and independent Draft/Reviewed versions, optional native playback preparation before editorial review, Reviewed Transcript and explicit Editorial Lock, visual proxies after lock. Default Workflow selector in Home includes all seven formats and four Music approaches, with expandable details for the recovered formats; same details in New Project and editor. Other five default routes unchanged, no tool/catalog additions or real production execution. Automatic/Review/Disabled affect navigation/execution, never bypass mandatory version, permission or human gates. Mapping and mode defaults pending ratification. Prior approvals preserved. Sources: canonical interview workflow 05–14 Dec and foundational manifesto, Storyboard UX 02–13 Nov, Reviewed evolution 12–19 Nov, Sound/Final Assembly 30 Nov, playback preparation 08 Dec. No old technical tests repeated.


## Desktop First refinement · 1.1
User approved desktop-first layout after reviewing the narrow New Music Video Project dialog. Legacy generic max-width 460px constrained work dialogs. Shared CSS now defines responsive desktop work/config/resource widths, preserves compact confirmations. New Project uses four columns when desktop viewport allows, four Music approaches side by side, a single concise Master Audio explanation, expandable extra details, visible footer actions with body-only scroll when needed. Project Overview and storage config use available width; resource selector widened; Guide edit/history width only (full guide content revision remains deferred). Workflow config, permissions, catalogs and prior approved visual foundation unchanged. Design preview only, visual acceptance pending.

## Scoped visual acceptance · 2026-12-15
Javier explicitly approved the updated wide New Music Video Project dialog (Projects v1.1) and the shared Desktop First layout criterion. Reviewed source commit: 2e8725a979cb86b8bcdf5b3079429d1c6a5c5803. The New Project visual correction is closed; reuse this component for all seven formats. This acceptance does not ratify unrelated screens, workflow details or production implementation. No prototype code changed by this approval record.

## First horizontal layer approval · 2026-12-15
The user explicitly confirmed having reviewed and approved the entire first horizontal layer. Approved existing prototype baseline: 1.1, exact source commit 5076c4db1e993c890f2c5ce911ed9ecddf83eb8b. Acceptance covers the published first-depth screen and the existing entry components; it does not assert exhaustive runtime testing, implementation, or completion of deeper workspaces. Preserve this baseline and review only later changes affecting it. No prototype or workflow configuration changed by this approval record.

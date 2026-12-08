# AV-004-D01 · Production Center — Home
Version 1.3 · Approved creative reference, 2026-12-08 · Parent AV-004

## Purpose
Desktop-first operational entry point before any project is opened. Home is the Production Center concept, not a marketing hero. Keep the approved visual hierarchy, meaningful icons, generous readable cards and three working sections. Remove the redundant “Production Center” heading and “Create, edit and manage your audiovisual productions” tagline. No promotional copy. Above the fold is a preference, never a constraint that forces reduced text, controls or spacing. A little vertical scroll is acceptable.

## Layout
- One compact horizontal global header, with identity A+ / AUDIOVISUAL STUDIO at the left, then the primary production group Home, Projects, Tools next to it, then Libraries separated by a subtle vertical divider. Data and Studio Guide form the support group at the far right. Use subtle dividers, larger readable primary navigation labels and comfortable click targets without unnecessary header height. Studio Guide has a distinct secondary outlined button. Keep this component stable across workspaces; responsive wrapping is a fallback for narrow viewports.
- Production Formats immediately below the header; six equal icon cards, one row at sufficiently wide desktop widths and a three-column fallback where needed. Responsive reflow rather than shrinking legibility. Retain the visual character of the approved chat design.
- Recent Projects: three recent entries by default, equal-width readable cards in a three-column desktop grid, format filter and View All Projects. Keep cards at one-third of the available grid width when only one or two projects match; left-align the results without stretching. Each card contains its project icon, name, description, format, status and nearby Open Project action. Reflow to two columns below 1150 CSS pixels and one below 570 CSS pixels; do not reduce text size. Empty state spans the grid. Selecting a format card toggles the recent-list filter; + New Project is a separate action and must never accidentally filter or create a project from a filter click. Clear selection returns All Formats. Display a meaningful empty state.
- Tools: five family cards, ordered as below, View All Tools. Family access expands the selected family's tools immediately below the five cards on Home; never scroll automatically to the top. Selecting another family replaces the inline contents, selecting the same family again or pressing Close collapses them. Selecting a Production Format or clearing its filter closes the inline disclosure. Keep the selected family visibly highlighted. Global Tools and View All Tools both open the same full directory preview, separately from Home. Libraries, Data and Studio Guide stay in the top navigation; no duplicate home sections. No separate Quick Tools or Quick Access category.
- Palette: base #151A24, panel #1F2431, section #303A4B, accent #EBCF59; neutral secondary text; semantic colors separate. This reference does not approve or replace the global branding specification AV-DS-001.

## Approved catalog
Production Formats: Multicam Interview; Video Summary; Editorial Video; Audio to Video; Music Video; Featured Presentation. Formats determine workflow and applicable tools, not separate processing engines.

Tools (16, five families):
- Content Tools: Content Research; Script & Narrative; Cut Editor; Hook Studio.
- Layout Tools: Multicam Editor; Aspect Ratio Adapter; Layout Composer; Auto Reframe.
- Visual Tools: Generate B-roll; Graphics; Reframe + Content.
- Audio Tools: Sound Design.
- Media & Delivery Tools: Subtitles; Voice Isolator; Media Converter; Video Patcher.

Libraries (six): Templates & Presets; Brand Library; B-roll Library; Graphics Library; Sound Library; Skills Library.
Existing UI/technical IDs, services and data are preserved. Graphics is the approved visible name; Static and Motion are modes of that tool, not separate tools. Final Assembly remains in Delivery. Libraries are not a Tools family. Do not equate catalog membership with a deployed capability.

## Prototype behavior and boundaries
The self-contained HTML/CSS/JS demonstrates filtering, resetting, empty state, inline family disclosure, separate global Tools directory preview and Libraries disclosure and an illustrative destination dialog for project creation/opening and other unimplemented destinations. It does not create projects, write data, connect to Resolve or execute processing. Recent project rows are fictional examples substituted to keep the public repository free of private production details. Directory interiors are exploratory previews; AV-004-D01 approves the Home structure, not the detailed Projects, Tools or Libraries screens. No production status is inferred from mock data or catalog counts. The small Local workspace footer is illustrative, not connection telemetry. Open full preview for JS interaction; the standard detail-page iframe is a restricted static preview.

## Future implementation acceptance
1. Global navigation is horizontal and stable. Home shows only the three sections and no redundant hero. At actual iMac viewport and browser zoom, retain comfortable size and show all six format cards in one row when space permits; scroll naturally rather than compressing content.
2. All six production formats and all five tool families match the catalog; use the existing registry and stable IDs, and show truthful availability. Preserve existing New Project and Projects access, existing filters, recent ordering and saved projects; no dummy projects or duplicated services.
3. Filter selection, clearing, recent list limit, empty state and separate creation action behave independently; three recent projects fit on one row at a sufficiently wide desktop viewport, filtered results preserve the same column width, and Open Project stays within its own card; Projects opens the complete project list with relevant filter where applicable. Home family cards expand inline without moving the viewport to the top; switching, toggling, closing and changing production format work as specified above. Global Tools and View All Tools reach the same directory, with shared tool identities and no duplicate engines. Libraries top-level exposes existing libraries without destructive migration.
4. Preserve Project Start → Storyboard → Visual Edit → Sound Design → Delivery and their editing layouts, original assets, data, approvals and editorial locks. No wholesale refactor, branding sweep or implementation of planned tools in this scope. Contextual return is a subsequent reference in the same architecture work.
5. For changed business capabilities preserve UI/MCP shared services, validation, permissions, state and history; UI-only visual controls do not require new MCP endpoints. Use focused verification, not a global audit.
6. This is a design reference, not production implementation. Use the exact approved commit for handoff and preserve previous versions. Actual render and desktop acceptance should be checked in the target browser before implementation.

## Revision history
- v1.3 (2026-12-08): approved grouped header, production navigation beside identity, Libraries subtly separated, Data and Studio Guide at far right. Retain the approved three-column Recent Projects from v1.2 and inline Tools from v1.1. v1.2 preserved at commit `a0466aabb216de8d96fce55f9e5784ba7d40362f`.
- v1.2 (2026-12-08): desktop feedback confirmed v1.1 inline disclosure; change Recent Projects from full-width rows to three equal desktop columns with locally positioned Open Project actions. Responsive reflow and fixed card width under filtering; no other interaction changes. v1.1 preserved at commit `fd166e0bffbce0998ba086e53c03aae53595566d`.
- v1.1 (2026-12-08): approved interaction correction after desktop review. Inline family disclosure below Tools, exclusive selection, close on format changes, no automatic scrolling, distinct full-directory navigation. No change to Home layout, iconography, taxonomy or palette.
- v1.0 (2026-12-08): original approved Home reference, preserved at commit `2f990922d4a8aea47223fd2c913ec37d1e97e285`.

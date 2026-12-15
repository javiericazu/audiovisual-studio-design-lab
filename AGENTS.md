# Design Lab — agent instructions

This repository is the public design-reference workspace for Audiovisual Studio, not production code.

- Use existing evidence and components. Keep work proportionate: one coherent change, focused validation, no redundant checks, speculative refactors or unnecessary external calls.
- Preserve permanent IDs and existing URLs. Read catalog.json before allocating an ID; the development inventory in private documentation owns AV-NNN parent IDs. Do not invent parent IDs.
- Use AV-DS-NNN for global design-system references and AV-NNN-DNN for designs attached to a development subject. Keep category independent of path.
- Publish under designs/<ID>/ with index.html (shared detail shell), prototype.html (HTML/CSS/optional JS), specification.md and metadata.json. Include preview.png when an actual render is available; otherwise use null in catalog and say pending.
- Register one entry per design in catalog.json; metadata must match its catalog entry. Use shared assets/lab.css, assets/catalog.js and assets/detail.js. No hardcoded gallery entries.
- Preserve approved versions with exact commit references; never silently replace an approved reference. Draft, in-review, approved, implemented, superseded are distinct states. Only record approval after explicit human approval; implementation requires evidence.
- Keep prototypes self-contained where reasonable. Document intended behavior, constraints, acceptance, and the difference between illustrative and working controls. Codex should reuse real production components and verify the actual implementation, not transplant prototype code blindly.
- Public repository: no credentials, private chat links, personal information or internal operational documents. Public viewing does not authorize public writing.
- Validate changed links, catalog consistency and the affected rendering; stop when acceptance is met. Do not use Codex for routine design publishing when direct repository tools suffice.
- Before new Audiovisual Studio screen prototypes, read docs/visual-style.md and reuse assets/studio-visual.css. Keep shared visual foundations consistent: readable type, light weights, blue-gray surfaces, semantic states, no duplicate labels. These foundations are distinct from gallery chrome; preserve approved design versions and review visual changes.
- Treat the approved AV-004-D01 v1.5 global header as invariant across Studio screens: exact grouping, spacing, identity and outlined Studio Guide with book icon; only active navigation changes. Reuse one shared component in production. Do not independently redesign headers.
- See docs/naming-conventions.md and docs/publishing-workflow.md.

- Maintain the Design Lab Architecture Map (architecture-map.html / architecture-map.json) when a design changes the navigation, scope, shared dependencies or current focus. Use catalog status/version for linked approved designs; preserve stable node IDs and distinguish incomplete interior scope. Conceptual capability IDs are not verified technical operations. See docs/architecture-map.md. No separate approval ledger, no private inventory data in this public map.

- Preserve the 20 shared functional capability IDs and classify each node.requires entry once in dependencyRequirements (required/optional/conditional with scope). Neither a requires list nor an edge is an automatic execution gate. Respect media-neutral project/piece/revision identity and shared-service boundaries; refine at the affected interior, not by creating another engine or expanding scope. Initial Library Consolidation is future cross-library work, not a seventh library. Keep technical inventory private.

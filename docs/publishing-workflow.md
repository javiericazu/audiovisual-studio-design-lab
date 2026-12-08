# Publishing workflow

1. During brainstorming, explore freely. Only archive the selected design when requested.
2. Read catalog and check the authoritative development parent before allocating ID. Reuse an existing ID for revisions.
3. Produce an HTML/CSS prototype and functional specification. Use the same design source for the visual preview; do not claim a PNG exists until a real render is stored. A live thumbnail is acceptable meanwhile.
4. Save the design under designs/<ID>/, copy the standard detail shell, create matching metadata.json and register catalog entry. Keep the existing gallery shell unchanged for normal publishing.
5. Verify the commit and affected links; review rendered appearance before marking approved. Record exact version and commit in the private coordination record.
6. Share the canonical URL, source, specification and approved version with the responsible agent. Keep internal context in private documentation.
7. For changes, preserve previous approved revision and approval history via Git. Do not treat a draft revision as approved.
8. Codex implementation: use the approved design and existing production architecture, perform focused checks, preserve working functionality and report relevant results. Do not repeat valid tests without a change affecting them.

Categories: Design System, Architecture, Content Tools, Layout Tools, Visual Tools, Audio Tools, Media & Delivery, Libraries. Desktop-first, with basic responsive fallback.

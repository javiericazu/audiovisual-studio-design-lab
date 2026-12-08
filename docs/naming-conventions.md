# Naming conventions

- Development subject: AV-NNN, allocated in the authoritative development inventory.
- Specific design: AV-NNN-DNN, where the parent is the existing development subject.
- Global design-system reference: AV-DS-NNN.
- IDs are uppercase and permanent; never recycle them. Title and category may change.
- Canonical page: /designs/<ID>/ relative to the project site root.
- Master prototype: /designs/<ID>/prototype.html.
- The catalog is the public gallery index. Each entry has id, parent (null for global), title, category, subcategory, version, status, path, prototype, specification, preview (null until actual render), updated, description.
- Version numbers track revisions of one design, not new development subjects. Record the approved commit in private handoff; use commit-pinned source links for implementation.
- Legacy paths should redirect or remain compatible.
- Example: AV-018 is the development subject; AV-018-D01 is one possible design ID, not an allocated design until entered in the catalog.

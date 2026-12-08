# AV-DS-001 · Visual Identity

Version: 0.1 (8 December 2026)  
Status: prototype reconstructed from the chosen visual direction; pending fidelity review.  
Scope: global design system, not a production implementation.

## Intent
A coherent dark blue-gray visual language for Audiovisual Studio. Retain the A+ identity, rectangular cards, clear hierarchy, primary yellow action, secondary neutral action, and distinct review states.

## Reference
Open [prototype.html](prototype.html) for the self-contained HTML/CSS prototype. The original in-chat rendering is not an exported HTML source; this is a reconstruction. The four core colors are preserved exactly. Typography, sizing, spacing and supporting status colors are provisional implementation choices.

| Token | Value |
|---|---|
| Base | #151A24 |
| Panel | #1F2431 |
| Section | #303A4B |
| Accent | #EBCF59 |

## Guidance for implementation
Use the existing application architecture and shared components. Reuse shared color tokens, typography, spacing and action hierarchy. Do not copy the prototype as a separate production UI or replace existing workflows. Continue is the primary action, Preview secondary; displayed review states must reflect actual data. Navigation and buttons in this reference are illustrative, not connected to production services.

## Acceptance
Compare the actual rendered UI against the approved reference version at an agreed viewport. Verify readable text, consistent component styling, accessible contrast and keyboard-operable controls in the production implementation. Preserve existing behavior and data. A PNG of the rendered prototype and final creative approval are still pending.

This public repository must contain only non-sensitive design material. Internal planning and chat links belong in the private documentation.

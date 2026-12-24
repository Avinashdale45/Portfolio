---
description: Guidance for editing this static Avinash Dale portfolio
applyTo: '**/*.{html,css,js}'
---

# Portfolio Project Guidance

This is a dependency-free static portfolio: `index.html`, `style.css`, and `script.js` are served directly, with no package manager or build step. Preserve relative asset paths and avoid introducing a framework unless the user explicitly requests one.

- Keep the existing section and card structure, and update `index.html`, `style.css`, and `script.js` together when a change crosses markup, presentation, and behavior.
- Use the CSS custom properties in `:root` and `[data-theme="light"]` for colors. Preserve the dark/light theme and responsive breakpoints rather than hard-coding conflicting colors.
- Navigation targets are in-page section IDs. If a nav/footer link is changed or added, keep desktop, mobile, active-link, and footer navigation in sync.
- Project filtering depends on `.project-card` and `data-category`; project/card additions should preserve the existing filter categories or include an intentional category update.
- Confirm external profile/project links and downloaded PDF/resume paths before changing them. The resume is a local PDF, while project and social destinations are external links.
- `avi.jpg` and `avi1.jpg` are currently not referenced by `index.html`; do not assume they are active assets or delete/rename them during unrelated edits.
- The page currently contains duplicate `back-to-top` markup and ID usage (the FAB and standalone buttons). When editing back-to-top behavior, inspect both elements and avoid adding another conflicting handler or ID.
- Footer quick links include targets such as `#experience` and `#practice` that are not currently defined as section IDs in `index.html`; check target validity before relying on footer navigation.
- Use focused browser/static checks after edits. There is no configured test suite or build command.

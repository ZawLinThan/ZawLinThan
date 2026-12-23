# Portfolio design system

Help visitors understand Zaw’s engineering focus, browse his projects, and find his résumé or contact details. Lead with the introduction and projects on the homepage. Use the project index for scanning and detail pages for evidence: features, technologies, screenshots, and demos.

- **Color:** Light mode (`data-cream`, default) uses cool off-white background (`#f5f5f7`), white surfaces (`#ffffff`), near-black text (`#1d1d1f`), muted gray secondary text (`#515154`), and blue accent (`#0066cc`). Dark mode uses deep navy background (`#091522`), slate-blue surfaces (`#132438`), warm off-white text (`#f5f5f0`), muted gray secondary text (`#b3b6b6`), and warm gold accent (`#e4c47c`). Mint (`#a2dbc0` dark / `#276047` light) supports status text. Use the semantic tokens in `src/index.css`.
- **Type:** DM Sans for display and prose, and JetBrains Mono for compact metadata, terminal text, and project diagrams.
- **Surfaces:** Use visible borders, generous section spacing, and frosted-glass sticky navigation when scrolled. Project screenshots show the real interface.
- **Interaction:** Keep links and buttons semantic, give controls visible keyboard focus, and honor `prefers-reduced-motion`. Keep the navigation in the same order and allow controls, badges, and diagrams to reflow at narrow widths.

Light (`data-cream`) is the default. The header’s theme toggle switches between light and dark mode with a View Transitions radial wipe. Store the visitor’s choice in `localStorage` (`portfolio-theme`) and restore it before rendering the page.

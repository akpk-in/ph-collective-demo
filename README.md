# Kerala Public Health Collective Website

A clean, accessible, deploy-ready Vanilla HTML/CSS/JS website for **Kerala Public Health Collective**, built from `ph_collective_refined.docx`.

## Easy Customisation (Lean UX Architecture)

1. **Rename the Collective Later:**
   Open `data.js` and update `SITE_CONFIG.name` (and the `<title>` tag in `index.html`). Every brand mention across the header, hero, and footer updates automatically.
2. **Swap Avatars for Real Photographs Later:**
   Open `data.js`, locate any member inside `TEAM_MEMBERS`, and replace `photoUrl: null` with a relative image path (e.g., `"./photos/dr-karthika.jpg"`). The UI automatically swaps out the illustrated SVG avatar for the photograph.
3. **Update Patron Status or Bios:**
   Edit `TEAM_MEMBERS` in `data.js` (for example, once proposed patrons confirm or Dr Avani Unni's additional details are ready).

## Structure

- `index.html` — Semantic multi-view HTML with accessible landmarks, native `<dialog>`, and responsive `<nav>`.
- `styles.css` — Curated editorial public health design system (Vanilla CSS, WCAG AA+ contrast, reduced-motion support).
- `data.js` — Single source of truth for all copy, programmes, thematic areas, team profiles, roadmap, and M&E indicators.
- `app.js` — Custom SVG avatar renderer, client-side view router, filters, accessible form validation, and responsive popover navigation.

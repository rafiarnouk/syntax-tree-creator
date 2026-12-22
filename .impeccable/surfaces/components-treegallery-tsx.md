# Surface brief: My trees (`components/TreeGallery.tsx`, route `/trees`)

Mode: Operate. Students, TAs and researchers return to find a tree, open it, or start one. The outline previews do most of the finding.

Confirmed with the user on 2026-12-21:
- Same 44px app bar as the editor; search sits in its centre slot.
- Start row with two tiles: New tree and Start from example.
- Card actions live in a ⋯ menu, which right-click also opens: Open, Rename, Move to…, Download, Delete.
- Keep the outline tree previews. Everything else may change.
- Reference: a simple file-browser home with one flush left rail and preview tiles with the title and date under them, not boxed.
- Behind `FLAGS.standardEditor`. Flag off keeps the old page and navbar.

## Direction contract

- **THESIS:** My trees is a design tool's file browser, in the manner of Figma's home: previews first, chrome barely there. It refuses the AI-app default of a boxed panel holding bordered cards with hover-lift shadows.
- **OWN-WORLD:**
  - Neutral greys on a white page, mint for the one committing action with black on it, and hairline-free arrangement.
  - The left rail is flush, with grey-filled current items.
  - Preview tiles are rounded grey wells with the title and muted date beneath.
  - Menus match the editor's Export menu.
  - Fonts: Boldonse only in the wordmark, Host Grotesk everywhere else.
- **STORY:**
  - The visitor sees their projects on the left and the current project's trees as recognisable outlines.
  - They open one with a click, search all trees from the bar, or start a new or example tree from the start row.
  - Rename, move, download and delete sit one ⋯ away.
- **FIRST VIEWPORT:**
  - A 44px app bar. Left: wordmark and tabs. Centre: search. Right: theme toggle.
  - Below it, a 232px rail (Projects list, New project; at the bottom, Download backup and the storage note).
  - The main column holds, in order:
    - the project name and count with a ⋯, and a sort dropdown at the right
    - two start tiles, with New tree marked by a mint icon square
    - a grid of preview tiles, at least two rows visible at 1440x900
  - Search and Download backup appear once any tree exists; on first run there is nothing to search or back up.
- **FORM:** file browser; seed: none (pinned) — "lets continue this trend of moving away from designs that look like claude AI vibe code into something replicating figma/photoshop … i like how simple it is + how things are arranged without panels/borders"
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

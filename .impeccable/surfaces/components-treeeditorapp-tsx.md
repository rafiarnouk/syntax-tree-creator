---
version: 1
slug: "components-treeeditorapp-tsx"
primary_target: "components/TreeEditorApp.tsx"
related_targets: ["app/globals.css","components/NavBar.tsx","components/Workspace.tsx"]
---

# Surface brief: top-down editor

- **Mode:** Operate.
- **Audience:** linguistics students, instructors and researchers building a tree and exporting it for homework, slides and papers.
- **Job:** type bracket notation, check the live tree, export a clean image.
- **Proof:** the guided-slot editor and the live tree, both untouched.
- **Scope:** the top-down editor and its app bar, behind `FLAGS.standardEditor` (on). The old floating layout stays behind the flag.
- **Constraints:**
  - The tree drawing doesn't change.
  - The fonts don't change: Boldonse, Host Grotesk, IBM Plex Mono.
  - Cream and slate in light mode, and Solarized dark mode, stay.
  - The DOM IDs and behaviour `editor.ts` uses stay.
  - The critique's behaviour fixes are deferred.
- **Open decisions:** none.

## Direction contract

- **THESIS:** A standard design-tool editor, in the conventions of Figma and Photoshop: docked panels, a canvas and compact toolbars. It refuses the AI-app default of frosted floating pills, soft shadows and big radii.
- **OWN-WORLD:**
  - Cream `--base` canvas, white docked panels and hairline `--border` rules. Controls are 28px with 4–6px corners and 12–13px Host Grotesk labels.
  - One blue, used for Export.
  - The tree sits on a white frame whose edges are the exported image.
  - Boldonse appears only as the small wordmark; IBM Plex Mono is used for notation.
- **STORY:** The visitor sees where everything is at a glance: the document's name and save state at the top, notation on the left, the tree on its frame on the right. They type, watch the tree grow, and export from the one blue button.
- **FIRST VIEWPORT:**
  - A 44px app bar. Left: wordmark and tabs. Centre: project / title and status. Right: New, Example, Save, a blue Export menu, and the theme toggle.
  - Below it, two docked panels split by a hairline:
    - Editor panel: a 36px header ("Bracket notation", Shortcuts, Auto-indent), a Sentence field row, then the code.
    - Tree panel: a 36px header ("Tree", zoom − 100% + Fit), then a cream canvas with the white tree frame and a docked legend chip at the bottom left.
- **FORM:** standard editor; seed: none (pinned) — "update the top down editor to look less like AI/claude vibe code and more like a standard editor (like figma, photoshop, etc.)"
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

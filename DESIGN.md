---
name: Syntax Tree Creator
description: A code-editor-grade bracket notation editor for linguistic syntax trees.
colors:
  grey-base: "#f5f5f5"
  paper-white: "#ffffff"
  grey-light: "#fafafa"
  grey-deep: "#f0f0f0"
  grey-rule: "#dfdfdf"
  ink: "#1e1e1e"
  muted: "#6b6b6b"
  mint: "#67e69e"
  mint-strong: "#128049"
  mint-ink: "#0a0a0a"
  signal-red: "#dc322f"
  signal-red-wash: "#fbeae4"
  signal-green: "#0f7b55"
  signal-amber: "#b45309"
  focus-yellow: "#fef08a"
  c-command-pink: "#fbcfe8"
  dominance-blue: "#bae6fd"
typography:
  brand:
    fontFamily: "Boldonse, IBM Plex Serif, serif"
    fontSize: "0.92rem"
    fontWeight: 400
    lineHeight: 1
  brand-appbar:
    fontFamily: "Boldonse, IBM Plex Serif, serif"
    fontSize: "0.74rem"
    fontWeight: 400
    lineHeight: 1
  page-title:
    fontFamily: "Boldonse, IBM Plex Serif, serif"
    fontSize: "1.45rem"
    fontWeight: 400
    lineHeight: 1.3
  heading:
    fontFamily: "Host Grotesk, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Host Grotesk, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 600
  body:
    fontFamily: "Host Grotesk, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
  label:
    fontFamily: "Host Grotesk, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 500
  pane-title:
    fontFamily: "Host Grotesk, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 600
  overline:
    fontFamily: "Host Grotesk, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 600
    letterSpacing: "0.08em"
  code:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "23px"
  tree:
    fontFamily: "Host Grotesk, sans-serif"
    fontSize: "14px"
    fontWeight: 600
rounded:
  swatch: "2px"
  tool: "4px"
  compact: "5px"
  menu: "6px"
  field: "7px"
  icon-square: "8px"
  control: "9px"
  well: "10px"
  container: "12px"
  card: "14px"
  pill: "999px"
spacing:
  hair: "2px"
  xs: "4px"
  sm: "6px"
  md: "10px"
  lg: "12px"
  xl: "16px"
  xxl: "20px"
components:
  button:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "34px"
  button-hover:
    backgroundColor: "{colors.grey-deep}"
  button-primary:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.mint-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "34px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    height: "34px"
  button-ghost-hover:
    backgroundColor: "{colors.grey-deep}"
    textColor: "{colors.ink}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    size: "36px"
  text-field:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "6px 10px"
    height: "36px"
  status-chip:
    typography: "{typography.overline}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "24px"
  app-bar:
    backgroundColor: "{colors.paper-white}"
    padding: "0 8px 0 16px"
    height: "44px"
  app-bar-button:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.compact}"
    padding: "0 10px"
    height: "28px"
  app-bar-button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.compact}"
    padding: "0 10px"
    height: "28px"
  app-bar-export:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.mint-ink}"
    rounded: "{rounded.compact}"
    padding: "0 7px 0 10px"
    height: "28px"
  app-bar-tab:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.compact}"
    padding: "0 9px"
    height: "28px"
  app-bar-tab-active:
    backgroundColor: "{colors.grey-deep}"
    textColor: "{colors.ink}"
  menu:
    backgroundColor: "{colors.paper-white}"
    rounded: "{rounded.menu}"
    padding: "4px"
    width: "220px"
  menu-item:
    textColor: "{colors.ink}"
    rounded: "{rounded.tool}"
    padding: "7px 10px"
  menu-item-hover:
    backgroundColor: "{colors.grey-deep}"
  menu-item-compact:
    textColor: "{colors.ink}"
    rounded: "{rounded.tool}"
    padding: "0 10px 0 8px"
    height: "30px"
  menu-item-danger:
    textColor: "{colors.signal-red}"
  menu-item-danger-hover:
    backgroundColor: "{colors.signal-red-wash}"
  search-field:
    backgroundColor: "{colors.grey-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.menu}"
    padding: "0 10px"
    height: "30px"
  search-field-focus:
    backgroundColor: "{colors.paper-white}"
  rail-item:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.menu}"
    padding: "0 10px"
    height: "32px"
  rail-item-active:
    backgroundColor: "{colors.grey-deep}"
    textColor: "{colors.ink}"
  start-tile:
    backgroundColor: "{colors.grey-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.well}"
    padding: "10px 14px 10px 10px"
  start-icon:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.icon-square}"
    size: "36px"
  start-icon-primary:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.mint-ink}"
  file-tile-preview:
    backgroundColor: "{colors.grey-deep}"
    rounded: "{rounded.well}"
    padding: "18px 16px"
  file-tile-more:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.menu}"
    size: "28px"
  file-tile-tag:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.tool}"
    padding: "0 7px"
    height: "20px"
  pane-bar:
    backgroundColor: "{colors.paper-white}"
    typography: "{typography.pane-title}"
    padding: "0 6px 0 14px"
    height: "36px"
  pane-tool:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.tool}"
    padding: "0 8px"
    height: "26px"
  sentence-row:
    padding: "0 10px 0 14px"
    height: "42px"
  sentence-field:
    backgroundColor: "{colors.grey-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tool}"
    padding: "0 8px"
    height: "28px"
  canvas:
    backgroundColor: "{colors.paper-white}"
    padding: "40px 32px 56px"
  legend-chip:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.muted}"
    rounded: "{rounded.compact}"
    padding: "4px 10px"
    height: "28px"
  dialog:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.container}"
    padding: "20px"
    width: "420px"
---

# Design System: Syntax Tree Creator

## Overview

**Creative North Star: "The Linguist's Workbench"**

A well-kept bench for one job: building a correct tree. The bracket notation and the tree drawing are the work on the bench, and they take up nearly all of it. The tools are laid out the way people already know from Figma and Photoshop: one thin app bar across the top, a labelled bar over each pane, and nothing on the bench that is only for decoration. My trees is the bench's file drawer, laid out like a design tool's file browser: the same app bar, a flush rail of projects, and the trees as outline previews in grey wells. People come back to it night after night for homework, lectures and papers, so it is built for repeated use: things stay where they were, every control sits in a predictable place, and the interface never asks to be looked at.

The feel is **precise**: tight alignment, exact control heights, hairline dividers, code-editor discipline in the text pane, and a single mint accent used only where something is about to be committed. The chrome is neutral grey, so the tree's own colours are the only colour on the bench.

The workbench rejects three looks. **Boxed panels:** framed cards in rows with gaps around them, or a bordered panel holding bordered cards that lift on hover. Docked panels that meet at hairlines are not boxed panels, and neither are borderless grey wells. **Generic SaaS:** gradients, big hero type, purple-blue startup styling. **Dated academic:** the plain, form-like look of older linguistics tools.

**Key Characteristics:**
- The editor fills the viewport: a 44px app bar, then two docked panes split by a draggable divider. No global navbar on either route; the editor and My trees share the same app bar.
- Each pane has a 36px bar with its name on the left and borderless tools on the right.
- My trees is a file browser: a flush rail on the left, then a start row and a grid of borderless preview tiles, with actions one ⋯ away.
- The tree sits directly on the white pane, with no frame or artboard; the pane's background is the export background.
- Neutral greys, near-black ink, one mint accent with black text on it.
- Three type voices: Boldonse for the name, Host Grotesk for the interface, IBM Plex Mono for notation.
- Colour is reserved for the tree, its relations, and status.

## Colors

Neutral greys and near-black ink, in the Figma/Photoshop manner, with one mint accent and a small set of signal and tree colours that never leak into the chrome.

### Primary
- **Mint** (#67e69e): the only interface accent, as a fill. The primary action in view (Export in the editor app bar, the New tree icon square on My trees, dialog confirm), the selected autocomplete row, the split divider while dragging. Anything drawn on mint uses **Mint Ink** (#0a0a0a), never white. Never used as a fill for large areas.
- **Mint Strong** (#128049, `--accent-strong`): mint for text and lines on light surfaces, where #67e69e is too faint (1.6:1 on white; this is 5:1). Fold-toggle hovers, focus outlines (2px), and the focus border of the sentence field and the My trees search field. In dark mode it is plain mint.

### Neutral
- **Grey Base** (#f5f5f5): the page colour in light mode and the single source for the other greys. `--surface-2`, `--surface-3`, `--border` and the shadow tint are computed from `--base` in OKLab, so changing `--base` re-tints the whole light theme.
- **Paper White** (#ffffff): the app bar, pane bars, both panes (and so the export background), the My trees page, menus, dialogs, resting buttons, the ⋯ button on a tile, and the Example icon square.
- **Grey Light** (#fafafa, derived): quiet fills such as the resting sentence field and the code gutter.
- **Grey Deep** (#f0f0f0, derived): hover fills, the current app-bar tab, and on My trees the resting search field, the current rail item, the start tiles and the preview wells. A well or start tile under the pointer darkens to Grey Deep mixed with 8% Ink.
- **Grey Rule** (#dfdfdf, derived): every 1px border, divider and hairline.
- **Ink** (#1e1e1e): all primary text, pane titles, the tree's lines in outline previews, and the fill of the "In editor" tag on My trees (with Paper White text).
- **Muted** (#6b6b6b): secondary text, ghost buttons, pane tools at rest, icons, the "Sentence" label, menu hints.

### Signal and tree colours
- **Signal Red** (#dc322f) on **Red Wash** (#fbeae4): destructive buttons, Delete menu items (red text and icon, Red Wash on hover), bracket errors.
- **Signal Green** (#0f7b55) and **Signal Amber** (#b45309): saved and unsaved status. As a chip they sit on a 12% wash of their own colour; in the editor app bar the wash is dropped and they are plain coloured text with a dot.
- **Focus Yellow** (#fef08a), **C-command Pink** (#fbcfe8), **Dominance Blue** (#bae6fd): highlights drawn behind tree nodes when one is selected, explained by the legend.
- The tree's own colours (`--tree-node`, `--tree-leaf`, `--tree-line`, `--depth-0` to `--depth-4`) belong to the renderer and are not interface colours.

Dark mode is a separate, hand-set neutral dark palette (`--bg: #1e1e1e`, `--surface: #2c2c2c`, `--surface-2: #333333`, `--surface-3: #3d3d3d`, `--border: #444444`, `--ink: #ededed`, `--muted: #a3a3a3`). The accent stays mint with Mint Ink on it, and `--accent-strong` is mint too. It does not derive from `--base`.

### Named Rules
**The One Mint Rule.** A mint fill marks the one thing that is about to be committed. If two mint fills compete in one view, one of them is wrong. In the editor that is Export; Save is outlined and the current tab is grey, not mint. On My trees it is the New tree icon square; the current project and the "In editor" tag are grey and ink, not mint. Text on mint is always Mint Ink.

**The Colour Belongs to the Tree Rule.** Saturated colour appears only in the tree drawing, the relation highlights and the status text. Chrome is white, grey, ink and one mint.

**The One Base Rule.** Light-mode greys are never hard-coded. Change `--base` and let `--surface-2`, `--surface-3` and `--border` follow.

## Typography

**Display Font:** Boldonse (fallback IBM Plex Serif, serif), used for the product name only.
**Interface Font:** Host Grotesk (fallback sans-serif), weights 400 to 700, used for everything else, including tree labels.
**Code Font:** IBM Plex Mono (fallback monospace), used for the bracket editor, its gutter, and code-like badges.

Boldonse is the only flourish: a wide, heavy display face kept to two or three words at a time. Host Grotesk keeps the interface neutral, and Plex Mono gives the editor real code-editor texture.

### Hierarchy
- **Brand, app bar** (Boldonse 400, 0.74rem): the name at the left of the app bar on both routes.
- **Brand** (Boldonse 400, 0.92rem) and **Page title** (Boldonse 400, 1.45rem): the global navbar name and the old "My trees" heading. Legacy only (flag off).
- **Heading** (Host Grotesk 600, 1.25rem, -0.01em): the project name, or "Results for …", at the top of My trees.
- **Title** (Host Grotesk 600, 0.98rem): the open tree's title and its project breadcrumb (500, muted) on surfaces with room. In the editor app bar the title and breadcrumb are 0.84rem.
- **Pane title** (Host Grotesk 600, 0.76rem, Ink): "Bracket notation" in the editor's pane bar. Sentence case, not uppercase.
- **Body** (Host Grotesk 400, 0.9rem): hints, descriptions, dialog text. On My trees: tile titles (0.88rem 500), tile meta, counts and start-tile hints (0.76rem muted), and empty-state lines (0.86rem muted).
- **Label** (Host Grotesk 500, 0.76 to 0.86rem): buttons (0.8rem in the app bar), tabs, pane tools (0.76rem), menu items (0.84rem; 500 with a 0.74rem muted hint line in the Export menu, 400 in compact menus), rail items (0.84rem, 600 when current), fields. The rail's "Projects" head is 0.76rem 600 muted, in sentence case.
- **Overline** (Host Grotesk 600, 0.68 to 0.72rem, uppercase, 0.08em tracking): field labels in dialogs, and status chips (0.76rem, not uppercase).
- **Numerals:** counts (rail counts, the tree count, the zoom percentage) use tabular figures.
- **Code** (IBM Plex Mono 400, 13px, 23px line height, tab size 2): editor text and gutter. The 23px line height is `--line-h`, and the editor's geometry depends on it.
- **Tree** (Host Grotesk, 14px; labels 600, the selected node 700): node labels in the SVG. Owned by the renderer.

### Named Rules
**The Two-Word Display Rule.** Boldonse never sets a sentence. If it would wrap, use Host Grotesk 600 instead.

## Layout

- **The editor is a docked app.** On the editor route the global navbar is hidden and the app fills `100dvh`. A 44px app bar runs across the top in three columns: brand and the Tree editor / My trees tabs (the first tab's mode key is still `topdown`) on the left, the tree title and save status centred, and the document actions, Export, a 1px separator and the theme toggle on the right. Below it the two panes fill the rest, split by a draggable 1px divider (default 44.4% editor).
- **Pane anatomy.** The editor pane starts with a 36px pane bar (title left, tools right, 1px rule below), then a 42px sentence row and the code editor (12px top and bottom padding). The tree pane has no bar: its canvas is the plain white pane, running straight up to the app bar, with no frame, padded 40px 32px 56px. The legend floats 12px from the bottom-left corner and the zoom controls 12px from the bottom-right; when the pane is narrower than 700px the legend lifts to sit above the zoom row so it stays on one line.
- **My trees is a full-height file browser.** The same 44px app bar (search in the centre slot, at most 380px wide), then a white body split into a 232px rail and a scrolling main column. The rail is flush: no border, no fill, padded 20px 10px 14px 12px, with its footer pushed to the bottom. The main column is padded 22px 36px 56px 28px and holds, in order, the content header (18px below it), the start row (32px below it), and the tile grid.
- **One grid for both rows.** The start row and the tile grid both use `repeat(auto-fill, minmax(236px, 1fr))` with 20px column gaps, so start tiles line up with the preview tiles under them. Row gaps are 12px in the start row and 28px in the tile grid.
- **Spacing rhythm.** Small and dense: 2px between tools in a bar, 4 to 6px between related controls, 8 to 16px between groups, 16 to 20px for padding inside containers.
- **Breakpoints.** 1100px (New and Example become 28px icon-only buttons), 760px (the app bar splits into a 44px row and a 36px title row, Export becomes icon-plus-chevron, panes stack and page scroll returns), 640px (brand hides), 560px (Save becomes icon-only, inactive tab labels hide). Pane tool labels hide below 380px pane width (container query). Labels collapse to icons; controls are never dropped. On My trees at 760px the rail becomes a project select (36px) with a New project icon button, the search drops to a second app-bar row, the start tiles stack in one column (8px gaps), the grid becomes two columns (20px by 12px gaps), and the page scrolls as a whole.

## Elevation & Depth

Flat. Structure comes from 1px hairlines and tonal steps: white bars and panes, light grey fills, darker grey on hover. Shadows are kept for things that open over the work.

**Shadow Vocabulary:**
- **Ambient** (`--shadow`: `0 1px 2px` at 6% and `0 10px 28px` at 8%, tinted from `--base`): every menu (Export, sort, the project ⋯, the tile ⋯ and right-click menus), the shortcuts popover, dialogs.

The app bar, pane bars, buttons, the Export button, the legend and zoom chips, the rail, start tiles, preview tiles and the tile ⋯ button carry no shadow. On My trees, hover is a darker grey well, never a lift.

### Named Rules
**The Lift Means Open Rule.** A shadow means the element has opened over the work and will close again: menus, popovers, dialogs. Anything docked or sitting in the flow gets a hairline border, not a shadow.

## Shapes

Small, tight corners in the editor chrome, softer corners on page-level objects. In the editor: 2px legend swatches, 4px pane tools, menu items and the sentence field, 5px app-bar controls and the legend chip, 6px for the Export menu. On My trees: 4px for the "In editor" tag and the search clear button, 5px for the header tools, 6px for the search field, rail items and the tile ⋯ button, 8px for start-tile icon squares, 10px for start tiles and preview wells. Elsewhere: 7px fields, 9px buttons, 12px dialogs, 14px for the shortcuts popover, full pills for status chips. Borders are always 1px Grey Rule. My trees uses almost none: the rail, start tiles and wells are borderless, and only menus, the tile ⋯ button and the hovered search field draw a hairline. An empty or unfinished tree shows its muted line inside the plain well, with no dashed border.

## Components

### Buttons
Compact, quiet, and the same height everywhere they sit together.
- **Default** (`.btn`): white, 1px rule border, 9px radius, 34px tall, 0 14px padding, Label type. Hover turns Grey Deep. In the editor app bar this is the outlined Save button.
- **Primary** (`.btn.primary`): Mint fill with a transparent border, so the fill covers the border edge, and Mint Ink text and icons. Hover mixes 14% ink into the mint and the whole button darkens evenly. Used once per view. In the app bar it has no shadow.
- **Danger** (`.btn.primary.danger`): Signal Red fill with a transparent border, white text, no shadow.
- **Ghost** (`.btn.ghost`): no fill or border, muted text; hover fills Grey Deep and inks the text. New and Example in the app bar.
- **Icon** (`.icon-btn`): 36px square (28px in the app bar), muted icon, Grey Deep hover; danger icons hover to Red Wash with red icon.
- **App bar sizing:** every control in the app bar is 28px tall with 5px corners, 0 10px padding, 0.8rem labels and 14px icons.
- **Disabled:** 45% opacity, no shadow, default cursor. **Focus:** 2px Mint Strong outline, 2px offset.

### App bar
The editor's only top chrome. White, 44px, 1px rule below, three columns (`auto / 1fr / auto`). Left: the brand at 0.74rem and the tabs as 28px borderless items (5px corners), the current one Grey Deep with ink text. Centre: the title and project breadcrumb as 28px click-to-edit items, then the save status as plain coloured text. Right: New and Example (ghost), Save (outlined, 8px gap before it), Export (mint), a 1px by 18px separator, and the theme toggle.

On My trees the same bar keeps the brand and tabs on the left and only the theme toggle on the right; the centre slot holds search instead of the title.

### Search field (My trees)
A 30px field in the app bar's centre slot, at most 380px wide: Grey Deep fill, 6px corners, 0 10px padding, a 14px muted search icon, 0.82rem text and a muted "Search all trees" placeholder. Hover adds a 1px Grey Rule border; focus turns it white with a 1px Mint Strong border. The browser's own clear control is hidden; a 20px clear button (12px cross, 4px corners, muted, Grey Deep hover) appears once there is text. It searches every project, and appears only once any tree exists.

### Export menu
A mint Export button with a download icon, the label and a ▾ chevron. It opens a 220px white menu 6px below, right-aligned: 1px rule, 6px corners, 4px padding, Ambient shadow, fading in over 0.12s. Each item is a two-line button: a 0.84rem 500 label (PNG image, SVG) over a 0.74rem muted hint. Items hover Grey Deep with 4px corners. The trigger dims to 45% while there is no tree to export. Escape or a click outside closes it.

### Compact menus
Action menus (the project ⋯, the tile ⋯, right-click on a tile, and the sort dropdown) use the Export menu's shell (white, 1px rule, 6px corners, 4px padding, Ambient shadow, 0.12s fade) with one-line items: 30px tall, 0 10px 0 8px padding, a 16px icon column with 14px muted icons, a 9px gap, and a 0.84rem 400 label. Hover and keyboard focus fill Grey Deep. A 1px Grey Rule separator (4px 6px margin) sets off the destructive item, which comes last in Signal Red with a red icon and Red Wash on hover. The tile menu reads Open, Rename, Move to…, Download, separator, Delete. The sort menu is 160px wide and marks the current order with a check in the icon column. Button-triggered menus open 6px below their trigger; right-click menus open at the cursor, kept 8px inside the viewport, and close on scroll. Arrow keys, Home and End move between items; Escape returns focus to the trigger.

### Pane bar
White, 36px, 1px rule below, 14px left padding. The pane title sits left; tools sit right as 26px borderless buttons (4px corners, 0 8px padding, 0.76rem, muted, Grey Deep hover).

### Zoom controls
A floating chip in the tree canvas's bottom-right corner, matching the legend: white, 1px rule, 5px corners, 1px padding, no shadow. Inside, zoom out, the percentage, zoom in and Fit as 26px borderless buttons (4px corners, 0 8px padding, 0.76rem, muted, Grey Deep hover); the percentage uses tabular figures and is at least 46px wide. Hidden while the tree is empty.

### Sentence row
A 42px row under the editor's pane bar: a muted 0.76rem "Sentence" label, then a 28px field filling the rest. The field rests on Grey Light with a 1px rule and 4px corners; hover darkens the border; focus turns it white with a 1px Mint Strong border and outline.

### Canvas
The tree pane's canvas is `--surface`, the same as the pane, so the tree sits directly on the whole panel with no frame or artboard. Export fills its background with `--surface` too, so what you see is what PNG and SVG export produce.

### Relations legend
A chip docked 12px from the canvas's bottom-left corner: white, 1px rule, 5px corners, at least 28px tall, 4px 10px padding, 0.74rem muted text, no shadow. Swatches are 10px squares with 2px corners and a faint ink ring, in Focus Yellow, C-command Pink and Dominance Blue. It appears only while a node is selected, rising 6px into place over 0.18s, and wraps if the pane is narrow.

### Projects rail
A flush 232px column with no border or fill. A "Projects" head (0.76rem 600 muted, sentence case), then 32px rail items 1px apart: 6px corners, 0 10px padding, a 15px folder icon, the name (0.84rem, truncated) and a muted tabular count at the right. Hover fills Grey Deep. The current project fills Grey Deep, sets its name in 600, and swaps to a filled ink folder. New project is the last item, muted with a plus. The footer sits at the bottom: Download backup as a muted rail item, and "Saved in this browser only" as a 0.74rem muted note. Focus is a 2px Mint Strong outline set inside the item. Below 760px the rail is replaced by a project select and a 36px New project icon button.

### Content header
One 32px row: the project name in Heading type (truncated), the muted tree count, a 28px ⋯ icon button for the project menu (Rename project, Download project backup, Download all projects, separator, Delete project), and the sort trigger pushed to the right. Header tools are borderless 28px buttons with 5px corners, 0 8px padding and 0.8rem muted labels; hover or an open menu fills Grey Deep with ink text. The sort trigger shows the current order ("Last edited" or "Created") with a 13px chevron and appears only when there are two or more trees. While searching, the header reads "Results for …" and the ⋯ and start row are hidden.

### Start tiles
Two buttons at the top of a project, New tree and Start from example. Each is a borderless Grey Deep tile with 10px corners and 10px 14px 10px 10px padding: a 36px icon square (8px corners, 18px icon), then a 0.86rem 600 label over a 0.76rem muted hint. New tree's square is Mint with Mint Ink icon; Example's is white with an ink tree icon. Hover darkens the tile; focus is a 2px Mint Strong outline, 2px offset.

### File tiles
A saved tree in the grid. The whole tile is one button: a Grey Deep well with a 4:3 aspect ratio, 10px corners, 18px 16px padding and no border or shadow, holding the outline preview (scaled to fit; leaf words knocked out in the surface colour). Below the well, 10px down: the title (0.88rem 500, one line) and muted meta (0.76rem, "Edited …" or "Created …" to match the sort, prefixed with the project name in search results). Hover, or an open menu, darkens the well over 0.15s; focus outlines the well in 2px Mint Strong. A 28px ⋯ button (white, 1px rule, 6px corners) appears 8px from the well's top-right corner on hover, focus or open menu, and always on touch screens. The tree open in the editor carries an "In editor" tag 8px from the top-left: 20px tall, 4px corners, 0.7rem 600, Ink fill with surface-coloured text.

### Empty states
A single muted line (0.86rem), with no illustration, box or button: "Nothing in [project] yet. Start a tree and press Save to file it here." under the start row, "No trees in any project match …" for search, and a one-line read error.

### Inputs
- **Text field:** white, 1px rule, 7px radius, 6px 10px padding (36px tall in dialogs), muted placeholder; focus is a 2px Mint Strong outline set inside the border.
- **Select:** the text field with a drawn chevron and 32px right padding.

### Status chip
A 24px pill, 0 10px padding, 0.76rem semibold, coloured text on a 12% wash of the same colour, with an optional 6px dot. Muted, saved (green), unsaved (amber) and error (red). Fades in over 0.2s. In the editor app bar it drops the wash and pill and becomes 0.74rem 500 text with the dot.

### Dialog and popover
`<dialog>` with a white 420px body, 12px radius, 20px padding, Ambient shadow, over a 35% black backdrop. One-line title (1rem semibold), a short body line, fields, then actions right-aligned with the primary last. The keyboard shortcuts popover is a 480px white sheet with 14px corners, the Ambient shadow and a 20% black backdrop.

### Code editor
A 56px Grey Light gutter with right-aligned 13px mono line numbers and fold toggles, beside a white text area of Plex Mono 13px on a 23px grid. A coloured `<pre>` overlay sits under a transparent `<textarea>`, so both must share the same font, padding and line height exactly.

### Icons
Line icons at 14 to 15px, stroked in `currentColor`. Example uses the tree icon. The sparkle is not used: it reads as "AI" and nothing here is AI.

### Legacy floating layout
With `FLAGS.standardEditor` off, the editor falls back to the older layout: the global navbar stays, and controls sit in frosted pills over the panes (72% surface with a 14px blur, 14px corners, 44px tall, with a light float shadow) and the legend is a centred pill. It is kept only behind the flag. Don't build new surfaces on it.

### Legacy My trees page
With `FLAGS.standardEditor` off, My trees falls back to the older page: the sticky 58px frosted navbar with a lifted segmented tab track, a Boldonse "My trees" title, a boxed library panel with a segmented sort control, bordered 14px tree cards with a resting shadow that lift 2px on hover, and a dashed New tree card. It is kept only behind the flag. Don't build new surfaces on it.

## Do's and Don'ts

### Do:
- **Do** follow desktop editor conventions in the editor: one app bar, a labelled bar over each pane, panes that meet at hairlines.
- **Do** keep app-bar controls at 28px with 5px corners, pane tools at 26px with 4px corners, the pane bar at 36px and the sentence row at 42px.
- **Do** collapse button labels to icons as space runs out (1100px, 760px, 560px), rather than dropping controls.
- **Do** derive every light-mode grey from `--base` (#f5f5f5); use `--surface-2` for quiet fills and `--surface-3` for hovers and the current app-bar tab.
- **Do** keep the mint fill (#67e69e) for the one committing element in view, with black (Mint Ink) text and icons on it. In the editor that is Export. Use Mint Strong for mint text and focus outlines.
- **Do** keep the tree directly on the pane background. Don't draw a frame or artboard around it.
- **Do** write `-webkit-backdrop-filter` before `backdrop-filter`.
- **Do** hide controls that have nothing to act on, rather than showing them disabled (zoom on an empty tree; search, sort and Download backup before there are trees).
- **Do** show saved trees on My trees as borderless Grey Deep wells (10px corners, 4:3) with the title and muted meta beneath; hover darkens the well.
- **Do** put per-item actions in a ⋯ menu that right-click also opens, using compact one-line items with the destructive item last, after a separator, in Signal Red.
- **Do** keep the My trees rail flush: no border or fill, 32px items with 6px corners, the current item in Grey Deep.
- **Do** respect `prefers-reduced-motion`; motion stays short (0.12 to 0.25s ease) and moves at most 6px.

### Don't:
- **Don't** change how trees are drawn: node fonts, colours, spacing and lines belong to the renderer.
- **Don't** bring back boxed panels: framed cards in rows with gaps around them.
- **Don't** build new editor UI on the legacy floating pills, or new pages on the legacy My trees cards, navbar or segmented control; they exist only for `standardEditor: false`.
- **Don't** give tiles a border, a shadow or a hover lift, or use a dashed border for an empty state.
- **Don't** drift into generic SaaS styling: gradients, big hero type, purple-blue palettes, decorative illustration.
- **Don't** fall back on the dated academic look: plain form controls, grey boxes, default browser styling.
- **Don't** put saturated colour in the chrome; it belongs to the tree, its relations and the status text.
- **Don't** set sentences in Boldonse, or use it below 0.74rem.
- **Don't** use the sparkle icon as a stand-in for "example" or anything else; it reads as AI.
- **Don't** add counters or metrics (node, leaf, character, line counts) to the editor. Tree counts per project on My trees are the exception.
- **Don't** put a shadow on anything docked or in the flow; hairlines separate, shadows are for menus, popovers and dialogs.

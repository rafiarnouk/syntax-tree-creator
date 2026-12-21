---
name: Syntax Tree Creator
description: A code-editor-grade bracket notation editor for linguistic syntax trees.
colors:
  cream-base: "#fdf7e2"
  paper-white: "#ffffff"
  cream-light: "#fffcf2"
  cream-deep: "#f2eddd"
  cream-rule: "#ded9c4"
  slate-ink: "#073642"
  slate-muted: "#586e75"
  ink-blue: "#2176b5"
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
  page-title:
    fontFamily: "Boldonse, IBM Plex Serif, serif"
    fontSize: "1.45rem"
    fontWeight: 400
    lineHeight: 1.3
  title:
    fontFamily: "Host Grotesk, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 600
  body:
    fontFamily: "Host Grotesk, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
  label:
    fontFamily: "Host Grotesk, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 500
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
  field: "7px"
  control: "9px"
  container: "12px"
  float: "14px"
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
    textColor: "{colors.slate-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "34px"
  button-hover:
    backgroundColor: "{colors.cream-deep}"
  button-primary:
    backgroundColor: "{colors.ink-blue}"
    textColor: "{colors.paper-white}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "34px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.control}"
    height: "34px"
  button-ghost-hover:
    backgroundColor: "{colors.cream-deep}"
    textColor: "{colors.slate-ink}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.control}"
    size: "36px"
  nav-tab:
    backgroundColor: "transparent"
    textColor: "{colors.slate-muted}"
    typography: "{typography.label}"
    rounded: "8px"
    padding: "0 13px"
    height: "32px"
  nav-tab-active:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-blue}"
  segmented:
    backgroundColor: "{colors.cream-light}"
    rounded: "10px"
    padding: "3px"
  segmented-option-active:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.field}"
    height: "30px"
  text-field:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.field}"
    padding: "6px 10px"
    height: "36px"
  status-chip:
    typography: "{typography.overline}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "24px"
  float:
    rounded: "{rounded.float}"
    padding: "4px"
    height: "44px"
  tree-card:
    backgroundColor: "{colors.paper-white}"
    rounded: "{rounded.float}"
  tree-card-preview:
    backgroundColor: "{colors.cream-light}"
    rounded: "10px"
    height: "190px"
  dialog:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.container}"
    padding: "20px"
    width: "420px"
---

# Design System: Syntax Tree Creator

## Overview

**Creative North Star: "The Linguist's Workbench"**

A well-kept bench for one job: building a correct tree. The bracket notation and the tree drawing are the work on the bench, and they fill it edge to edge. Every tool sits within reach, as a small frosted pill set down over the work, and nothing on the bench is ornamental. People come back to it night after night for homework, lectures and papers, so it is built for repeated use: things stay where they were, controls are the size of a hand, and the interface never asks to be looked at.

The feel is **precise**: tight alignment, exact control heights, code-editor discipline in the text pane, and a single accent blue used only where something is chosen or about to be committed. Warmth comes from the cream paper under the work, not from decoration.

The workbench rejects three looks. **Boxed panels:** framed cards in rows with cream gaps around them; the full-page editor exists to get away from that. **Generic SaaS:** gradients, big hero type, purple-blue startup styling. **Dated academic:** the plain, form-like look of older linguistics tools.

**Key Characteristics:**
- The editor and the tree fill the page under the navbar; there are no framing panels.
- Controls float over the work in frosted pills (72% surface, 14px blur), grouped by job.
- Warm cream paper, slate ink, one accent blue.
- Three type voices: Boldonse for the name, Host Grotesk for the interface, IBM Plex Mono for notation.
- Colour is reserved for the tree, its relations, and status.

## Colors

Warm cream paper and Solarized-derived slate ink, with one working blue and a small set of signal and tree colours that never leak into the chrome.

### Primary
- **Ink Blue** (#2176b5): the only interface accent. Primary buttons (Save, dialog confirm), the active navbar tab's text, fold-toggle hovers, focus outlines (2px), and the focus glow on the sentence field (`rgba(33,118,181,0.14)` ring). Never used as a fill for large areas.

### Neutral
- **Cream Base** (#fdf7e2): the page colour in light mode, and the single source for the other creams. `--surface-2`, `--surface-3`, `--border` and the shadow tint are computed from `--base` in OKLab, so changing `--base` re-tints the whole light theme.
- **Paper White** (#ffffff): editor and tree panes, cards, dialogs, resting buttons. The work sits on white, the page around it on cream.
- **Cream Light** (#fffcf2, derived): quiet fills such as the My trees sidebar, library toolbar, segmented track, and tree-card previews.
- **Cream Deep** (#f2eddd, derived): hover only, plus the navbar tab track.
- **Cream Rule** (#ded9c4, derived): every 1px border and divider.
- **Slate Ink** (#073642): all primary text and the tree's lines in outline previews.
- **Slate Muted** (#586e75): secondary text, ghost buttons, icons at rest, uppercase overlines.

### Signal and tree colours
- **Signal Red** (#dc322f) on **Red Wash** (#fbeae4): destructive buttons and delete hovers, bracket errors.
- **Signal Green** (#0f7b55) and **Signal Amber** (#b45309): saved and unsaved status chips, as text on a 12% wash of their own colour.
- **Focus Yellow** (#fef08a), **C-command Pink** (#fbcfe8), **Dominance Blue** (#bae6fd): highlights drawn behind tree nodes when one is selected, explained by the legend.
- The tree's own colours (`--tree-node`, `--tree-leaf`, `--tree-line`, `--depth-0` to `--depth-4`) belong to the renderer and are not interface colours.

Dark mode is a separate, hand-set Solarized Dark palette (`--bg: #00212b`, `--surface: #002b36`, `--ink: #eee8d5`, accent `#3d9de3`). It does not derive from `--base`.

### Named Rules
**The One Blue Rule.** Ink Blue marks the one thing that is chosen or about to be committed. If two blue things compete in one view, one of them is wrong.

**The Colour Belongs to the Tree Rule.** Saturated colour appears only in the tree drawing, the relation highlights and the status chips. Chrome is cream, white, slate and one blue.

**The One Base Rule.** Light-mode creams are never hard-coded. Change `--base` and let `--surface-2`, `--surface-3` and `--border` follow.

## Typography

**Display Font:** Boldonse (fallback IBM Plex Serif, serif), used for the product name and page titles only.
**Interface Font:** Host Grotesk (fallback sans-serif), weights 400 to 700, used for everything else, including tree labels.
**Code Font:** IBM Plex Mono (fallback monospace), used for the bracket editor, its gutter, and code-like badges.

Boldonse is the only flourish: a wide, heavy display face kept to two or three words at a time. Host Grotesk keeps the interface neutral, and Plex Mono gives the editor real code-editor texture.

### Hierarchy
- **Brand** (Boldonse 400, 0.92rem, line-height 1): the navbar name. Nowhere else at this size.
- **Page title** (Boldonse 400, 1.45rem, line-height 1.3): page-level headings such as the My trees project title.
- **Title** (Host Grotesk 600, 1.12rem; 0.98rem inside floats): the open tree's title and its project breadcrumb (500, muted).
- **Body** (Host Grotesk 400, 0.9rem): hints, descriptions, dialog text, card metadata.
- **Label** (Host Grotesk 500, 0.8 to 0.86rem): buttons, tabs, segmented options, fields.
- **Overline** (Host Grotesk 600, 0.68 to 0.72rem, uppercase, 0.08em tracking): pane and field labels such as "Sentence", and status chips (0.76rem, not uppercase).
- **Code** (IBM Plex Mono 400, 13px, 23px line height, tab size 2): editor text and gutter. The 23px line height is `--line-h`, and the editor's geometry depends on it.
- **Tree** (Host Grotesk, 14px; labels 600, the selected node 700): node labels in the SVG. Owned by the renderer.

### Named Rules
**The Two-Word Display Rule.** Boldonse never sets a sentence. If it would wrap, use Host Grotesk 600 instead.

## Layout

- **The editor page is full-bleed.** Under the 58px sticky navbar, the editor and tree panes fill the viewport (`height: calc(100dvh - 59px)`), split by a draggable 1px divider (default 44.4% editor). The navbar spans the full width when the full-page editor is on.
- **Floating controls, padded content.** Pills sit 12px in from the pane edges in a top and a bottom `float-bar`. Pane content is padded so it starts and ends clear of them (editor 72px top, 76px bottom; tree area 76px 24px 72px).
- **Other pages are centred.** Pages without the full-page editor use a 1320px max-width column with 20px side padding and an 18px vertical gap. My trees is a single 232px sidebar plus a fluid grid of 250px-minimum cards with 18px gaps.
- **Spacing rhythm.** Small and dense: 2px inside toolbars, 4 to 6px between related controls, 10 to 12px between groups, 16 to 20px for padding inside containers.
- **Breakpoints.** 760px (panes stack vertically, page scroll returns), 640px (navbar hides the name), 560px (inactive tab labels hide). Pane-level container queries hide tool button labels below 380px.

## Elevation & Depth

Mostly flat with tonal layering: cream page, white work surface, darker cream on hover. Shadows lift only what floats above the work.

**Shadow Vocabulary:**
- **Ambient** (`--shadow`: `0 1px 2px` at 6% and `0 10px 28px` at 8%, tinted from `--base`): dialogs, popovers, hovered tree cards, the old-layout panel.
- **Float** (`0 1px 2px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.07)`): the frosted pills over the panes.
- **Selected segment** (`0 0 0 1px var(--border), 0 1px 3px rgba(0,0,0,0.08)`): the active navbar tab and segmented option.
- **Resting card** (`0 1px 2px rgba(0,0,0,0.05)`): tree cards before hover.

**Glass:** floats are `color-mix(in srgb, var(--surface) 72%, transparent)` with `blur(14px) saturate(150%)`; the navbar is 85% page colour with `blur(12px) saturate(140%)`. Always write `-webkit-backdrop-filter` before `backdrop-filter`: the build keeps only the last of the pair, and Chrome needs the standard one.

### Named Rules
**The Lift Means Float Rule.** A shadow means the element sits above the work and the work continues beneath it. Anything that sits in the flow gets a border, not a shadow.

## Shapes

Gently rounded, stepped by size: 7px for fields and small toggles, 8 to 9px for buttons and tabs, 10 to 12px for tracks, previews and dialogs, 14px for floats and cards, and full pills for status chips and the relations legend. Borders are always 1px Cream Rule; the dashed 1.5px border is reserved for "nothing here yet" (empty tree previews, the New tree card).

## Components

### Buttons
Compact, quiet, and the same height everywhere they sit together.
- **Default** (`.btn`): white, 1px rule border, 9px radius, 34px tall, 0 14px padding, Label type. Hover turns Cream Deep.
- **Primary** (`.btn.primary`): Ink Blue fill, white text, a 1px blue-tinted shadow. Hover mixes 14% ink into the blue. Used once per view.
- **Danger** (`.btn.primary.danger`): Signal Red fill, white text, no shadow.
- **Ghost** (`.btn.ghost`): no fill or border, muted text; hover fills Cream Deep and inks the text. The default inside floats.
- **Icon** (`.icon-btn`): 36px square (30px `.small`, which gets a border and resting shadow), muted icon, Cream Deep hover; danger icons hover to Red Wash with red icon.
- **Disabled:** 45% opacity, no shadow, default cursor. **Focus:** 2px Ink Blue outline, 2px offset.

### Navigation
- **Navbar:** sticky, 58px, frosted page colour, 1px bottom rule. Three columns: name left, tabs centred, theme toggle right.
- **Tabs** (`.nav-tab`): a Cream Deep track with a 1px rule and 11px radius, 3px padding. Tabs are 32px, muted; the current tab is a white lifted segment with Ink Blue text.

### Segmented control
A Cream Light track (1px rule, 10px radius, 3px padding) of 30px options; the pressed option is white with the selected-segment shadow and ink text. Used for sorting and view switches.

### Inputs
- **Text field:** white, 1px rule, 7px radius, 6px 10px padding (36px tall in dialogs), muted placeholder; focus is a 2px Ink Blue outline set inside the border.
- **Select:** the text field with a drawn chevron and 32px right padding.
- **Sentence field (float):** an overline "Sentence" label and an inline input inside a float; focus turns the border 60% blue and adds a 3px blue glow.

### Status chip
A 24px pill, 0 10px padding, 0.76rem semibold, coloured text on a 12% wash of the same colour, with an optional 6px dot. Muted, saved (green), unsaved (amber) and error (red). Fades in over 0.2s.

### Float (signature component)
The workbench's tool tray. A frosted pill (14px radius, 44px minimum height, 4px padding, 85%-opacity rule border, Float shadow) that sits over a pane in a top or bottom `float-bar`. It groups one job: the title breadcrumb, the document actions, the sentence, the view controls, editor tools. Controls inside are ghost-style and 34px tall. A lone pill stays on the left; a second pill on the same bar goes right. Controls that do nothing in the current state are hidden, not disabled (zoom on an empty tree).

### Tree card
White, 1px rule, 14px radius, resting shadow. A 190px Cream Light preview inset 6px shows an outline of the tree; the body below holds the title and metadata. Hover lifts 2px, takes the Ambient shadow and a 45% blue border. The "New tree" card is the same shape with a dashed border.

### Dialog
`<dialog>` with a white 420px body, 12px radius, 20px padding, Ambient shadow, over a 35% black backdrop. One-line title (1rem semibold), a short body line, fields, then actions right-aligned with the primary last.

### Relations legend
A pill-shaped key, 0.74rem muted text, with dots in Focus Yellow, C-command Pink and Dominance Blue. It appears only while a node is selected, rising 6px into place over 0.18s.

### Code editor
A 56px Cream Light gutter with right-aligned 13px mono line numbers and fold toggles, beside a white text area of Plex Mono 13px on a 23px grid. A coloured `<pre>` overlay sits under a transparent `<textarea>`, so both must share the same font, padding and line height exactly.

## Do's and Don'ts

### Do:
- **Do** let the editor and the tree fill the page edge to edge, and put controls in floats over them.
- **Do** group floating controls by job, one pill per job, and pad pane content so it starts and ends clear of the pills (72 to 76px).
- **Do** derive every light-mode cream from `--base` (#fdf7e2); use `--surface-2` for quiet fills and `--surface-3` for hovers only.
- **Do** keep Ink Blue (#2176b5) for the one chosen or committing element in view, plus focus outlines.
- **Do** keep control heights consistent within a row (34px buttons, 32px tabs, 30px segments, 44px floats).
- **Do** write `-webkit-backdrop-filter` before `backdrop-filter`.
- **Do** hide controls that have nothing to act on, rather than showing them disabled.
- **Do** respect `prefers-reduced-motion`; motion stays short (0.12 to 0.25s ease) and moves at most 6px.

### Don't:
- **Don't** change how trees are drawn: node fonts, colours, spacing and lines belong to the renderer.
- **Don't** bring back boxed panels: framed cards in rows with cream gaps around them, or toolbars on rows of their own.
- **Don't** drift into generic SaaS styling: gradients, big hero type, purple-blue palettes, decorative illustration.
- **Don't** fall back on the dated academic look: plain form controls, grey boxes, default browser styling.
- **Don't** put saturated colour in the chrome; it belongs to the tree, its relations and the status chips.
- **Don't** set sentences in Boldonse, or use it below 0.92rem.
- **Don't** add counters or metrics (node, leaf, character, line counts) to the interface.
- **Don't** use a shadow on anything that sits in the flow; borders separate, shadows float.

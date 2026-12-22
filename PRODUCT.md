# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Linguistics students** drawing syntax trees for homework, problem sets and exam prep.
- **Instructors and TAs** making trees for lectures, slides, handouts and answer keys.
- **Researchers** putting trees into papers, theses and talks.

All three are typing a tree they already have in mind, or reworking one until the analysis is right. They come to get a correct, clean tree out, not to explore the tool.

## Product Purpose

A web editor for linguistic syntax trees. You type labeled bracket notation (`[S [NP the dog] [VP barks]]`) and a live tree drawing stays in sync as you type. Success is a correct tree that is quick to build, easy to revise, and ready to drop into slides, handouts or homework.

## Positioning

Other bracket-notation tree tools treat the input as a plain text box. This one treats bracket notation as a structured language and gives it real code-editor support: a guided label-and-content slot when you type `[`, forced auto-indent, bracket matching, folding, click-to-jump between the text and the tree, and a live tree that is always in sync.

## Operating Context

- Used at a desk on a laptop or desktop, usually alongside the assignment, paper or slide deck the tree is for.
- Finished trees leave the app as PNG or SVG images for slides, handouts and homework.
- Trees are worked over more than one sitting, so they are saved and organised into projects.

## Capabilities and Constraints

- **Top-down editor:** bracket-notation editor beside a live SVG tree, with a reference sentence, auto-indent, folding, a `/null` → ∅ shortcut, and PNG/SVG export.
- **Relations:** selecting a node highlights the nodes it c-commands and dominates.
- **My trees:** saved trees, each in exactly one project; a default project called "Scratch" always exists. Trees can be saved before they have any content. Projects can be downloaded as a JSON backup.
- **Bottom-up builder:** exists but is hidden by a feature flag (`feature-flags.ts`).
- **Storage:** trees are kept in the browser's localStorage for now. Moving to Firebase (accounts and cloud saving) is planned behind the existing `TreeStore` interface.
- **Stack:** Next.js App Router and TypeScript, deployed on Vercel. The editor and builder are vanilla DOM controllers, not React components, by design.
- **Terminology:** "tree", "project", "Scratch", "reference sentence", "top-down" and "bottom-up".
- **Undecided:** sharing trees by link, accounts, and any export beyond PNG and SVG.

## Brand Commitments

- The name is **Syntax Tree Creator**. There is no logo or favicon.
- **The tree rendering itself must stay as it is.** Interface work should not change how trees are drawn.
- **The fonts stay:** Boldonse for the wordmark, Host Grotesk for the interface, IBM Plex Mono for notation.
- **The editor should read as a standard design or editing tool**, in the conventions of Figma and Photoshop: docked panels, a canvas, compact toolbars. It should not look like an AI-generated app, and it should not borrow a themed visual world from outside the category.

## Evidence on Hand

- A built-in example tree, behind the editor's Example button.
- There are no testimonials, user counts or usage data. Don't invent any.

## Product Principles

1. **The tree is the output.** Everything else in the interface exists to get a correct tree out, and stays out of its way.
2. **Editor-grade, not a text box.** The editing experience is the product's main difference, so it should feel as dependable as a real code editor.
3. **Practical over decorative.** People come with a job to finish, such as homework, a lecture or a paper, so the interface should help them finish it fast.
4. **Never lose work.** Drafts survive a reload, and saving is always available, even for a tree with no content yet.

"use client";

import { useEffect, useRef, useState } from "react";
import { TreeEditor } from "@/lib/tree-editor/editor";
import { DocumentActions, DocumentTitle } from "@/components/DocumentBar";
import SplitDivider from "@/components/SplitDivider";
import { ChevronDownIcon, CompressIcon, DownloadIcon, HighlighterIcon, IndentIcon, KeyboardIcon, MinusIcon, PlusIcon } from "@/components/icons";
import ThemeToggle from "@/components/ThemeToggle";
import { useWorkspace } from "@/components/Workspace";
import { FLAGS } from "@/feature-flags";

const FORMAT_TITLE = "Reformat to the standard indentation (collapses leaves, expands everything else)";

// TreeEditor is a vanilla DOM controller, not a React component — it owns
// this subtree's DOM directly (overlay/gutter/tree innerHTML, cursor
// position) the same way a charting or editor library would. This wrapper
// just mounts it once; the `mounted` guard is needed because React's Strict
// Mode runs effects twice in development, which would otherwise attach every
// event listener twice.
export default function TreeEditorApp({
  hidden,
  onReady,
  nav,
}: {
  hidden?: boolean;
  onReady: (editor: TreeEditor) => void;
  nav: React.ReactNode;
}) {
  const { save, session } = useWorkspace();
  const rootRef = useRef<HTMLDivElement>(null);
  const workspaceRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  useEffect(() => {
    if (!rootRef.current || mounted.current) return;
    mounted.current = true;
    onReady(new TreeEditor(rootRef.current));
  }, [onReady]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      if (session.getState().status !== "saved") save();
    }
  };

  if (FLAGS.standardEditor) {
    return (
      <div className="app editor-full editor-std" ref={rootRef} hidden={hidden} onKeyDown={onKeyDown}>
        <header className="appbar">
          <nav className="appbar-start" aria-label="Main">
            {nav}
          </nav>
          <div className="appbar-doc">
            <DocumentTitle />
          </div>
          <div className="appbar-end">
            <DocumentActions primarySave={false} />
            <ExportMenu />
            <span className="appbar-sep" aria-hidden="true" />
            <ThemeToggle />
          </div>
        </header>

        <div className="workspace" ref={workspaceRef}>
          <section className="pane editor-pane" aria-labelledby="editorPaneTitle">
            <div className="pane-bar">
              <h2 className="pane-title" id="editorPaneTitle">
                Bracket notation
              </h2>
              <button type="button" className="tool-btn" popoverTarget="shortcutsPopover" title="Keyboard shortcuts">
                <KeyboardIcon size={15} />
                <span className="tool-btn-label">Shortcuts</span>
              </button>
              <button className="tool-btn" id="compressBtn" type="button" title="Put the whole tree on one line" hidden={!FLAGS.compressButton}>
                <CompressIcon size={14} />
                <span className="tool-btn-label">Compress</span>
              </button>
              <button className="tool-btn" id="formatBtn" type="button" title={FORMAT_TITLE}>
                <IndentIcon size={14} />
                <span className="tool-btn-label">Auto-indent</span>
              </button>
            </div>
            <label className="sentence-row">
              <span className="sentence-row-label">Sentence</span>
              <SentenceInput />
            </label>
            <EditorBody />
          </section>

          <SplitDivider container={workspaceRef} />

          <section className="pane tree-pane" aria-labelledby="treePaneTitle">
            <h2 className="sr-only" id="treePaneTitle">
              Tree
            </h2>
            <div className="canvas">
              <div className="tree-area" id="treeArea" />
              <TreeLegend />
              <TreeControls exportButtons={false} />
            </div>
          </section>
        </div>

        <ShortcutsPopover />
      </div>
    );
  }

  return (
    <div className="app editor-full" ref={rootRef} hidden={hidden} onKeyDown={onKeyDown}>
      <div className="workspace" ref={workspaceRef}>
        <section className="pane editor-pane">
          <EditorBody />
          <div className="float-bar top">
            <div className="float doc-float">
              <DocumentTitle />
            </div>
          </div>
          <div className="float-bar bottom">
            <span />
            <div className="float">
              <button
                type="button"
                className="tool-btn"
                popoverTarget="shortcutsPopover"
                aria-label="Keyboard shortcuts"
                title="Keyboard shortcuts"
              >
                <KeyboardIcon size={16} />
              </button>
              <button className="tool-btn" id="compressBtn" type="button" title="Put the whole tree on one line" hidden={!FLAGS.compressButton}>
                <CompressIcon size={14} />
                <span className="tool-btn-label">Compress</span>
              </button>
              <button className="tool-btn" id="formatBtn" type="button" title={FORMAT_TITLE}>
                <IndentIcon size={14} />
                <span className="tool-btn-label">Auto-indent</span>
              </button>
            </div>
          </div>
        </section>

        <SplitDivider container={workspaceRef} />

        <section className="pane tree-pane">
          <div className="tree-area" id="treeArea" />
          <div className="float-bar top">
            <label className="float sentence-float">
              <span className="sentence-label">Sentence</span>
              <SentenceInput />
            </label>
            <div className="float">
              <DocumentActions />
            </div>
          </div>
          <div className="float-bar bottom">
            <TreeLegend />
            <div className="float tree-view-float">
              <TreeControls />
            </div>
          </div>
        </section>
      </div>

      <ShortcutsPopover />
    </div>
  );
}

function SentenceInput() {
  return <input type="text" id="refSentence" className="ref-input" placeholder="e.g. The dog might chase the cat." autoComplete="off" />;
}

function EditorBody() {
  return (
    <div className="editor-wrap">
      <div className="gutter" id="gutter" />
      <div className="editor-scroll" id="editorScroll">
        <pre id="overlay" aria-hidden="true" />
        <textarea id="editor" spellCheck={false} autoCapitalize="off" autoComplete="off" />
        <div className="autocomplete" id="autocomplete" hidden />
      </div>
    </div>
  );
}

function TreeControls({ exportButtons = true }: { exportButtons?: boolean }) {
  return (
    <div className="tree-controls">
      <div className="zoom-toggle" id="zoomControls" role="group" aria-label="Zoom">
        <button type="button" className="zoom-btn" id="zoomOutBtn" aria-label="Zoom out">
          <MinusIcon size={14} />
        </button>
        <button type="button" className="zoom-btn zoom-pct" id="zoomResetBtn" aria-label="Reset zoom to 100%">
          100%
        </button>
        <button type="button" className="zoom-btn" id="zoomInBtn" aria-label="Zoom in">
          <PlusIcon size={14} />
        </button>
        <button type="button" className="zoom-btn" id="zoomFitBtn" aria-label="Fit tree to view">
          Fit
        </button>
      </div>
      {exportButtons && (
        <div className="style-toggle" id="exportControls" role="group" aria-label="Save tree as an image">
          <button type="button" className="style-btn" id="exportPngBtn" title="Save as PNG">
            <DownloadIcon /> PNG
          </button>
          <button type="button" className="style-btn" id="exportSvgBtn" title="Save as SVG">
            <DownloadIcon /> SVG
          </button>
        </div>
      )}
      <button type="button" className="highlight-toggle-btn" id="highlightToggleBtn" aria-pressed="true" title="Disable node highlighting">
        <HighlighterIcon />
      </button>
    </div>
  );
}

// The editor finds the two items by id and disables them while there is no tree to export.
function ExportMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="export-menu" ref={ref}>
      <button type="button" className="btn primary export-trigger" aria-label="Export" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <DownloadIcon size={14} />
        <span>Export</span>
        <ChevronDownIcon size={13} />
      </button>
      <div className="menu" role="menu" hidden={!open} onClick={() => setOpen(false)}>
        <button type="button" role="menuitem" className="menu-item" id="exportPngBtn">
          <span className="menu-item-label">PNG image</span>
          <span className="menu-item-hint">For slides and documents</span>
        </button>
        <button type="button" role="menuitem" className="menu-item" id="exportSvgBtn">
          <span className="menu-item-label">SVG</span>
          <span className="menu-item-hint">Sharp at any size</span>
        </button>
      </div>
    </div>
  );
}

function ShortcutsPopover() {
  return (
    <div id="shortcutsPopover" popover="auto" className="shortcuts-popover">
      <h2>Keyboard shortcuts</h2>
      <dl className="shortcut-list">
        {SHORTCUT_LIST.map(({ keys, action }) => (
          <div key={action}>
            <dt>{keys}</dt>
            <dd>{action}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function TreeLegend() {
  return (
    <div className="tree-legend" id="treeLegend" hidden>
      <span className="swatch">
        <span className="dot selected" /> Selected node
      </span>
      <span className="swatch">
        <span className="dot ccommand" /> C-commanded nodes
      </span>
      <span className="swatch">
        <span className="dot dominance" /> Dominated nodes
      </span>
    </div>
  );
}

const SHORTCUT_LIST: { keys: React.ReactNode; action: string }[] = [
  { keys: <kbd>[</kbd>, action: "Open a node" },
  {
    keys: (
      <>
        <kbd>Tab</kbd> <kbd>Enter</kbd>
      </>
    ),
    action: "Next slot; a finished leaf collapses onto one line",
  },
  { keys: "▾ ▸", action: "In the gutter: fold or unfold a branch" },
  { keys: <kbd>-&gt;2</kbd>, action: "After a word: movement arrow to the 2nd word (<-2 from it, <>2 both ways)" },
  { keys: <kbd>/null</kbd>, action: "Type ∅" },
  {
    keys: (
      <>
        <kbd>⌘</kbd> <kbd>S</kbd>
      </>
    ),
    action: "Save (Ctrl+S on Windows)",
  },
  { keys: "Click", action: "On a tree node: jump to it in the editor" },
  { keys: "Drag", action: "Pan the tree; pinch or Ctrl+scroll to zoom" },
];

"use client";

import { useEffect, useRef } from "react";
import { TreeEditor } from "@/lib/tree-editor/editor";
import DocumentBar, { DocumentActions, DocumentTitle } from "@/components/DocumentBar";
import SplitDivider from "@/components/SplitDivider";
import { CompressIcon, DownloadIcon, HighlighterIcon, IndentIcon, KeyboardIcon } from "@/components/icons";
import { useWorkspace } from "@/components/Workspace";
import { FLAGS } from "@/feature-flags";

const FORMAT_TITLE = "Reformat to the standard indentation (collapses leaves, expands everything else)";

// TreeEditor is a vanilla DOM controller, not a React component — it owns
// this subtree's DOM directly (overlay/gutter/tree innerHTML, cursor
// position) the same way a charting or editor library would. This wrapper
// just mounts it once; the `mounted` guard is needed because React's Strict
// Mode runs effects twice in development, which would otherwise attach every
// event listener twice.
export default function TreeEditorApp({ hidden, onReady }: { hidden?: boolean; onReady: (editor: TreeEditor) => void }) {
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

  if (FLAGS.fullPageEditor) {
    return (
      <div className="app editor-full" ref={rootRef} hidden={hidden} onKeyDown={onKeyDown}>
        <div className="workspace workspace-full" ref={workspaceRef}>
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
      </div>
    );
  }

  return (
    <div className="app" ref={rootRef} hidden={hidden} onKeyDown={onKeyDown}>
      <DocumentBar />

      <div className="workspace" ref={workspaceRef}>
        <section className="panel">
          <div className="panel-head">
            <span className="label">Bracket notation</span>
            <div className="tree-controls">
              <button className="reset-btn quiet" id="compressBtn" type="button" hidden={!FLAGS.compressButton} title="Put the whole tree on one line">
                Compress
              </button>
              <button className="reset-btn" id="formatBtn" type="button" title={FORMAT_TITLE}>
                Auto-indent
              </button>
            </div>
          </div>
          <div className="ref-row">
            <label htmlFor="refSentence" className="ref-label">
              Reference sentence
            </label>
            <SentenceInput />
          </div>
          <EditorBody />
        </section>

        <SplitDivider container={workspaceRef} />

        <section className="panel">
          <div className="tree-area" id="treeArea" />
          <div className="tree-hud">
            <div className="tree-hud-info">
              <span className="label">Tree</span>
            </div>
            <TreeControls />
          </div>
          <TreeLegend />
        </section>
      </div>

      <footer>
        <div className="shortcuts">
          <Shortcuts />
        </div>
      </footer>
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

function TreeControls() {
  return (
    <div className="tree-controls">
      <div className="zoom-toggle" id="zoomControls" role="group" aria-label="Zoom">
        <button type="button" className="zoom-btn" id="zoomOutBtn" aria-label="Zoom out">
          −
        </button>
        <button type="button" className="zoom-btn zoom-pct" id="zoomResetBtn" aria-label="Reset zoom to 100%">
          100%
        </button>
        <button type="button" className="zoom-btn" id="zoomInBtn" aria-label="Zoom in">
          +
        </button>
        <button type="button" className="zoom-btn" id="zoomFitBtn" aria-label="Fit tree to view">
          Fit
        </button>
      </div>
      <div className="style-toggle" id="exportControls" role="group" aria-label="Save tree as an image">
        <button type="button" className="style-btn" id="exportPngBtn" title="Save as PNG">
          <DownloadIcon /> PNG
        </button>
        <button type="button" className="style-btn" id="exportSvgBtn" title="Save as SVG">
          <DownloadIcon /> SVG
        </button>
      </div>
      <button type="button" className="highlight-toggle-btn" id="highlightToggleBtn" aria-pressed="true" title="Disable node highlighting">
        <HighlighterIcon />
      </button>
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

function Shortcuts() {
  return (
    <>
      <kbd>[</kbd> opens a node · <kbd>Tab</kbd>/<kbd>Enter</kbd> advance, collapsing a finished leaf onto one line · ▾/▸ in the gutter folds/unfolds
      a branch · <kbd>-&gt;2</kbd> after a word draws a movement arrow to the 2nd word (<kbd>&lt;-2</kbd> from it, <kbd>&lt;&gt;2</kbd> both ways) ·{" "}
      <kbd>/null</kbd> types ∅ · click a tree node to jump to it · drag the tree to pan, pinch or <kbd>Ctrl</kbd>+scroll to zoom
    </>
  );
}

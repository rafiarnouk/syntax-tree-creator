"use client";

import Link from "next/link";
import { useProjects, useSessionState, useWorkspace } from "@/components/Workspace";
import { FileIcon, FolderIcon, PencilIcon, PlusIcon, SaveIcon, SparkIcon } from "@/components/icons";
import { EXAMPLE_TREE } from "@/lib/tree-editor/editor";

const STATUS = {
  blank: null,
  new: { text: "Not saved", tone: "muted" },
  edited: { text: "Unsaved changes", tone: "warn" },
  saved: { text: "Saved", tone: "ok" },
} as const;

// The open tree's project / title breadcrumb and its save status.
export function DocumentTitle() {
  const { save, rename } = useWorkspace();
  const { tree, status, failed } = useSessionState();
  const chip = failed ? { text: "Couldn't save", tone: "danger" } : STATUS[status];
  const named = Boolean(tree);
  const project = useProjects().projects?.find((p) => p.id === tree?.projectId);

  return (
    <div className="doc-info">
      {project && (
        <>
          <Link href={`/trees?project=${encodeURIComponent(project.id)}`} className="doc-project" title={`Open ${project.name} in My trees`}>
            <FolderIcon size={16} className="doc-title-icon" />
            <span className="doc-title-text">{project.name}</span>
          </Link>
          <span className="doc-crumb-sep" aria-hidden="true">
            /
          </span>
        </>
      )}
      <button
        type="button"
        className={`doc-title${named ? "" : " untitled"}`}
        title={named ? "Rename this tree" : "Save and name this tree"}
        onClick={() => (tree ? rename(tree) : save())}
      >
        {!project && <FileIcon size={16} className="doc-title-icon" />}
        <span className="doc-title-text">{tree?.title || "Untitled tree"}</span>
        <PencilIcon size={13} className="doc-title-edit" />
      </button>
      <span role="status" className="doc-status">
        {chip && (
          <span className={`status-chip ${chip.tone}`}>
            <span className="status-dot" />
            {chip.text}
          </span>
        )}
      </span>
    </div>
  );
}

// New / Example / Save; `children` adds controls before them.
export function DocumentActions({ children }: { children?: React.ReactNode }) {
  const { save, start } = useWorkspace();
  const { status } = useSessionState();

  return (
    <div className="doc-actions">
      {children}
      <button className="btn ghost" type="button" title="Start a new, empty tree" onClick={() => start("", "")}>
        <PlusIcon size={15} />
        <span>New</span>
      </button>
      <button className="btn ghost" type="button" title="Load the example tree" onClick={() => start(EXAMPLE_TREE.source, EXAMPLE_TREE.sentence)}>
        <SparkIcon size={15} />
        <span>Example</span>
      </button>
      <button
        className="btn primary"
        id="saveBtn"
        type="button"
        disabled={status === "saved"}
        title="Save this tree (⌘S or Ctrl+S)"
        onClick={save}
      >
        <SaveIcon size={15} />
        <span>Save</span>
      </button>
    </div>
  );
}

export default function DocumentBar({ className = "", children }: { className?: string; children?: React.ReactNode }) {
  return (
    <header className={`doc-bar ${className}`}>
      <DocumentTitle />
      <DocumentActions>{children}</DocumentActions>
    </header>
  );
}

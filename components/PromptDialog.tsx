"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/tree-editor/tree-store";

export interface PromptRequest {
  title: string;
  message?: string;
  label?: string; // with `value`, shows a text field
  value?: string;
  project?: string; // shows a project picker starting on this project's id
  confirm: string;
  danger?: boolean;
}

// An existing project's id, or the name of a project to create.
export type ProjectChoice = { id: string } | { name: string };

export interface PromptResult {
  value: string; // "" when there is no text field
  project?: ProjectChoice;
}

const NEW_PROJECT = "\0new";

// Resolves with what was entered, or null if cancelled.
export default function PromptDialog({
  request,
  projects,
  onClose,
}: {
  request: PromptRequest;
  projects: Project[];
  onClose: (result: PromptResult | null) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [value, setValue] = useState(request.value ?? "");
  const [projectId, setProjectId] = useState(() =>
    projects.some((p) => p.id === request.project) ? request.project! : (projects[0]?.id ?? NEW_PROJECT),
  );
  const [projectName, setProjectName] = useState("");
  const hasField = request.value !== undefined;
  const hasPicker = request.project !== undefined;
  const creating = hasPicker && projectId === NEW_PROJECT;

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  const result = (): PromptResult => ({
    value,
    project: !hasPicker ? undefined : creating ? { name: projectName.trim() } : { id: projectId },
  });

  return (
    <dialog ref={ref} className="prompt" onClose={() => onClose(ref.current?.returnValue === "ok" ? result() : null)}>
      <form method="dialog">
        <h2>{request.title}</h2>
        {request.message && <p>{request.message}</p>}
        {hasField && (
          <label>
            <span>{request.label}</span>
            <input
              type="text"
              className="text-field"
              value={value}
              autoFocus
              autoComplete="off"
              onChange={(e) => setValue(e.target.value)}
              onFocus={(e) => e.target.select()}
            />
          </label>
        )}
        {hasPicker && (
          <label>
            <span>Project</span>
            <select className="text-field select-field" value={projectId} autoFocus={!hasField} onChange={(e) => setProjectId(e.target.value)}>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
              <option value={NEW_PROJECT}>New project…</option>
            </select>
          </label>
        )}
        {creating && (
          <label>
            <span>New project name</span>
            <input
              type="text"
              className="text-field"
              value={projectName}
              autoFocus
              autoComplete="off"
              placeholder="e.g. Syntax II homework"
              onChange={(e) => setProjectName(e.target.value)}
            />
          </label>
        )}
        <div className="prompt-actions">
          <button type="button" className="btn" onClick={() => ref.current?.close()}>
            Cancel
          </button>
          <button
            type="submit"
            value="ok"
            className={`btn primary${request.danger ? " danger" : ""}`}
            disabled={(hasField && !value.trim()) || (creating && !projectName.trim())}
          >
            {request.confirm}
          </button>
        </div>
      </form>
    </dialog>
  );
}

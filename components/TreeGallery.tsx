"use client";

import { memo, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useProjects, useSessionState, useWorkspace } from "@/components/Workspace";
import {
  ClockIcon,
  DownloadIcon,
  FolderIcon,
  FolderMoveIcon,
  LogoIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from "@/components/icons";
import { drawOutline } from "@/lib/tree-editor/tree-outline";
import { treeStore, type Project, type SavedTree } from "@/lib/tree-editor/tree-store";

type SortKey = "updatedAt" | "createdAt";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "updatedAt", label: "Last edited" },
  { key: "createdAt", label: "Created" },
];

function formatDate(ms: number): string {
  const date = new Date(ms);
  const now = new Date();
  const days = Math.round((new Date(now).setHours(0, 0, 0, 0) - new Date(ms).setHours(0, 0, 0, 0)) / 86_400_000);
  if (days === 0) return `today at ${date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
  if (days === 1) return "yesterday";
  const year = date.getFullYear() === now.getFullYear() ? undefined : "numeric";
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year });
}

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

function download(projects: Project[], trees: SavedTree[], name?: string): void {
  const data = JSON.stringify({ projects, trees }, null, 2);
  const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
  const slug = name
    ?.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const link = document.createElement("a");
  link.href = url;
  link.download = `syntax-trees-${slug ? `${slug}-` : ""}${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const TreePreview = memo(function TreePreview({ source }: { source: string }) {
  const outline = drawOutline(source);
  if (!outline) return <span className="tree-card-empty">{source.trim() ? "Unfinished tree" : "No tree yet"}</span>;
  return (
    <svg
      className="tree-card-svg"
      viewBox={`0 0 ${outline.w} ${outline.h}`}
      width={outline.w}
      height={outline.h}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: outline.markup }}
    />
  );
});

export default function TreeGallery() {
  const router = useRouter();
  const params = useSearchParams();
  const { session, ask, open, rename, move, start } = useWorkspace();
  const { projects, current, select, reload } = useProjects();
  const { tree: openTree } = useSessionState();
  const [trees, setTrees] = useState<SavedTree[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("updatedAt");

  useEffect(() => {
    treeStore.list().then(
      (list) => setTrees(list),
      () => setFailed(true),
    );
  }, []);

  const linked = projects?.find((p) => p.id === params.get("project"));
  const project = linked ?? current;

  const linkedId = linked?.id;
  useEffect(() => {
    if (linkedId) select(linkedId);
  }, [linkedId, select]);

  const show = (id: string) => {
    select(id);
    setQuery("");
    router.replace(`/trees?project=${encodeURIComponent(id)}`, { scroll: false });
  };

  const replaceTree = (updated: SavedTree | null) => {
    if (updated) setTrees((list) => list?.map((t) => (t.id === updated.id ? updated : t)) ?? null);
  };

  const startNew = async () => {
    if (await start("", "")) router.push("/");
  };

  const removeTree = async (tree: SavedTree) => {
    const confirmed = await ask({
      title: "Delete this tree?",
      message: `“${tree.title}” will be permanently deleted.`,
      confirm: "Delete",
      danger: true,
    });
    if (confirmed === null) return;
    await treeStore.delete(tree.id);
    setTrees((list) => list?.filter((t) => t.id !== tree.id) ?? null);
    await session.refresh();
  };

  const createProject = async () => {
    const name = (await ask({ title: "New project", label: "Name", value: "", confirm: "Create" }))?.value.trim();
    if (!name) return;
    const created = await treeStore.createProject(name);
    await reload();
    show(created.id);
  };

  const renameProject = async (p: Project) => {
    const name = (await ask({ title: "Rename project", label: "Name", value: p.name, confirm: "Rename" }))?.value.trim();
    if (!name || name === p.name) return;
    await treeStore.renameProject(p.id, name);
    await reload();
  };

  const deleteProject = async (p: Project, count: number) => {
    const confirmed = await ask({
      title: "Delete this project?",
      message: count
        ? `“${p.name}” and its ${plural(count, "tree")} will be permanently deleted.`
        : `“${p.name}” will be permanently deleted.`,
      confirm: "Delete",
      danger: true,
    });
    if (confirmed === null) return;
    await treeStore.deleteProject(p.id);
    setTrees((list) => list?.filter((t) => t.projectId !== p.id) ?? null);
    const rest = await reload();
    await session.refresh();
    if (rest[0]) show(rest[0].id);
  };

  const counts = new Map<string, number>();
  for (const t of trees ?? []) counts.set(t.projectId, (counts.get(t.projectId) ?? 0) + 1);
  const projectName = (id: string) => projects?.find((p) => p.id === id)?.name ?? "";

  const search = query.trim().toLowerCase();
  const inProject = (trees ?? []).filter((t) => t.projectId === project?.id);
  const shown = (search ? (trees ?? []).filter((t) => `${t.title} ${t.sentence}`.toLowerCase().includes(search)) : inProject).sort(
    (a, b) => b[sort] - a[sort],
  );
  const total = trees?.length ?? 0;
  const ready = trees !== null && projects !== null && project !== null;

  return (
    <div className="app gallery">
      <header className="page-head">
        <div>
          <h1 className="page-title">My trees</h1>
          <p className="page-sub">
            {ready && `${plural(total, "tree")} in ${plural(projects.length, "project")} · `}Saved in this browser only
          </p>
        </div>
        <div className="doc-actions">
          {ready && total > 0 && (
            <button
              className="icon-btn"
              type="button"
              aria-label="Download all trees"
              title="Download all projects (JSON backup)"
              onClick={() => download(projects, trees)}
            >
              <DownloadIcon size={17} />
            </button>
          )}
          <button className="btn primary" type="button" onClick={startNew}>
            <PlusIcon size={15} />
            <span>New tree</span>
          </button>
        </div>
      </header>

      {failed ? (
        <div className="gallery-empty">
          <h2>Your saved trees couldn&apos;t be read</h2>
          <p>The data in this browser&apos;s storage isn&apos;t in a format this app understands.</p>
        </div>
      ) : !ready ? (
        <div className="library" />
      ) : (
        <div className="library">
          <aside className="library-side" aria-label="Projects">
            <h2 className="library-side-head" id="projects-label">
              Projects
            </h2>
            <ul className="project-list" aria-labelledby="projects-label">
              {projects.map((p) => {
                const selected = !search && p.id === project.id;
                return (
                  <li key={p.id}>
                    <button type="button" className="project-link" aria-current={selected ? "true" : undefined} onClick={() => show(p.id)}>
                      <FolderIcon size={15} filled={selected} />
                      <span className="project-link-name">{p.name}</span>
                      <span className="project-link-count">{counts.get(p.id) ?? 0}</span>
                    </button>
                  </li>
                );
              })}
              <li>
                <button type="button" className="project-link project-add" onClick={createProject}>
                  <PlusIcon size={15} />
                  <span className="project-link-name">New project</span>
                </button>
              </li>
            </ul>
            <div className="project-picker">
              <select className="text-field select-field" aria-label="Project" value={project.id} onChange={(e) => show(e.target.value)}>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({counts.get(p.id) ?? 0})
                  </option>
                ))}
              </select>
              <button type="button" className="icon-btn" aria-label="New project" title="New project" onClick={createProject}>
                <PlusIcon size={16} />
              </button>
            </div>
          </aside>

          <section className="library-main">
            <div className="library-bar">
              <div className="library-heading">
                {search ? (
                  <h2 className="project-title">
                    <span className="project-title-text">Results in all projects</span>
                    <span className="project-count">{plural(shown.length, "tree")}</span>
                  </h2>
                ) : (
                  <>
                    <h2 className="project-title">
                      <span className="project-title-text">{project.name}</span>
                      <span className="project-count">{plural(inProject.length, "tree")}</span>
                    </h2>
                    <div className="project-actions">
                      <button type="button" className="icon-btn small" aria-label={`Rename project “${project.name}”`} title="Rename project" onClick={() => renameProject(project)}>
                        <PencilIcon size={14} />
                      </button>
                      {inProject.length > 0 && (
                        <button
                          type="button"
                          className="icon-btn small"
                          aria-label={`Download project “${project.name}”`}
                          title="Download this project (JSON backup)"
                          onClick={() => download([project], inProject, project.name)}
                        >
                          <DownloadIcon size={14} />
                        </button>
                      )}
                      <button
                        type="button"
                        className="icon-btn small danger"
                        aria-label={`Delete project “${project.name}”`}
                        title="Delete project"
                        onClick={() => deleteProject(project, inProject.length)}
                      >
                        <TrashIcon size={14} />
                      </button>
                    </div>
                  </>
                )}
              </div>
              {total > 0 && (
                <div className="library-tools">
                  <label className="search-field">
                    <SearchIcon size={15} />
                    <input
                      type="search"
                      placeholder="Search all projects"
                      aria-label="Search trees in all projects"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </label>
                  <div className="sort-control">
                    <span id="sort-label">Sort by</span>
                    <div className="segmented" role="group" aria-labelledby="sort-label">
                      {SORTS.map(({ key, label }) => (
                        <button key={key} type="button" aria-pressed={sort === key} onClick={() => setSort(key)}>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {shown.length === 0 ? (
              search ? (
                <div className="library-empty">
                  <span className="library-empty-mark">
                    <SearchIcon size={26} />
                  </span>
                  <h3>No matches</h3>
                  <p>No trees in any project match “{query.trim()}”.</p>
                </div>
              ) : (
                <div className="library-empty">
                  <span className="library-empty-mark">
                    <LogoIcon size={30} />
                  </span>
                  <h3>{project.name} is empty</h3>
                  <p>
                    Start a tree and press <b>Save</b>. It&apos;ll be filed here.
                  </p>
                  <button className="btn primary" type="button" onClick={startNew}>
                    <PlusIcon size={15} />
                    <span>Start a tree</span>
                  </button>
                </div>
              )
            ) : (
              <ul className="gallery-grid">
                {shown.map((tree) => (
                  <li className="tree-card" key={tree.id}>
                    <button
                      type="button"
                      className="tree-card-open"
                      onClick={async () => {
                        if (await open(tree)) router.push("/");
                      }}
                    >
                      <span className="tree-card-preview">
                        <TreePreview source={tree.source} />
                      </span>
                      <span className="tree-card-body">
                        <span className="tree-card-title">{tree.title}</span>
                        <span className="tree-card-meta">
                          {search && (
                            <span className="tree-card-project">
                              <FolderIcon size={12} />
                              {projectName(tree.projectId)}
                            </span>
                          )}
                          <span>
                            <ClockIcon size={12} />
                            {sort === "updatedAt" ? `Edited ${formatDate(tree.updatedAt)}` : `Created ${formatDate(tree.createdAt)}`}
                          </span>
                        </span>
                      </span>
                    </button>
                    {tree.id === openTree?.id && <span className="tree-card-badge">In editor</span>}
                    <div className="tree-card-actions">
                      <button
                        type="button"
                        className="icon-btn small"
                        aria-label={`Move “${tree.title}” to another project`}
                        title="Move to…"
                        onClick={async () => replaceTree(await move(tree))}
                      >
                        <FolderMoveIcon size={14} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn small"
                        aria-label={`Rename “${tree.title}”`}
                        title="Rename"
                        onClick={async () => replaceTree(await rename(tree))}
                      >
                        <PencilIcon size={14} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn small danger"
                        aria-label={`Delete “${tree.title}”`}
                        title="Delete"
                        onClick={() => removeTree(tree)}
                      >
                        <TrashIcon size={14} />
                      </button>
                    </div>
                  </li>
                ))}
                {!search && (
                  <li className="tree-card-new">
                    <button type="button" onClick={startNew}>
                      <span className="tree-card-new-mark">
                        <PlusIcon size={20} />
                      </span>
                      <span>New tree</span>
                    </button>
                  </li>
                )}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

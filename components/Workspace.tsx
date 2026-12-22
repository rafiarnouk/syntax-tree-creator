"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import MergeBuilderApp from "@/components/MergeBuilderApp";
import NavBar, { NavBrand, NavTabs, type BuilderMode } from "@/components/NavBar";
import PromptDialog, { type ProjectChoice, type PromptRequest, type PromptResult } from "@/components/PromptDialog";
import TreeEditorApp from "@/components/TreeEditorApp";
import { FLAGS } from "@/feature-flags";
import type { TreeEditor } from "@/lib/tree-editor/editor";
import { TreeSession } from "@/lib/tree-editor/tree-session";
import { sortProjects, treeStore, type Project, type SavedTree } from "@/lib/tree-editor/tree-store";

const CURRENT_PROJECT_KEY = "syntax-tree-creator-project";

interface WorkspaceActions {
  session: TreeSession;
  ask: (request: PromptRequest) => Promise<PromptResult | null>;
  save: () => Promise<void>;
  // Each resolves with the changed tree, or null if cancelled.
  rename: (tree: SavedTree) => Promise<SavedTree | null>;
  move: (tree: SavedTree) => Promise<SavedTree | null>;
  // Each resolves false if the user chose to keep their unsaved work.
  open: (tree: SavedTree) => Promise<boolean>;
  start: (source: string, sentence: string) => Promise<boolean>;
}

interface ProjectsState {
  projects: Project[] | null; // alphabetical; null until loaded
  // The project the gallery shows by default and new trees are saved into.
  current: Project | null;
  select: (id: string) => void;
  reload: () => Promise<Project[]>;
}

const WorkspaceContext = createContext<WorkspaceActions | null>(null);
const ProjectsContext = createContext<ProjectsState | null>(null);
const AppNavContext = createContext<React.ReactNode>(null);

export function useWorkspace(): WorkspaceActions {
  const actions = useContext(WorkspaceContext);
  if (!actions) throw new Error("useWorkspace needs a <Workspace> above it");
  return actions;
}

export function useProjects(): ProjectsState {
  const state = useContext(ProjectsContext);
  if (!state) throw new Error("useProjects needs a <Workspace> above it");
  return state;
}

// The brand and tabs, for pages that draw their own app bar.
export function useAppNav(): React.ReactNode {
  return useContext(AppNavContext);
}

export function useSessionState() {
  const { session } = useWorkspace();
  return useSyncExternalStore(session.subscribe, session.getState, session.getState);
}

// Lives in the root layout so both builders stay mounted, and keep their work,
// while another route such as the gallery is showing.
export default function Workspace({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const inBuilder = pathname === "/";
  const [mode, setMode] = useState<BuilderMode>("topdown");
  const [session] = useState(() => new TreeSession(treeStore));
  const [prompt, setPrompt] = useState<{ request: PromptRequest; resolve: (result: PromptResult | null) => void } | null>(null);
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const currentIdRef = useRef<string | null>(null);

  const select = useCallback((id: string) => {
    currentIdRef.current = id;
    setCurrentId(id);
    try {
      localStorage.setItem(CURRENT_PROJECT_KEY, id);
    } catch {
      /* private browsing / storage disabled */
    }
  }, []);

  const reload = useCallback(
    () =>
      treeStore
        .listProjects()
        .catch(() => [])
        .then((loaded) => {
          const list = sortProjects(loaded);
          setProjects(list);
          const kept = list.find((p) => p.id === currentIdRef.current) ?? list[0];
          if (kept) select(kept.id);
          return list;
        }),
    [select],
  );

  useEffect(() => {
    try {
      currentIdRef.current = localStorage.getItem(CURRENT_PROJECT_KEY);
    } catch {
      /* private browsing / storage disabled */
    }
    void reload();
  }, [reload]);

  const ask = useCallback(
    (request: PromptRequest) => new Promise<PromptResult | null>((resolve) => setPrompt({ request, resolve })),
    [],
  );

  const actions = useMemo<WorkspaceActions>(() => {
    const discardOk = async () =>
      !session.hasUnsavedWork ||
      (await ask({
        title: "Discard unsaved changes?",
        message: "The tree in the editor has changes that haven't been saved.",
        confirm: "Discard",
        danger: true,
      })) !== null;

    const projectIdFor = async (choice: ProjectChoice): Promise<string> => {
      if ("id" in choice) return choice.id;
      const project = await treeStore.createProject(choice.name);
      await reload();
      return project.id;
    };

    return {
      session,
      ask,
      async save() {
        if (session.getState().tree) return session.save();
        const result = await ask({
          title: "Save tree",
          value: session.suggestedTitle(),
          label: "Title",
          project: currentIdRef.current ?? "",
          confirm: "Save",
        });
        if (!result?.project) return;
        const projectId = await projectIdFor(result.project).catch(() => "");
        if (projectId) select(projectId);
        await session.save(result.value.trim(), projectId);
      },
      async rename(tree) {
        const title = (await ask({ title: "Rename tree", label: "Title", value: tree.title, confirm: "Rename" }))?.value.trim();
        if (!title || title === tree.title) return null;
        const updated = await treeStore.update(tree.id, { title });
        await session.refresh();
        return updated;
      },
      async move(tree) {
        const result = await ask({
          title: "Move tree",
          message: `Choose a project for “${tree.title}”.`,
          project: tree.projectId,
          confirm: "Move",
        });
        if (!result?.project) return null;
        const projectId = await projectIdFor(result.project);
        if (projectId === tree.projectId) return null;
        const updated = await treeStore.update(tree.id, { projectId });
        await session.refresh();
        return updated;
      },
      async open(tree) {
        const reopening = tree.id === session.getState().tree?.id;
        if (!reopening && !(await discardOk())) return false;
        session.open(tree);
        select(tree.projectId);
        setMode("topdown");
        return true;
      },
      async start(source, sentence) {
        if (!(await discardOk())) return false;
        session.start(source, sentence);
        setMode("topdown");
        return true;
      },
    };
  }, [session, ask, reload, select]);

  const projectsState = useMemo<ProjectsState>(
    () => ({
      projects,
      current: projects?.find((p) => p.id === currentId) ?? projects?.[0] ?? null,
      select,
      reload,
    }),
    [projects, currentId, select, reload],
  );

  const attach = useCallback((editor: TreeEditor) => void session.attach(editor), [session]);

  const nav = (
    <>
      <NavBrand />
      <NavTabs mode={mode} onModeChange={setMode} />
    </>
  );
  const ownAppBar = FLAGS.standardEditor && ((inBuilder && mode === "topdown") || pathname === "/trees");

  return (
    <WorkspaceContext.Provider value={actions}>
      <ProjectsContext.Provider value={projectsState}>
        {!ownAppBar && <NavBar mode={mode} onModeChange={setMode} />}
        <TreeEditorApp hidden={!inBuilder || mode !== "topdown"} onReady={attach} nav={nav} />
        {FLAGS.bottomUpBuilder && <MergeBuilderApp hidden={!inBuilder || mode !== "bottomup"} />}
        <AppNavContext.Provider value={nav}>{children}</AppNavContext.Provider>
        {prompt && (
          <PromptDialog
            request={prompt.request}
            projects={projects ?? []}
            onClose={(result) => {
              prompt.resolve(result);
              setPrompt(null);
            }}
          />
        )}
      </ProjectsContext.Provider>
    </WorkspaceContext.Provider>
  );
}

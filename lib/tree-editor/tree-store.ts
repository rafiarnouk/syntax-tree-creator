// Where saved trees and their projects live. Everything else talks to the
// TreeStore interface, so moving them to a database means replacing only
// `treeStore` below.

export interface Project {
  id: string;
  name: string;
  createdAt: number;
}

export interface SavedTree {
  id: string;
  projectId: string;
  title: string;
  sentence: string;
  source: string; // full bracket text, never folded
  createdAt: number;
  updatedAt: number;
}

export type TreeFields = Pick<SavedTree, "projectId" | "title" | "sentence" | "source">;

export const DEFAULT_PROJECT_NAME = "Scratch";

export interface TreeStore {
  list(): Promise<SavedTree[]>;
  get(id: string): Promise<SavedTree | null>;
  create(fields: TreeFields): Promise<SavedTree>;
  // Null if it no longer exists. Moving a tree alone doesn't count as an edit.
  update(id: string, fields: Partial<TreeFields>): Promise<SavedTree | null>;
  delete(id: string): Promise<void>;

  // Never empty: there is always at least one project to save into.
  listProjects(): Promise<Project[]>;
  createProject(name: string): Promise<Project>;
  renameProject(id: string, name: string): Promise<Project | null>;
  // Deletes the project's trees too.
  deleteProject(id: string): Promise<void>;
}

export function sortProjects(projects: Project[]): Project[] {
  return [...projects].sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }) || a.createdAt - b.createdAt);
}

const TREES_KEY = "syntax-tree-creator-trees";
const PROJECTS_KEY = "syntax-tree-creator-projects";

function newId(now: number): string {
  return `${now.toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function newProject(name: string): Project {
  const now = Date.now();
  return { id: newId(now), name, createdAt: now };
}

class LocalTreeStore implements TreeStore {
  // Throws on unreadable data, so a later write can't replace it with a fresh list.
  private readList<T>(key: string): T[] {
    const list: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (!Array.isArray(list)) throw new Error("Saved trees are unreadable");
    return list;
  }

  // Also files any tree whose project is missing into the oldest project.
  private read(): { projects: Project[]; trees: SavedTree[] } {
    const projects = this.readList<Project>(PROJECTS_KEY);
    const trees = this.readList<SavedTree>(TREES_KEY);
    let changed = false;
    if (projects.length === 0) {
      projects.push(newProject(DEFAULT_PROJECT_NAME));
      changed = true;
    }
    const ids = new Set(projects.map((p) => p.id));
    const fallback = projects.reduce((a, b) => (b.createdAt < a.createdAt ? b : a)).id;
    for (const tree of trees) {
      if (!ids.has(tree.projectId)) {
        tree.projectId = fallback;
        changed = true;
      }
    }
    if (changed) this.write(projects, trees);
    return { projects, trees };
  }

  private write(projects: Project[] | null, trees: SavedTree[] | null): void {
    if (projects) localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
    if (trees) localStorage.setItem(TREES_KEY, JSON.stringify(trees));
  }

  async list(): Promise<SavedTree[]> {
    return this.read().trees;
  }

  async get(id: string): Promise<SavedTree | null> {
    return this.read().trees.find((t) => t.id === id) ?? null;
  }

  async create(fields: TreeFields): Promise<SavedTree> {
    const { projects, trees } = this.read();
    if (!projects.some((p) => p.id === fields.projectId)) throw new Error("No such project");
    const now = Date.now();
    const tree = { ...fields, id: newId(now), createdAt: now, updatedAt: now };
    this.write(null, [...trees, tree]);
    return tree;
  }

  async update(id: string, fields: Partial<TreeFields>): Promise<SavedTree | null> {
    const { projects, trees } = this.read();
    const i = trees.findIndex((t) => t.id === id);
    if (i < 0) return null;
    if (fields.projectId !== undefined && !projects.some((p) => p.id === fields.projectId)) throw new Error("No such project");
    const edited = Object.keys(fields).some((key) => key !== "projectId");
    trees[i] = { ...trees[i], ...fields, updatedAt: edited ? Date.now() : trees[i].updatedAt };
    this.write(null, trees);
    return trees[i];
  }

  async delete(id: string): Promise<void> {
    this.write(null, this.read().trees.filter((t) => t.id !== id));
  }

  async listProjects(): Promise<Project[]> {
    return this.read().projects;
  }

  async createProject(name: string): Promise<Project> {
    const project = newProject(name);
    this.write([...this.read().projects, project], null);
    return project;
  }

  async renameProject(id: string, name: string): Promise<Project | null> {
    const { projects } = this.read();
    const project = projects.find((p) => p.id === id);
    if (!project) return null;
    project.name = name;
    this.write(projects, null);
    return project;
  }

  async deleteProject(id: string): Promise<void> {
    const { projects, trees } = this.read();
    const rest = projects.filter((p) => p.id !== id);
    this.write(
      rest.length ? rest : [newProject(DEFAULT_PROJECT_NAME)],
      trees.filter((t) => t.projectId !== id),
    );
  }
}

export const treeStore: TreeStore = new LocalTreeStore();

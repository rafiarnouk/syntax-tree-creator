"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BracketsIcon, GridIcon, MergeIcon } from "@/components/icons";
import ThemeToggle from "@/components/ThemeToggle";
import { FLAGS } from "@/feature-flags";

export type BuilderMode = "topdown" | "bottomup";

const MODES = [
  { mode: "topdown", label: "Tree editor", hint: "Type bracket notation, guided slot by slot", Icon: BracketsIcon },
  { mode: "bottomup", label: "Bottom-up", hint: "Merge leaf nodes into bigger ones", Icon: MergeIcon },
] as const;

const SHOWN_MODES = MODES.filter(({ mode }) => mode !== "bottomup" || FLAGS.bottomUpBuilder);

export function NavBrand() {
  return (
    <Link href="/" className="brand">
      <span className="brand-name">Syntax Tree Creator</span>
    </Link>
  );
}

export function NavTabs({ mode, onModeChange }: { mode: BuilderMode; onModeChange: (mode: BuilderMode) => void }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="nav-tabs">
      {SHOWN_MODES.map(({ mode: key, label, hint, Icon }) => (
        <button
          key={key}
          type="button"
          className="nav-tab"
          title={hint}
          aria-current={pathname === "/" && mode === key ? "page" : undefined}
          onClick={() => {
            onModeChange(key);
            if (pathname !== "/") router.push("/");
          }}
        >
          <Icon size={15} />
          <span className="nav-tab-label">{label}</span>
        </button>
      ))}
      <Link href="/trees" className="nav-tab" title="Your saved trees" aria-current={pathname === "/trees" ? "page" : undefined}>
        <GridIcon size={15} />
        <span className="nav-tab-label">My trees</span>
      </Link>
    </div>
  );
}

export default function NavBar({ mode, onModeChange }: { mode: BuilderMode; onModeChange: (mode: BuilderMode) => void }) {
  return (
    <nav className="navbar" aria-label="Main">
      <div className="navbar-inner">
        <NavBrand />
        <NavTabs mode={mode} onModeChange={onModeChange} />
        <div className="navbar-end">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

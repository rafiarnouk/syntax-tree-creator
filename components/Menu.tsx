"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

const ITEM = '[role^="menuitem"]:not(:disabled)';

export function MenuPopup({
  label,
  anchor,
  at,
  onClose,
  className,
  children,
}: {
  label: string;
  // The trigger: clicks on it are left to its own toggle, and Escape returns focus to it.
  anchor?: React.RefObject<HTMLElement | null>;
  // Viewport point for a context menu; without it the menu drops below its positioned parent.
  at?: { x: number; y: number };
  onClose: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  const trigger = useRef(anchor);
  useLayoutEffect(() => {
    close.current = onClose;
    trigger.current = anchor;
  });

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (ref.current?.contains(target) || trigger.current?.current?.contains(target)) return;
      close.current();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      trigger.current?.current?.focus();
      close.current();
    };
    const onScroll = () => close.current();
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    if (at) window.addEventListener("scroll", onScroll, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [at]);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (at) {
      const r = el.getBoundingClientRect();
      el.style.left = `${Math.max(8, Math.min(at.x, innerWidth - r.width - 8))}px`;
      el.style.top = `${Math.max(8, Math.min(at.y, innerHeight - r.height - 8))}px`;
    }
    el.querySelector<HTMLElement>(ITEM)?.focus({ preventScroll: true });
  }, [at]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const items = [...(ref.current?.querySelectorAll<HTMLElement>(ITEM) ?? [])];
    const i = items.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => {
      e.preventDefault();
      items[(n + items.length) % items.length]?.focus();
    };
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(items.length - 1);
    else if (e.key === "Tab") onClose();
  };

  return (
    <div
      ref={ref}
      role="menu"
      aria-label={label}
      className={`menu${at ? " menu-at" : ""}${className ? ` ${className}` : ""}`}
      onKeyDown={onKeyDown}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest(ITEM)) onClose();
      }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {children}
    </div>
  );
}

export function MenuItem({
  icon,
  danger,
  checked,
  onSelect,
  children,
}: {
  icon?: React.ReactNode;
  danger?: boolean;
  checked?: boolean;
  onSelect: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role={checked === undefined ? "menuitem" : "menuitemradio"}
      aria-checked={checked}
      tabIndex={-1}
      className={`menu-item compact${danger ? " danger" : ""}`}
      onClick={onSelect}
    >
      <span className="menu-item-icon">{icon}</span>
      <span className="menu-item-label">{children}</span>
    </button>
  );
}

export function MenuSeparator() {
  return <div role="separator" className="menu-sep" />;
}

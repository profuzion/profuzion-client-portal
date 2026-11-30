"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Palette, Settings, UserRound } from "lucide-react";

export function SidebarSettings({
  admin,
  inline = false,
}: {
  admin: boolean;
  inline?: boolean;
}) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const items = [
    ...(admin
      ? [{ href: "/admin/brand", label: "Profuzion brand", Icon: Palette }]
      : []),
    { href: "/account", label: "Your account", Icon: UserRound },
  ];
  const current = items.some(
    (item) => path === item.href || path.startsWith(`${item.href}/`),
  );

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      className={`sidebar-settings${inline ? " is-inline" : ""}`}
      ref={root}
    >
      <button
        ref={button}
        type="button"
        className="sidebar-settings-cog"
        aria-label="Settings"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        data-current={current ? "" : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <Settings size={16} />
      </button>
      <div
        className="sidebar-settings-menu"
        id={menuId}
        role="menu"
        hidden={!open}
      >
        {items.map(({ href, label, Icon }) => {
          const active = path === href || path.startsWith(`${href}/`);
          return (
            <Link
              href={href}
              key={href}
              role="menuitem"
              aria-current={active ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <Icon size={16} />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

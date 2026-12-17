"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type WorkspaceNavItem = { label: string; href: string };

export function WorkspaceNavigation({ items }: { items: WorkspaceNavItem[] }) {
  const pathname = usePathname();
  return (
    <nav className="workspace-nav" aria-label="Workspace navigation">
      {items.map((item) => {
        const target = item.href === "/portfolio" ? "/portfolio/overview" : item.href;
        const active = pathname === target || pathname.startsWith(target + "/");
        return (
          <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={active ? "is-active" : undefined}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
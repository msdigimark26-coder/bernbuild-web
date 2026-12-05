"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/navigation";

export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {items.map((item) => {
        const active = pathname === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn("flex min-h-11 items-center rounded-button px-3.5 text-sm font-medium transition-colors hover:text-brand", active ? "bg-primary-light text-brand" : "text-graphite")}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

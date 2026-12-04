"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {primaryNav.map((item) => {
        const active = pathname === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn("flex min-h-11 items-center rounded-button px-3.5 text-sm font-medium transition-colors hover:text-primary", active ? "bg-primary-light text-primary" : "text-graphite")}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

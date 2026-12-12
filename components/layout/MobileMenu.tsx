"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ChevronRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { DownloadButton } from "@/components/shared/DownloadButton";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/navigation";

export interface MobileMenuText {
  menu: string;
  open: string;
  close: string;
  navLabel: string;
  download: string;
  theme: { toDark: string; toLight: string; dark: string; light: string };
}

const iconButton =
  "grid size-11 place-items-center rounded-full border border-border bg-background text-foreground transition-[transform,background-color] duration-200 hover:bg-surface active:scale-95";

export function MobileMenu({ items, lang, t }: { items: NavItem[]; lang: Locale; t: MobileMenuText }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className={cn(iconButton, "lg:hidden")} aria-label={t.open}>
        <Menu aria-hidden className="size-5" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay fixed inset-0 z-50 bg-primary-dark/55 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          lang={lang}
          className="drawer fixed inset-y-0 right-0 z-50 flex w-[min(21rem,90vw)] flex-col overflow-y-auto rounded-l-hero bg-background p-5 text-foreground shadow-raised"
        >
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-lg font-extrabold tracking-tight">{t.menu}</Dialog.Title>
            <Dialog.Close className={iconButton} aria-label={t.close}>
              <X aria-hidden className="size-5" />
            </Dialog.Close>
          </div>
          <nav aria-label={t.navLabel} className="mt-6 flex flex-col gap-1">
            {items.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex min-h-13 items-center justify-between rounded-button px-4 text-base font-medium transition-colors",
                    active ? "bg-primary-light text-brand" : "hover:bg-surface active:bg-primary-light",
                  )}
                >
                  {item.label}
                  <ChevronRight aria-hidden className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </nav>
          <div className="mt-auto grid gap-3 pt-6">
            <ThemeToggle labels={t.theme} showLabel />
            <DownloadButton label={t.download} lang={lang} location="mobile_menu" size="lg" className="w-full" onNavigate={close} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

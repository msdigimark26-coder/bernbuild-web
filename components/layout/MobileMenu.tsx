"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { DownloadButton } from "@/components/shared/DownloadButton";
import { mobileNav } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="grid size-11 place-items-center rounded-button border border-border lg:hidden" aria-label="Open menu">
        <Menu aria-hidden className="size-5" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-primary-dark/50" />
        <Dialog.Content aria-describedby={undefined} className="fixed inset-y-0 right-0 z-50 flex w-[min(20rem,88vw)] flex-col overflow-y-auto bg-background p-5 shadow-raised">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-bold">Menu</Dialog.Title>
            <Dialog.Close className="grid size-11 place-items-center rounded-button border border-border" aria-label="Close menu">
              <X aria-hidden className="size-5" />
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile" className="mt-4 flex flex-col">
            {mobileNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn("flex min-h-12 items-center rounded-button px-3 text-base font-medium", pathname === item.href ? "bg-primary-light text-primary" : "hover:bg-surface")}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <DownloadButton location="mobile_menu" size="lg" className="mt-5" onNavigate={close} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

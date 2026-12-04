import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" className="flex min-h-11 items-center gap-2.5">
      <Image src="/logo/app-icon.png" alt="" width={36} height={36} />
      <span className={cn("text-lg font-bold", onDark ? "text-white" : "text-primary")}>{siteConfig.name}</span>
    </Link>
  );
}

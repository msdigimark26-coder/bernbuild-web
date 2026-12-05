import type { ReactNode } from "react";
import { RootShell, rootMetadata, rootViewport } from "@/components/layout/RootShell";

export const metadata = rootMetadata("en");
export const viewport = rootViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}

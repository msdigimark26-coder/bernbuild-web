"use client";

import { ErrorView } from "@/components/pages/ErrorView";

export default function ErrorBoundary({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorView lang="en" reset={reset} />;
}

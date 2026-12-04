"use client";

import { Container } from "@/components/shared/Section";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-h1 font-bold">Something went wrong</h1>
      <p className="mt-4 text-muted">Please try again.</p>
      <Button className="mt-8" onClick={reset}>Try again</Button>
    </Container>
  );
}

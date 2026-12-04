import Link from "next/link";
import { Container } from "@/components/shared/Section";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-h1 font-bold">Page not found</h1>
      <p className="mt-4 text-muted">That address does not match any page on this site.</p>
      <Button asChild className="mt-8">
        <Link href="/">Back to home</Link>
      </Button>
    </Container>
  );
}

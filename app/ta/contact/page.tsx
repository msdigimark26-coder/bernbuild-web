import { ContactPage, contactMetadata } from "@/components/pages/ContactPage";

export const metadata = contactMetadata("ta");

export default function Page({ searchParams }: { searchParams: Promise<{ subject?: string | string[] }> }) {
  return <ContactPage lang="ta" searchParams={searchParams} />;
}

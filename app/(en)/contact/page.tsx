import { ContactPage, contactMetadata } from "@/components/pages/ContactPage";

export const metadata = contactMetadata("en");

export default function Page({ searchParams }: { searchParams: Promise<{ subject?: string | string[] }> }) {
  return <ContactPage lang="en" searchParams={searchParams} />;
}

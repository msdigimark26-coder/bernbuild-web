import { LegalDocPage, legalMetadata } from "@/components/pages/LegalPages";

export const metadata = legalMetadata("ta", "privacy");

export default function Page() {
  return <LegalDocPage lang="ta" doc="privacy" />;
}

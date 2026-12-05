import { LegalDocPage, legalMetadata } from "@/components/pages/LegalPages";

export const metadata = legalMetadata("ta", "terms");

export default function Page() {
  return <LegalDocPage lang="ta" doc="terms" />;
}

import { LegalDocPage, legalMetadata } from "@/components/pages/LegalPages";

export const metadata = legalMetadata("ta", "contentRights");

export default function Page() {
  return <LegalDocPage lang="ta" doc="contentRights" />;
}

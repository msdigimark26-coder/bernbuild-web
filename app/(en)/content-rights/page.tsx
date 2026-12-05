import { LegalDocPage, legalMetadata } from "@/components/pages/LegalPages";

export const metadata = legalMetadata("en", "contentRights");

export default function Page() {
  return <LegalDocPage lang="en" doc="contentRights" />;
}

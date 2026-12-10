import { DeleteAccountPage } from "@/components/pages/DeleteAccountPage";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  lang: "en",
  title: "Delete account",
  description: "Securely request deletion of your BernBuild account.",
  path: "/delete-account",
});

export default function Page() {
  return <DeleteAccountPage lang="en" t={getDictionary("en")} />;
}

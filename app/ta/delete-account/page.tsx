import { DeleteAccountPage } from "@/components/pages/DeleteAccountPage";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  lang: "ta",
  title: "கணக்கை நீக்கு",
  description: "உங்கள் BernBuild கணக்கை பாதுகாப்பாக நீக்க கோருங்கள்.",
  path: "/ta/delete-account",
});

export default function Page() {
  return <DeleteAccountPage lang="ta" t={getDictionary("ta")} />;
}

import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, List } from "@/components/shared/LegalPage";
import { disclaimers, legal } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions | BernBuild",
  description: "Terms for using the BernBuild website and Android app, including subscriptions, estimates and governing law.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="These terms apply when you use the BernBuild website or Android app. By using them you agree to these terms. If you do not agree, please do not use the service."
      sections={[
        {
          heading: "Who may use the service",
          body: <p>You must be able to form a binding contract under the Indian Contract Act, 1872. A person under 18 may use the service only under the supervision and consent of a parent or lawful guardian.</p>,
        },
        {
          heading: "Licence",
          body: <p>We give you a personal, limited, non-exclusive and non-transferable licence to use the app and website for lawful purposes. You do not acquire ownership of the software or our content.</p>,
        },
        {
          heading: "Estimates and calculations",
          body: <p>{disclaimers.estimates} You are responsible for checking results before ordering materials, quoting or building.</p>,
        },
        {
          heading: "Measurements and floor plans",
          body: (
            <>
              <p>{disclaimers.sensors}</p>
              <p>{disclaimers.walkPlan}</p>
            </>
          ),
        },
        {
          heading: "Subscriptions and payment",
          body: <p>BernBuild Pro is offered on Android at ₹49 per month or ₹499 per year. It renews automatically until cancelled through Google Play. The price shown at checkout applies, including any taxes shown there. Refunds follow Google Play’s refund policy and any rights you have under law.</p>,
        },
        {
          heading: "Acceptable use",
          body: (
            <List
              items={[
                "Do not break any law, including the Information Technology Act, 2000.",
                "Do not try to gain unauthorised access, introduce malicious code or disrupt the service.",
                "Do not copy, resell or reverse engineer the software except where the law allows it.",
                "Do not record or store people, places or documents without the permission you need.",
              ]}
            />
          ),
        },
        {
          heading: "Your content",
          body: (
            <p>
              Your projects, estimates, plans and media remain yours. See the <Link href="/content-rights" className="text-primary underline">Content Rights Policy</Link>.
            </p>
          ),
        },
        {
          heading: "Availability and changes",
          body: <p>We may change, suspend or discontinue features. Offline features depend on your device; keep your own copies of important records.</p>,
        },
        {
          heading: "Liability",
          body: <p>To the extent the law permits, the service is provided as is, and we are not liable for indirect or consequential loss, or for loss caused by relying on an estimate or measurement without checking it. Nothing here limits any right or liability that cannot be limited, including your rights under the Consumer Protection Act, 2019.</p>,
        },
        {
          heading: "Ending use",
          body: <p>You may stop using the service at any time. We may suspend access if you seriously or repeatedly break these terms. Uninstalling the app does not cancel a subscription.</p>,
        },
        {
          heading: "Governing law",
          body: (
            <p>
              These terms are governed by the laws of India. {legal.courtCity ? `Courts at ${legal.courtCity} have jurisdiction` : "Courts in India have jurisdiction"}, without affecting your right to approach a consumer commission.
            </p>
          ),
        },
      ]}
    />
  );
}

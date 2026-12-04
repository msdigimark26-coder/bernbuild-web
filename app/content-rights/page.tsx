import type { Metadata } from "next";
import { LegalPage, List } from "@/components/shared/LegalPage";
import { siteConfig } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Content Rights Policy | BernBuild",
  description: "Ownership of BernBuild content and your content, permitted use and copyright complaints under Indian law.",
  path: "/content-rights",
});

export default function ContentRightsPage() {
  return (
    <LegalPage
      title="Content Rights Policy"
      intro="This policy explains who owns what on the BernBuild website and app, and how to report a rights problem. It relies mainly on the Copyright Act, 1957, the Trade Marks Act, 1999 and the Information Technology Act, 2000."
      sections={[
        {
          heading: "Our content",
          body: <p>The software, design, text, graphics, illustrations, screenshots, and the BernBuild name and logo belong to BernBuild or its licensors and are protected by Indian law. All rights not expressly granted are reserved.</p>,
        },
        {
          heading: "What you may do",
          body: <List items={["View the website and share links to it.", "Use estimates, plans and exports you create for your own personal or business work.", "Use our content where the law permits it without permission, such as fair dealing under section 52 of the Copyright Act, 1957."]} />,
        },
        {
          heading: "What needs written permission",
          body: <List items={["Copying or republishing website or app content.", "Using the BernBuild name or logo in a way that suggests endorsement or partnership.", "Selling, redistributing or building a competing product from our content."]} />,
        },
        {
          heading: "Your content",
          body: <p>You keep all rights in your projects, estimates, floor plans, photos, videos and panoramas. You allow us to store and process them only as needed to provide the features you use. You confirm that you have the right to capture and use what you add, including permission from property owners and people shown.</p>,
        },
        {
          heading: "Third-party content",
          body: <p>Product names, services and standards mentioned belong to their owners. References to Indian Standards do not mean that any body has certified or endorsed BernBuild.</p>,
        },
        {
          heading: "Reporting an infringement",
          body: (
            <>
              <p>If you believe something on our website or app infringes your rights, email {siteConfig.supportEmail} with the subject “Rights complaint” and include:</p>
              <List
                items={[
                  "your name and contact details, and your authority to act",
                  "a description of the work or mark, and proof of your rights",
                  "the exact page or screen where the material appears",
                  "a statement that the use is not authorised by you, your agent or the law",
                  "a statement that the information you give is true",
                ]}
              />
              <p>We will review the complaint, may remove or restrict the material while we do, and will tell you the outcome. The person who provided the material may respond. This process does not limit any remedy available to either side in law.</p>
            </>
          ),
        },
      ]}
    />
  );
}

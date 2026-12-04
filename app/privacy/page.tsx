import type { Metadata } from "next";
import { LegalPage, List } from "@/components/shared/LegalPage";
import { siteConfig } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | BernBuild",
  description: "What personal data the BernBuild website and app handle, why, and your rights under Indian law.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains how the BernBuild website and Android app handle personal data. It is written with the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023 (DPDP Act) with the DPDP Rules, 2025 in mind. The main DPDP obligations take effect in phases, with most applying from 13 May 2027."
      sections={[
        {
          heading: "Data we handle",
          body: (
            <List
              items={[
                "Contact form and email: your name, email address, subject and message. Form messages are delivered by Formspree (formspree.io), a third-party form service.",
                "App sign-in, if you choose it: your Google account name, email address and profile picture.",
                "App content: calculations, projects, estimates, rates, floor plans, measurements, and site photos, videos and panoramas that you create.",
                "Subscriptions: purchases are processed by Google Play. We do not receive your card or UPI details.",
                "Technical data: our hosting provider may keep server logs such as IP address, browser type and time of request.",
              ]}
            />
          ),
        },
        {
          heading: "Why we use it",
          body: <p>To provide the features you ask for, answer your messages, manage subscriptions, protect the service from misuse and meet legal duties. We do not sell your personal data.</p>,
        },
        {
          heading: "Consent and withdrawal",
          body: <p>Where we rely on your consent, you give it by choosing to send a message, sign in, grant a device permission or turn on a cloud feature. You can withdraw it at any time by removing the permission, signing out or writing to us. Withdrawal does not affect what was done before it.</p>,
        },
        {
          heading: "Offline use and cloud features",
          body: <p>The app is offline-first: estimates, takeoff history and custom rates are saved on your device. If you use cloud backup or sync, the related data leaves your device to provide that feature, including to your Google Drive where you choose it. Currency conversion requests exchange rates from the Frankfurter service.</p>,
        },
        {
          heading: "Camera, sensors and media",
          body: <p>AR measurement uses the camera. The digital level and walking measurement use motion sensors. The site media library uses the photos and videos you capture or add. The app asks for permissions through Android, and you can change them in your phone settings.</p>,
        },
        {
          heading: "Cookies and analytics",
          body: <p>{siteConfig.gaId ? "This website uses Google Analytics to measure visits and download button clicks. Google Analytics uses cookies." : "This website does not currently run analytics or set advertising cookies."}</p>,
        },
        {
          heading: "Sharing",
          body: <p>We share data only with service providers that help run the website and app (such as hosting, Formspree for contact form messages, Google sign-in, Google Drive and Google Play), or where the law or a lawful authority requires it. These providers may process data outside India, subject to applicable law.</p>,
        },
        {
          heading: "Links to other websites",
          body: <p>This website links to the website of our partner, MS Digital Marketing (msdigimark.org). That site is run by them and has its own privacy practices. If you follow the link, the destination may receive the address of this website and standard browser information.</p>,
        },
        {
          heading: "Security and retention",
          body: <p>We use reasonable safeguards, including encrypted HTTPS connections on the live website, input checks and limits on repeated requests. No method is completely secure. We keep personal data only as long as needed for the purpose above or as the law requires, then delete it.</p>,
        },
        {
          heading: "Your rights",
          body: (
            <>
              <p>You may ask us to:</p>
              <List items={["tell you what personal data we hold and how it is used", "correct, complete or update it", "erase it, where no law requires us to keep it", "address a grievance", "record a person who may exercise your rights if you die or become incapacitated"]} />
              <p>If we do not resolve a grievance, you may approach the Data Protection Board of India once the relevant provisions of the DPDP Act apply to your complaint.</p>
            </>
          ),
        },
        {
          heading: "Children",
          body: <p>The service is meant for adults. A person under 18 should use it only with the verifiable consent of a parent or lawful guardian. If you believe a child has given us data without that consent, tell us and we will remove it.</p>,
        },
        {
          heading: "Changes",
          body: <p>We may update this policy. The date at the top shows the latest version.</p>,
        },
      ]}
    />
  );
}

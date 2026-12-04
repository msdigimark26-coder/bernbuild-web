import { disclaimers, siteConfig, walkPlan } from "@/lib/constants";

export interface Faq {
  question: string;
  answer: string;
}

export const generalFaqs: Faq[] = [
  { question: "What is BernBuild?", answer: "An Android construction calculator and site productivity app with material takeoffs, measurement tools, floor planning, project folders and estimates." },
  { question: "Does it work without an internet connection?", answer: "BernBuild is offline-first: estimates, takeoff history and custom rates are saved on your device. Live currency rates and cloud features need a connection." },
  { question: "Which languages is it available in?", answer: "BernBuild is currently available in English and Tamil." },
  { question: "Which units does it support?", answer: "Both SI (metric) and imperial units." },
  { question: "How accurate are AR and sensor measurements?", answer: disclaimers.sensors },
  { question: `Can I use a ${walkPlan.name} drawing for construction approval?`, answer: `No. ${disclaimers.walkPlan}` },
  { question: "How much does it cost?", answer: `There is a free tier. ${siteConfig.proName} costs ₹49 per month or ₹499 per year.` },
  {
    question: "Where can I download it?",
    answer: siteConfig.playStoreUrl
      ? "BernBuild is available on Google Play. Use any Download button on this site."
      : "The public Google Play listing is not live yet. The download link will appear on this site once it is.",
  },
];

export const pricingFaqs: Faq[] = [
  { question: `What does ${siteConfig.proName} add?`, answer: "Cloud Backup, cloud sync across devices and the Document Library." },
  { question: "Will my subscription renew automatically?", answer: "Yes. Monthly plans renew every month and yearly plans every year until you cancel." },
  { question: "How do I cancel?", answer: "Android subscriptions are managed in Google Play: open Play Store, tap your profile, then Payments & subscriptions, then Subscriptions. Cancel before the renewal date to avoid the next charge." },
  { question: "How are refunds handled?", answer: "Purchases made through Google Play follow Google Play’s refund policy." },
  { question: "Can I restore a subscription on a new phone?", answer: "The app has a Restore option in Settings under Subscription." },
];

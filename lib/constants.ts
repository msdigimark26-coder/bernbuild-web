const env = (value: string | undefined) => value?.trim() || undefined;

// NEXT_PUBLIC_* values must be referenced literally so Next.js can inline them.
export const siteConfig = {
  name: "BernBuild",
  proName: "BernBuild Pro",
  tagline: "Measure accurately. Build confidently.",
  description:
    "BernBuild is a construction calculator and site productivity app: material takeoffs, AR measurement, digital level, floor planning, projects and estimates.",
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000").replace(/\/$/, ""),
  playStoreUrl: env(process.env.NEXT_PUBLIC_PLAY_STORE_URL),
  supportEmail: env(process.env.NEXT_PUBLIC_SUPPORT_EMAIL) ?? "support@buildmetric.app",
  gaId: env(process.env.NEXT_PUBLIC_GA_ID),
  socials: [
    { label: "X", href: env(process.env.NEXT_PUBLIC_SOCIAL_X) },
    { label: "LinkedIn", href: env(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN) },
    { label: "YouTube", href: env(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE) },
    { label: "Instagram", href: env(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM) },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href)),
};

/** Where the contact form sends messages. A Formspree form address is public by design. */
export const contactForm = {
  url: env(process.env.NEXT_PUBLIC_FORMSPREE_URL) ?? "https://formspree.io/f/mdeznewy",
};

/** Partner credit shown in the footer, on the home page and on the About page. */
export const poweredBy = {
  name: "MS Digital Marketing",
  site: "msdigimark.org",
  // UTM tags let the partner see in its own analytics how many visitors come from this website.
  url: "https://msdigimark.org/?utm_source=bernbuild&utm_medium=powered_by&utm_campaign=website",
};

/** Operator details for the policy pages. Set them in the environment before launch. */
export const legal = {
  name: env(process.env.NEXT_PUBLIC_LEGAL_NAME),
  address: env(process.env.NEXT_PUBLIC_LEGAL_ADDRESS),
  grievanceOfficer: env(process.env.NEXT_PUBLIC_GRIEVANCE_OFFICER),
  courtCity: env(process.env.NEXT_PUBLIC_COURT_CITY),
  updated: "1 December 2026",
};

/** Public name of the floor planning feature. Change here to rename it site-wide. */
export const walkPlan = {
  name: "WalkPlan",
  fullName: "BernBuild WalkPlan™",
  tagline: "Plan it. Walk it. Build it.",
};

export const disclaimers = {
  estimates:
    "Results are estimates for planning and takeoff. Structural design, mix design and code compliance must be checked by a qualified engineer.",
  walkPlan:
    "WalkPlan produces conceptual floor plans. They are not certified architectural or structural drawings.",
  design:
    "Civil Pro design calculators support, but do not replace, the judgement of a qualified engineer. Verify every result against site data and the applicable codes before use.",
  sensors:
    "Camera and sensor measurements are approximate and depend on your device and conditions. Verify critical dimensions with calibrated tools.",
};

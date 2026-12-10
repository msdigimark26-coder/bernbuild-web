import type { CalculatorText, Faq, FeatureText, LegalDoc, TitledText } from "./types";
import { smallText } from "./small";

const disclaimers = {
  estimates:
    "Results are estimates for planning and takeoff. Structural design, mix design and code compliance must be checked by a qualified engineer.",
  walkPlan: "WalkPlan produces conceptual floor plans. They are not certified architectural or structural drawings.",
  design:
    "Civil Pro design calculators support, but do not replace, the judgement of a qualified engineer. Verify every result against site data and the applicable codes before use.",
  sensors:
    "Camera and sensor measurements are approximate and depend on your device and conditions. Verify critical dimensions with calibrated tools.",
  compass:
    "Compass readings can be affected by nearby steel, reinforcement, vehicles and electrical cables. Confirm critical directions with a surveying instrument.",
};

export const en = {
  meta: {
    ogLocale: "en_IN",
    siteTitle: "BernBuild — Construction Calculator & Site Productivity App",
    description:
      "BernBuild is a construction calculator and site productivity app: material takeoffs, AR measurement, digital level, compass, site maps, floor planning, projects and estimates.",
    tagline: "Measure accurately. Build confidently.",
  },

  nav: {
    home: "Home",
    features: "Features",
    calculators: "Calculators",
    pricing: "Pricing",
    about: "About",
    contact: "Contact",
    download: "Download App",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    primary: "Primary",
    mobile: "Mobile",
    skip: "Skip to content",
    switchLanguage: "தமிழ்",
    switchLanguageShort: "த",
    switchLanguageLabel: "தமிழில் படிக்க (Read in Tamil)",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    themeDark: "Dark mode",
    themeLight: "Light mode",
  },

  common: {
    downloadBernBuild: "Download BernBuild",
    exploreFeatures: "Explore Features",
    seeCalculators: "See the calculators",
    learnMore: "Learn more",
    opensNewTab: "(opens in a new tab)",
    newBadge: "New",
    benefits: "Benefits",
    useCases: "Use cases",
  },

  disclaimers,

  poweredBy: {
    template: "Powered by {name}",
    visit: "Visit {site}",
    aboutText: "BernBuild is powered by {name}. Visit their website to learn more.",
    badge: "Powered by",
    badgeName: "MSDIGIMARK",
  },

  home: {
    hero: {
      title1: "Build Smarter.",
      title2: "Calculate Better.",
      lead: "Your all-in-one construction calculator and project management companion. Calculate materials, manage projects and create professional estimates with confidence.",
      checks: ["Android app", "Works offline", "SI & Imperial", "English & Tamil"],
      phoneAlt: "BernBuild home screen with Digital Level, Site Media Hub and AR Distance Measure",
    },
    capabilities: {
      label: "Product capabilities",
      items: ["Construction Calculations", "Projects & Takeoff", "Professional Estimates", "Offline-First Workflow", "Site Measurement"],
    },
    why: {
      eyebrow: "Why BernBuild",
      title: "From a measurement to a material order",
      description: "One app for the calculations that happen between the drawing and the site.",
      reasons: [
        { title: "Quantities, not just numbers", text: "Takeoffs return the materials you order: bags, bricks, litres and tiles." },
        { title: "Built for the site", text: "Offline-first storage keeps your estimates on the phone when signal drops." },
        { title: "Your rates, your estimate", text: "Set your own material, labour and plant rates and wastage allowances." },
      ] as TitledText[],
    },
    core: { eyebrow: "Core capabilities", title: "The tools you reach for on site" },
    calculators: { eyebrow: "Calculator ecosystem", title: "Essential calculators for every site", viewAll: "View all calculators" },
    measure: { eyebrow: "Measure", title: "Your phone as a measuring tool", about: "About {title}" },
    walkplan: {
      tagline: "Plan it. Walk it. Build it.",
      description: "Define your rooms, walk the boundaries and get a conceptual 2D floor plan.",
      cta: "More about {name}",
      highlights: [
        "Offline room suggestions",
        "Sensor-based walking measurement",
        "Orthogonal snapping",
        "Geometry calculations",
        "Floor plan generation",
        "PDF and image export",
      ],
    },
    estimates: {
      eyebrow: "Professional estimates",
      title: "Hand over a document, not a screenshot",
      description: "Turn a takeoff into a PDF estimate your client or contractor can read.",
      points: ["Built from your material and labour rates", "Rate snapshots saved with each project", "Export as PDF and share"],
    },
    showcase: {
      eyebrow: "Inside the app",
      title: "Real BernBuild screens",
      label: "App screenshots",
      screens: [
        { alt: "Home screen with the digital level, site media hub, AR distance measure and compass", caption: "Home" },
        { alt: "Calculators list with search, categories and popular calculators", caption: "Calculators" },
        { alt: "Projects and takeoffs with offline project folders and cloud sync", caption: "Projects" },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      title: "Start free, add Pro when you need backup",
      description: "{pro} is an Android subscription, and your first 3 months are free.",
      compare: "Compare Free and Pro",
    },
    faqTitle: "Frequently asked questions",
  },

  cta: {
    liveText: "Get BernBuild on Google Play and take your calculations to site.",
    notLiveText: "BernBuild for Android is not yet publicly listed on Google Play. The download link will appear here once it is.",
    ask: "Ask about availability",
    askSubject: "App availability",
  },

  offline: {
    eyebrow: "Works offline",
    title: "No network on site? Keep working.",
    body: "Basements, new layouts and remote sites often have weak signal or none at all. BernBuild is built offline-first: run your calculations and keep estimates, takeoff history and custom rates on your phone. Download it while you are connected and take it to the site.",
    note: "Cloud backup, sync and live currency rates need an internet connection, and maps may too.",
    languages: "Available in {english} and {tamil}",
    english: "English",
    tamil: "தமிழ் (Tamil)",
  },

  features: {
    metaTitle: "Features — Calculators, Measurement & Estimates | BernBuild",
    metaDescription:
      "Construction calculators, AR distance measurement, digital level, compass, site maps, WalkPlan, Google Cloud backup, project folders, rates and PDF estimates in the BernBuild app.",
    eyebrow: "Features",
    title: "Everything between the tape and the estimate",
    description: "What BernBuild does, what each tool is good for and where its limits are.",
    onPage: "Features on this page",
    items: {
      "construction-calculator": {
        title: "Construction Calculator",
        summary: "Essential quantity and Civil Pro engineering calculators.",
        description:
          "A searchable set of quantity calculators for concrete, masonry, steel, finishes, earthwork and conversions, plus Civil Pro calculators across structural, geotechnical, transportation, water and surveying work.",
        benefits: ["Find a calculator by search or category", "Material quantities instead of only volumes", "SI and imperial units"],
        useCases: ["Checking quantities before placing an order", "Quick takeoffs during a site visit"],
        note: disclaimers.estimates,
        alt: "BernBuild calculator list showing plastering, floor tile and paint calculators",
      },
      "concrete-calculator": {
        title: "Concrete Calculator",
        summary: "Wet volume, cement bags, sand, aggregate and dry factor.",
        description: "Enter your pour and get a takeoff: wet volume, cement bags, sand, aggregate and the dry volume factor.",
        benefits: ["One takeoff for all concrete materials", "Dry factor accounted for"],
        useCases: ["Slab and footing material planning", "Cross-checking a supplier quantity"],
        note: disclaimers.estimates,
        alt: "BernBuild Concrete Volume and Mix calculator in the Concrete and Slabs category",
      },
      "ar-measurement": {
        title: "AR Distance Measurement",
        summary: "Point your camera and measure the distance.",
        description:
          "Turn your phone camera into a 3D tape measure. Mark your points on screen and BernBuild uses plane tracking to estimate the distance between them. It is ideal for quick site checks, even when there is nobody to hold the other end of the tape.",
        benefits: ["3D camera tape measure with plane tracking", "No second person needed to hold a tape", "Save measurements to your project"],
        useCases: ["Early site walk-throughs", "Rough room and opening sizes"],
        note: disclaimers.sensors,
        cta: "Download and measure your first room",
      },
      "digital-level": {
        title: "Digital Level & Inclinometer",
        summary: "Check level and slope with the phone in your pocket.",
        description:
          "Is that slab, sill or shelf really level? Place your phone on the surface or against the edge and read the tilt on screen. BernBuild uses your phone’s sensors, so you can run a quick check before a small error turns into costly rework.",
        benefits: ["2D surface and edge level modes", "Zeroing to measure from your own reference", "Handy when a spirit level is not within reach"],
        useCases: ["Checking a floor or sill before finishing", "Comparing slope between two surfaces"],
        note: disclaimers.sensors,
        cta: "Download and check your first surface",
      },
      compass: {
        title: "Digital Compass",
        summary: "Find north and check which way your site faces.",
        description:
          "Stand on the plot, hold your phone flat and read the direction straight away. The digital compass uses your phone’s sensors to show north and the bearing you are facing, so you can check plot orientation, door and window directions or the line of a boundary wall without carrying a separate compass.",
        benefits: ["Shows north and your bearing in degrees", "Check plot, door and room orientation in seconds", "One less tool to carry to site"],
        useCases: ["Confirming which way a plot or entrance faces", "Discussing orientation and Vastu preferences with a client"],
        note: disclaimers.compass,
        cta: "Download and find north on your site",
      },
      walkplan: {
        title: "WalkPlan Floor Plan",
        summary: "Walk your rooms and create a 2D floor plan on site.",
        description:
          "Plan it. Walk it. Build it. Define your plot and rooms, walk the boundaries with your phone and BernBuild generates a conceptual 2D floor plan while you are still on site. Export it and share it with your client, mason or team, with less time spent redrawing rough sketches.",
        benefits: ["Sensor-based floor plan generation", "Offline room suggestions", "PDF and image export for easy sharing"],
        useCases: ["Discussing a layout with a client", "Recording the rough shape of existing rooms"],
        note: `${disclaimers.walkPlan} ${disclaimers.sensors}`,
        cta: "Download and create your first plan",
      },
      "site-map": {
        title: "Site Map",
        summary: "See your sites on a map and reach them without the guesswork.",
        description:
          "Open a map inside BernBuild to see where a site is, get your bearings around the plot and point your team to the right place. Less time asking for directions, more time on the work.",
        benefits: ["Find a site location on the map", "Get your bearings around the plot and its surroundings", "Help new team members reach the right place"],
        useCases: ["A first visit to a new plot", "Coordinating several sites in one day"],
        note: "Maps may need an internet connection and permission to use your location.",
        cta: "Download and open your site map",
      },
      "project-management": {
        title: "Projects & Takeoff Centre",
        summary: "Every estimate organised, site by site.",
        description:
          "Create a folder for each project and group your calculations inside it. Each project keeps a snapshot of the material and labour rates it used, so a later price change does not quietly alter an old estimate. Open a site and see its total at a glance.",
        benefits: ["Offline project folders for each site or client", "Rate snapshots stay fixed when your rates change", "Project totals at a glance"],
        useCases: ["Keeping several sites separate", "Revisiting an older estimate"],
        cta: "Download and start your first project",
        alt: "BernBuild Projects and Takeoffs screen with a sample villa project",
      },
      "cloud-backup": {
        title: "Google Cloud Backup",
        summary: "Back up your work to the cloud and restore it on any phone.",
        description:
          "A lost, broken or replaced phone should not mean lost estimates. Back up your projects, estimates, custom rates and PDFs to cloud storage with your Google account, then restore them on a new phone and carry on where you left off. Your everyday work still stays on the device, offline.",
        benefits: ["Projects, estimates, rates and PDFs backed up", "Restore everything on a new phone", "Works alongside offline storage"],
        useCases: ["Switching to a new phone", "Keeping a safe copy of important estimates"],
        note: "Backup and restore need an internet connection and a Google account. See Pricing for the plan that includes cloud backup.",
        cta: "Download and back up your work",
      },
      "material-estimation": {
        title: "Material Estimation",
        summary: "Quantity takeoffs with adjustable wastage and tolerances.",
        description:
          "Set wastage and tolerances for your way of working. The app ships with standard buffers of 5% for mortar, 3% for steel and 10% for tile cuts.",
        benefits: ["Wastage built into quantities", "Defaults you can change"],
        useCases: ["Preparing a material order", "Allowing for cuts and breakage"],
        note: disclaimers.estimates,
        alt: "BernBuild settings for material and labour rates, wastage and offline storage",
      },
      "cost-estimation": {
        title: "Cost Estimation & Rates",
        summary: "Your own material, labour and plant rates.",
        description: "Maintain custom material, trade labour and plant rates, choose your currency symbol and apply those rates to project estimates.",
        benefits: ["Estimates reflect your local rates", "Custom materials supported"],
        useCases: ["Preliminary budgets", "Comparing material options"],
        alt: "BernBuild material and labour rates settings",
      },
      "pdf-estimates": {
        title: "Professional PDF Estimates",
        summary: "Turn a takeoff into a PDF you can share.",
        description: "Export estimates as PDF documents to share with clients, contractors or your own team.",
        benefits: ["A readable document instead of a screenshot", "Easy to share and file"],
        useCases: ["Sending a quotation to a client", "Attaching quantities to a work order"],
      },
      "offline-first": {
        title: "Offline-First Storage",
        summary: "Estimates, history and rates are saved on your device.",
        description:
          "Estimates, takeoff history and custom rates are stored locally on your phone, so site work does not depend on a network connection.",
        benefits: ["Works where signal is poor", "Your data starts on your device"],
        useCases: ["Basement and remote-site work", "Reviewing estimates while travelling"],
        note: "Some features, such as live currency rates and cloud backup, need an internet connection.",
        alt: "BernBuild offline project folders",
      },
      "site-media": {
        title: "Site Media Hub",
        summary: "Your site media library: photos, videos and 360° panoramas.",
        description:
          "Stop scrolling through your phone gallery to find last month’s column photo. The Site Media Hub is a library that keeps your site photos, videos and 360° panoramas together, so you can show progress, explain an issue or look back at work that is now covered up.",
        benefits: ["Photos for progress and details", "Videos for walk-throughs", "360° panoramas to capture the whole space"],
        useCases: ["Recording progress for a client", "Keeping reference photos for an estimate"],
        cta: "Download and organise your site media",
        alt: "BernBuild home screen including the Site Media Hub",
      },
      converters: {
        title: "Unit & Currency Converters",
        summary: "Civil unit conversion plus nine major currencies.",
        description:
          "Convert length, area, volume and weight, and convert between nine major currencies using live or offline exchange rates (Frankfurter / ECB).",
        benefits: ["No separate converter app", "Offline fallback for currency rates"],
        useCases: ["Mixed metric and imperial drawings", "Pricing imported materials"],
        alt: "BernBuild units and conversions list with measurement tools",
      },
    } as Record<string, FeatureText>,
  },

  calculators: {
    metaTitle: "Construction Calculators | BernBuild",
    metaDescription:
      "BernBuild calculators: quantity takeoffs, BBS, converters and Civil Pro engineering calculators. 100+ calculators and formulas coming in updates.",
    eyebrow: "Calculator catalogue",
    title: "Essential calculators for construction and civil engineering",
    description: "Quantity takeoffs, site tools and Civil Pro engineering calculators in the BernBuild Android app. {note}",
    expansionNote: "Coming in future updates: 100+ calculators and formulas.",
    searchLabel: "Search calculators",
    placeholder: "Search concrete, beam, soil, survey…",
    filterLabel: "Filter by group",
    all: "All",
    quantityGroup: "Quantity & Tools",
    matchOne: "{n} match",
    matchMany: "{n} matches",
    none: "No calculator matches that search. Try a word such as “tiles” or “beam”, or choose All.",
    civilTitle: "Civil Pro calculators",
    quantityTitle: "Quantity calculators and tools",
    comingSoon: "Coming soon",
    comingSoonNote: "Planned, not yet available in the app.",
    status: { available: "In the app", beta: "Beta", "coming-soon": "Coming soon" },
    example: "Example: ",
    whatItCovers: "What it covers",
    learnMore: "Learn more",
    aboutName: "about {name}",
    categories: {
      concrete: "Concrete & Slabs",
      masonry: "Bricks & Blocks",
      steel: "Reinforcement Steel",
      finishes: "Plaster & Finishes",
      conversions: "Units & Conversions",
      earthwork: "Earthwork & Filling",
    },
    disciplines: {
      structural: "Structural Engineering",
      geotechnical: "Geotechnical Engineering",
      transportation: "Transportation & Infrastructure",
      water: "Water Resources & Environment",
      surveying: "Surveying & Site Engineering",
    },
    items: {
      "concrete-volume": {
        name: "Concrete Volume & Mix",
        description: "Wet volume, cement bags, sand, aggregate and dry factor takeoff.",
        covers: ["Wet volume", "Cement bags", "Sand and aggregate", "Dry volume factor"],
        exampleUse: "Work out what to order before a slab pour.",
      },
      "brick-masonry": {
        name: "Brick & Wall Masonry",
        description: "Modular bricks, wet and dry mortar volume, cement and sand.",
        covers: ["Modular brick quantity", "Wet and dry mortar volume", "Cement and sand"],
        exampleUse: "Estimate bricks and mortar for a new partition wall.",
      },
      "rebar-weight": {
        name: "Rebar Steel Weight",
        description: "Theoretical bar weight (d²/162.2) and reinforcement takeoff.",
        covers: ["Theoretical weight by bar diameter", "Reinforcement takeoff"],
        exampleUse: "A 12 mm bar works out to 12² ÷ 162.2 ≈ 0.888 kg per metre.",
      },
      "wall-plastering": {
        name: "Wall Plastering (1:4 / 1:6)",
        description: "Cement and sand takeoff for internal and external wall plastering.",
        covers: ["1:4 and 1:6 mixes", "Internal and external walls", "Cement and sand quantity"],
        exampleUse: "Plan cement and sand for plastering the rooms on one floor.",
      },
      "floor-tiles": {
        name: "Floor Tiles & Wastage",
        description: "Room area, tile count, cutting wastage and adhesive bags.",
        covers: ["Room area", "Tile count", "Cutting wastage", "Adhesive bags"],
        exampleUse: "Order enough tiles for a room, including cuts.",
      },
      "paint-primer": {
        name: "Paint & Wall Primer",
        description: "Coverage area, coat multiplier and litre estimation.",
        covers: ["Coverage area", "Number of coats", "Litres required"],
        exampleUse: "Estimate paint for repainting a flat with two coats.",
      },
      "excavation-filling": {
        name: "Excavation & Filling",
        description: "Pit, trench and foundation earthwork with bulking factor.",
        covers: ["Pits", "Trenches", "Foundation earthwork", "Bulking factor"],
        exampleUse: "Size the soil to be removed from a foundation trench.",
      },
      "unit-converter": {
        name: "Construction Unit Converter",
        description: "Precision civil conversion for length, area, volume and weight.",
        covers: ["Length", "Area", "Volume", "Weight"],
        exampleUse: "Convert a drawing dimension between metric and imperial.",
      },
      formwork: { name: "Formwork", description: "Formwork quantity calculator." },
      staircase: { name: "Staircase", description: "Staircase quantity calculator." },
      "rcc-column-footing": { name: "RCC Column & Footing", description: "Quantity calculator for RCC columns and footings." },
      bbs: { name: "BBS (Bar Bending Schedule)", description: "Bar bending schedule for reinforcement." },
      "currency-converter": {
        name: "Currency Converter",
        description: "Live and offline exchange rates (Frankfurter / ECB) across 9 major currencies.",
      },
    } as Record<string, CalculatorText>,
    /** Civil Pro names, keyed by their English name. */
    civil: {} as Record<string, string>,
    planned: [
      "Advanced Concrete Mix Design",
      "RCC Shear Wall Design",
      "Retaining Wall Stability",
      "RCC Water-Retaining Structure Design",
    ],
  },

  pricing: {
    metaTitle: "Pricing — ₹49 Monthly or ₹499 Yearly | BernBuild",
    metaDescription:
      "BernBuild has a free tier. Try BernBuild Pro free for the first 3 months, then ₹49 per month or ₹499 per year for cloud backup, sync and the Document Library.",
    eyebrow: "Pricing",
    title: "Simple, clear subscription pricing",
    description: "Use the free tier, or subscribe to {pro} on Android for cloud backup and your document library.",
    plansHeading: "Plans",
    renewNote:
      "Subscriptions renew automatically at the same interval until cancelled. Cancel through Google Play before the renewal date. The price shown by Google Play at checkout applies.",
    compareTitle: "Free and Pro compared",
    tableCaption: "Features included in the Free tier and BernBuild Pro",
    feature: "Feature",
    free: "Free",
    pro: "Pro",
    included: "Included",
    notIncluded: "Not included",
    bestValue: "Best value",
    getApp: "Get the app",
    trial: {
      eyebrow: "Launch offer",
      title: "First 3 months FREE",
      body: "Start {pro} free for your first 3 months. After that it is {monthly} per month or {yearly} per year. Cancel any time in Google Play before the free period ends and you will not be charged.",
      ribbon: "3 months free",
      then: "Free for 3 months, then",
    },
    plans: {
      monthly: { name: "Pro Monthly", period: "per month", detail: "Billed every month. Renews automatically until cancelled." },
      yearly: {
        name: "Pro Yearly",
        period: "per year",
        detail: "Billed once a year, ₹89 less than twelve monthly payments. Renews automatically until cancelled.",
      },
    },
    rows: {
      quantity: "Quantity calculators",
      offline: "Offline project folders and local storage",
      backup: "Cloud Backup",
      sync: "Cloud sync across devices",
      library: "Document Library",
    },
    faqTitle: "Subscription FAQ",
  },

  faq: {
    general: [
      {
        question: "What is BernBuild?",
        answer: "An Android construction calculator and site productivity app with material takeoffs, measurement tools, floor planning, project folders and estimates.",
      },
      {
        question: "Does it work without an internet connection?",
        answer:
          "BernBuild is offline-first: estimates, takeoff history and custom rates are saved on your device. Live currency rates, cloud features and maps may need a connection.",
      },
      { question: "Which languages is it available in?", answer: "BernBuild is currently available in English and Tamil." },
      { question: "Which units does it support?", answer: "Both SI (metric) and imperial units." },
      {
        question: "Can I back up my projects?",
        answer:
          "Yes. Google Cloud Backup saves your projects, estimates, custom rates and PDFs with your Google account, so you can restore them on a new phone. It needs an internet connection; see Pricing for plan details.",
      },
      { question: "How accurate are AR, compass and sensor readings?", answer: `${disclaimers.sensors} ${disclaimers.compass}` },
      { question: "Can I use a WalkPlan drawing for construction approval?", answer: `No. ${disclaimers.walkPlan}` },
      { question: "How much does it cost?", answer: "There is a free tier. BernBuild Pro costs ₹49 per month or ₹499 per year." },
    ] as Faq[],
    download: {
      question: "Where can I download it?",
      live: "BernBuild is available on Google Play. Use any Download button on this site.",
      soon: "The public Google Play listing is not live yet. The download link will appear on this site once it is.",
    },
    pricing: [
      { question: "What does BernBuild Pro add?", answer: "Cloud Backup, cloud sync across devices and the Document Library." },
      { question: "Will my subscription renew automatically?", answer: "Yes. Monthly plans renew every month and yearly plans every year until you cancel." },
      {
        question: "How do I cancel?",
        answer:
          "Android subscriptions are managed in Google Play: open Play Store, tap your profile, then Payments & subscriptions, then Subscriptions. Cancel before the renewal date to avoid the next charge.",
      },
      { question: "How are refunds handled?", answer: "Purchases made through Google Play follow Google Play’s refund policy." },
      { question: "Can I restore a subscription on a new phone?", answer: "The app has a Restore option in Settings under Subscription." },
    ] as Faq[],
  },

  about: {
    metaTitle: "About BernBuild — Construction Technology for the Site",
    metaDescription: "Why BernBuild exists, the site problems it solves, its product philosophy and what is being explored next.",
    eyebrow: "About",
    heroText:
      "BernBuild helps construction professionals calculate accurately, manage construction projects, prepare professional estimates and improve on-site productivity.",
    whyEyebrow: "Why it exists",
    whyTitle: "Site decisions need quick, traceable numbers",
    whyText:
      "Civil and site engineers, contractors, architects, quantity surveyors, students and individual builders all need quantities they can check and explain. BernBuild puts those calculations, measurements and project records on the phone already in their pocket.",
    problemsTitle: "Problems it solves",
    problems: [
      { title: "Scattered calculations", text: "Quantities worked out on paper or in chat are hard to find again. BernBuild groups them by project." },
      { title: "Repeated formulas", text: "Re-deriving the same material takeoff invites mistakes. Calculators apply the same method each time." },
      { title: "Weak connectivity", text: "Sites often have poor signal. Estimates and rates are stored on the device." },
      { title: "Changing rates", text: "Prices move. Projects keep a snapshot of the rates they were estimated with." },
    ] as TitledText[],
    philosophyEyebrow: "Philosophy",
    philosophyTitle: "How we build",
    principles: [
      { title: "Accuracy is stated honestly", text: "Estimates are estimates, sensor readings are approximate and conceptual plans are labelled as such." },
      { title: "Offline first", text: "Core site work should not wait for a network." },
      { title: "You control the assumptions", text: "Rates, wastage and units are yours to set." },
    ] as TitledText[],
    roadmapEyebrow: "Roadmap",
    roadmapTitle: "Ideas being explored",
    roadmapText: "These are not available today and have no release date. Plans may change.",
    exploring: ["Room squareness checker", "Tile layout planner", "Wall plumb check", "Floor slope check"],
  },

  contact: {
    metaTitle: "Contact & Support | BernBuild",
    metaDescription: "Ask a question, report a bug or send feedback about the BernBuild app.",
    eyebrow: "Contact",
    heroTitle: "Questions, bugs and feedback",
    heroText: "Send us a message and we will get back to you by email.",
    getInTouch: "Get in touch",
    getInTouchText: "Use the form, or write to us directly.",
    tips: [
      { title: "Reporting a problem?", text: "Include your phone model, Android version and what you were doing." },
      { title: "Feedback and ideas", text: "Tell us which calculator or tool you would like to see next." },
    ] as TitledText[],
    footerTitle: "Get in touch",
    footerText: "Questions, bugs or ideas? Send us a message and we will get back to you by email.",
    openPage: "Open the contact page",
    form: {
      title: "Send us a message",
      text: "Fill out the form below and we will reply by email.",
      fields: {
        name: { label: "Name", placeholder: "Your full name" },
        email: { label: "Email", placeholder: "you@example.com" },
        subject: { label: "Subject", placeholder: "How can we help?" },
        message: { label: "Message", placeholder: "Tell us what you need. For a problem, include your phone model and app version." },
      },
      errors: {
        name: "Enter your name.",
        email: "Enter a valid email address.",
        subject: "Enter a subject of at least 3 characters.",
        message: "Enter a message of at least 10 characters.",
        tooLong: "Keep this under {n} characters.",
      },
      send: "Send Message",
      sending: "Sending…",
      note: "Your message is delivered by Formspree and used only to reply to you.",
      success: "Thank you. Your message has been sent.",
      error: "We could not send your message. Please try again, or {link} at {email}.",
      emailUs: "email us",
      trap: "Leave this empty",
    },
  },

  footer: {
    product: "Product",
    company: "Company",
    legal: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    contentRights: "Content Rights",
  },

  legal: {
    lastUpdated: "Last updated: {date}",
    updated: "1 December 2026",
    draftLabel: "Draft.",
    draftText: "This text is awaiting legal review and may change before launch.",
    translationNote: "",
    readOriginal: "",
    contactTitle: "Contact and grievances",
    grievanceOfficer: "Grievance Officer: {name}",
    emailLabel: "Email:",
    grievanceHint: "Put “Grievance” in the subject line for a complaint, with enough detail for us to find and check the issue.",
    otherPolicies: "Other policies",
    policyNames: { privacy: "Privacy Policy", terms: "Terms & Conditions", contentRights: "Content Rights Policy" },
    analyticsOn: "This website uses Google Analytics to measure visits and download button clicks. Google Analytics uses cookies.",
    analyticsOff: "This website does not currently run analytics or set advertising cookies.",
    courtsCity: "Courts at {city} have jurisdiction",
    courtsIndia: "Courts in India have jurisdiction",
    privacy: {
      metaTitle: "Privacy Policy | BernBuild",
      metaDescription: "What personal data the BernBuild website and app handle, why, and your rights under Indian law.",
      title: "Privacy Policy",
      intro:
        "This policy explains how the BernBuild website and Android app handle personal data. It is written with the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023 (DPDP Act) with the DPDP Rules, 2025 in mind. The main DPDP obligations take effect in phases, with most applying from 13 May 2027.",
      sections: [
        {
          heading: "Data we handle",
          blocks: [
            {
              list: [
                "Contact form and email: your name, email address, subject and message. Form messages are delivered by Formspree (formspree.io), a third-party form service.",
                "App sign-in, if you choose it: your Google account name, email address and profile picture.",
                "App content: calculations, projects, estimates, rates, floor plans, measurements, and site photos, videos and panoramas that you create.",
                "Subscriptions: purchases are processed by Google Play. We do not receive your card or UPI details.",
                "Technical data: our hosting provider may keep server logs such as IP address, browser type and time of request.",
              ],
            },
          ],
        },
        {
          heading: "Why we use it",
          blocks: [
            {
              p: "To provide the features you ask for, answer your messages, manage subscriptions, protect the service from misuse and meet legal duties. We do not sell your personal data.",
            },
          ],
        },
        {
          heading: "Consent and withdrawal",
          blocks: [
            {
              p: "Where we rely on your consent, you give it by choosing to send a message, sign in, grant a device permission or turn on a cloud feature. You can withdraw it at any time by removing the permission, signing out or writing to us. Withdrawal does not affect what was done before it.",
            },
          ],
        },
        {
          heading: "Offline use and cloud features",
          blocks: [
            {
              p: "The app is offline-first: estimates, takeoff history and custom rates are saved on your device. If you use cloud backup or sync, the related data leaves your device to provide that feature, including to cloud storage linked to your Google account where you choose it. Currency conversion requests exchange rates from the Frankfurter service.",
            },
          ],
        },
        {
          heading: "Camera, sensors, location and media",
          blocks: [
            {
              p: "AR measurement uses the camera. The digital level, compass and walking measurement use the phone’s motion and magnetic sensors. Map features may use your location when you allow it. The site media library uses the photos and videos you capture or add. The app asks for permissions through Android, and you can change them in your phone settings.",
            },
          ],
        },
        {
          heading: "Cookies and analytics",
          blocks: [{ p: "{analytics} Your light or dark theme choice is saved only in your browser and is not sent to us." }],
        },
        {
          heading: "Sharing",
          blocks: [
            {
              p: "We share data only with service providers that help run the website and app (such as hosting, Formspree for contact form messages, Google sign-in, Google cloud storage, Google Play and map services), or where the law or a lawful authority requires it. These providers may process data outside India, subject to applicable law.",
            },
          ],
        },
        {
          heading: "Links to other websites",
          blocks: [
            {
              p: "This website links to the website of our partner, MS Digital Marketing (msdigimark.org). That site is run by them and has its own privacy practices. If you follow the link, the destination may receive the address of this website and standard browser information.",
            },
          ],
        },
        {
          heading: "Security and retention",
          blocks: [
            {
              p: "We use reasonable safeguards, including encrypted HTTPS connections on the live website and input checks. No method is completely secure. We keep personal data only as long as needed for the purpose above or as the law requires, then delete it.",
            },
          ],
        },
        {
          heading: "Your rights",
          blocks: [
            { p: "You may ask us to:" },
            {
              list: [
                "tell you what personal data we hold and how it is used",
                "correct, complete or update it",
                "erase it, where no law requires us to keep it",
                "address a grievance",
                "record a person who may exercise your rights if you die or become incapacitated",
              ],
            },
            {
              p: "If we do not resolve a grievance, you may approach the Data Protection Board of India once the relevant provisions of the DPDP Act apply to your complaint.",
            },
          ],
        },
        {
          heading: "Children",
          blocks: [
            {
              p: "The service is meant for adults. A person under 18 should use it only with the verifiable consent of a parent or lawful guardian. If you believe a child has given us data without that consent, tell us and we will remove it.",
            },
          ],
        },
        { heading: "Changes", blocks: [{ p: "We may update this policy. The date at the top shows the latest version." }] },
      ],
    } as LegalDoc,
    terms: {
      metaTitle: "Terms & Conditions | BernBuild",
      metaDescription: "Terms for using the BernBuild website and Android app, including subscriptions, estimates and governing law.",
      title: "Terms & Conditions",
      intro:
        "These terms apply when you use the BernBuild website or Android app. By using them you agree to these terms. If you do not agree, please do not use the service.",
      sections: [
        {
          heading: "Who may use the service",
          blocks: [
            {
              p: "You must be able to form a binding contract under the Indian Contract Act, 1872. A person under 18 may use the service only under the supervision and consent of a parent or lawful guardian.",
            },
          ],
        },
        {
          heading: "Licence",
          blocks: [
            {
              p: "We give you a personal, limited, non-exclusive and non-transferable licence to use the app and website for lawful purposes. You do not acquire ownership of the software or our content.",
            },
          ],
        },
        {
          heading: "Estimates and calculations",
          blocks: [{ p: "{estimates} You are responsible for checking results before ordering materials, quoting or building." }],
        },
        { heading: "Measurements and floor plans", blocks: [{ p: "{sensors}" }, { p: "{compass}" }, { p: "{walkPlan}" }] },
        {
          heading: "Subscriptions and payment",
          blocks: [
            {
              p: "BernBuild Pro is offered on Android at ₹49 per month or ₹499 per year. New subscribers get the first 3 months free; if you do not cancel through Google Play before the free period ends, the subscription starts and is charged at the price shown. It renews automatically until cancelled through Google Play. The price shown at checkout applies, including any taxes shown there. Refunds follow Google Play’s refund policy and any rights you have under law.",
            },
          ],
        },
        {
          heading: "Acceptable use",
          blocks: [
            {
              list: [
                "Do not break any law, including the Information Technology Act, 2000.",
                "Do not try to gain unauthorised access, introduce malicious code or disrupt the service.",
                "Do not copy, resell or reverse engineer the software except where the law allows it.",
                "Do not record or store people, places or documents without the permission you need.",
              ],
            },
          ],
        },
        {
          heading: "Your content",
          blocks: [{ p: "Your projects, estimates, plans and media remain yours. See the [Content Rights Policy](/content-rights)." }],
        },
        {
          heading: "Availability and changes",
          blocks: [
            { p: "We may change, suspend or discontinue features. Offline features depend on your device; keep your own copies of important records." },
          ],
        },
        {
          heading: "Liability",
          blocks: [
            {
              p: "To the extent the law permits, the service is provided as is, and we are not liable for indirect or consequential loss, or for loss caused by relying on an estimate or measurement without checking it. Nothing here limits any right or liability that cannot be limited, including your rights under the Consumer Protection Act, 2019.",
            },
          ],
        },
        {
          heading: "Ending use",
          blocks: [
            {
              p: "You may stop using the service at any time. We may suspend access if you seriously or repeatedly break these terms. Uninstalling the app does not cancel a subscription.",
            },
          ],
        },
        {
          heading: "Governing law",
          blocks: [{ p: "These terms are governed by the laws of India. {courts}, without affecting your right to approach a consumer commission." }],
        },
      ],
    } as LegalDoc,
    contentRights: {
      metaTitle: "Content Rights Policy | BernBuild",
      metaDescription: "Ownership of BernBuild content and your content, permitted use and copyright complaints under Indian law.",
      title: "Content Rights Policy",
      intro:
        "This policy explains who owns what on the BernBuild website and app, and how to report a rights problem. It relies mainly on the Copyright Act, 1957, the Trade Marks Act, 1999 and the Information Technology Act, 2000.",
      sections: [
        {
          heading: "Our content",
          blocks: [
            {
              p: "The software, design, text, graphics, illustrations, screenshots, and the BernBuild name and logo belong to BernBuild or its licensors and are protected by Indian law. All rights not expressly granted are reserved.",
            },
          ],
        },
        {
          heading: "What you may do",
          blocks: [
            {
              list: [
                "View the website and share links to it.",
                "Use estimates, plans and exports you create for your own personal or business work.",
                "Use our content where the law permits it without permission, such as fair dealing under section 52 of the Copyright Act, 1957.",
              ],
            },
          ],
        },
        {
          heading: "What needs written permission",
          blocks: [
            {
              list: [
                "Copying or republishing website or app content.",
                "Using the BernBuild name or logo in a way that suggests endorsement or partnership.",
                "Selling, redistributing or building a competing product from our content.",
              ],
            },
          ],
        },
        {
          heading: "Your content",
          blocks: [
            {
              p: "You keep all rights in your projects, estimates, floor plans, photos, videos and panoramas. You allow us to store and process them only as needed to provide the features you use. You confirm that you have the right to capture and use what you add, including permission from property owners and people shown.",
            },
          ],
        },
        {
          heading: "Third-party content",
          blocks: [
            {
              p: "Product names, services and standards mentioned belong to their owners. References to Indian Standards do not mean that any body has certified or endorsed BernBuild.",
            },
          ],
        },
        {
          heading: "Reporting an infringement",
          blocks: [
            { p: "If you believe something on our website or app infringes your rights, email {email} with the subject “Rights complaint” and include:" },
            {
              list: [
                "your name and contact details, and your authority to act",
                "a description of the work or mark, and proof of your rights",
                "the exact page or screen where the material appears",
                "a statement that the use is not authorised by you, your agent or the law",
                "a statement that the information you give is true",
              ],
            },
            {
              p: "We will review the complaint, may remove or restrict the material while we do, and will tell you the outcome. The person who provided the material may respond. This process does not limit any remedy available to either side in law.",
            },
          ],
        },
      ],
    } as LegalDoc,
  },

  illustrations: {
    arCaption: "Illustration of AR measurement, not an app screenshot.",
    arAria: "A distance measured between two points on a floor",
    levelCaption: "Illustration of the digital level, not an app screenshot.",
    levelAria: "A two-axis bubble level reading close to zero",
    planCaption: "Illustrative conceptual plan with sample dimensions, not an app export.",
    planAria: "Conceptual two-dimensional floor plan with five rooms",
    rooms: { living: "Living", bedroom1: "Bedroom 1", kitchen: "Kitchen", bath: "Bath", bedroom2: "Bedroom 2" },
    quoteCaption: "Illustrative layout with sample figures, not an export from the app.",
    quote: {
      estimate: "Estimate",
      sample: "Sample project",
      amounts: "Amounts in ₹",
      item: "Item",
      qty: "Qty",
      rate: "Rate",
      amount: "Amount",
      total: "Total",
      rows: ["PCC", "Brickwork", "Plastering", "Floor tiling"],
    },
    compassCaption: "Illustration of the digital compass, not an app screenshot.",
    compassAria: "A compass pointing north with a bearing of 32 degrees north-east",
    compassDirs: { n: "N", e: "E", s: "S", w: "W" },
    compassBearing: "32° NE",
    mapCaption: "Illustration of the site map, not an app screenshot.",
    mapAria: "A street map with a marked site location",
    mapSite: "Site",
    backupCaption: "Illustration of cloud backup, not an app screenshot.",
    backupAria: "A phone backing up to the cloud and restoring to a new phone",
    backupItems: ["Projects", "Estimates", "PDFs"],
    backupFrom: "Phone",
    backupTo: "New phone",
  },

  deletion: {
    metaTitle: "Delete BernBuild account",
    metaDescription: "Authenticate and request deletion of your BernBuild cloud account.",
    heading: "Delete your BernBuild account",
    intro: "Review the deletion scope, confirm the request, and securely track its progress.",
    configTitle: "Firebase configuration required",
    configText:
      "The deletion portal is not configured. Set NEXT_PUBLIC_FIREBASE_API_KEY, NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN, NEXT_PUBLIC_FIREBASE_PROJECT_ID and NEXT_PUBLIC_FIREBASE_APP_ID to the Web App values from Firebase Console.",
    authTitle: "Sign in",
    authIntro: "Sign in with the account you want to delete.",
    email: "Email",
    password: "Password",
    emailSignIn: "Sign in with email",
    googleSignIn: "Continue with Google",
    signedInAs: "Signed in as",
    signOut: "Sign out",
    reauthTitle: "Confirm recent authentication",
    reauthIntro: "For security, confirm that this is you before starting deletion.",
    reauthPassword: "Current password",
    reauthButton: "Confirm and continue",
    reauthGoogle: "Confirm with Google",
    disclosureTitle: "What deletion includes",
    disclosureIntro: "Cloud account deletion is subject to backend eligibility and applicable retention rules.",
    disclosureItems: [
      "Your user profile and eligible cloud records.",
      "Your projects and associated eligible cloud data.",
      "Eligible collaboration records.",
      "Eligible objects in Cloud Storage.",
    ],
    notDeletedTitle: "Not deleted by this portal",
    notDeletedItems: [
      "Local app data and local encrypted vaults on this device.",
      "Google Drive backups are not deleted automatically.",
      "Certain billing, audit and support records may be retained or anonymized where legally required.",
      "Shared-project owners must transfer ownership before deletion.",
      "Active super-admin accounts must transfer administrative responsibility first.",
    ],
    confirmLabel: "I have reviewed the deletion disclosure and want to continue.",
    deleteButton: "Start account deletion",
    processing: "Submitting deletion request...",
    recoveryTitle: "Deletion recovery",
    recoveryIntro: "Keep this page open. You can reopen it after a refresh or temporary interruption.",
    recoveryAvailable: "A saved deletion job is available on this browser.",
    recoveryButton: "Check and resume",
    progressTitle: "Deletion progress",
    stages: [
      "Eligibility verified",
      "Cleaning user data",
      "Cleaning collaboration data",
      "Cleaning Storage",
      "Preparing retention records",
      "Finalizing authentication",
      "Completed",
    ],
    statusInProgress: "In progress",
    statusFailed: "Deletion failed",
    statusCompleted: "Deletion completed",
    finalizeButton: "Finalize deletion",
    completedTitle: "Account deletion completed",
    completedText: "Firebase confirmed that the deletion process has completed.",
    homeLink: "Return to BernBuild home",
    networkError: "The request could not be completed. Your recovery information is retained; please try again.",
    cryptoError: "Secure browser storage is unavailable or could not be used. Do not continue until this browser supports Web Crypto and IndexedDB.",
    recoveryMissing: "No recoverable deletion job was found on this browser.",
    recoveryExpired: "The recovery token is invalid or expired.",
    recentLogin: "Recent authentication is required. Confirm your sign-in again.",
    ownership: "Transfer ownership of shared projects before deleting the account.",
    superAdmin: "Transfer super-admin responsibility before deleting the account.",
    alreadyInProgress: "A deletion job is already in progress.",
    temporaryFailure: "The backend is temporarily unavailable. Please try again.",
    invalidArgument: "The deletion request contains invalid data.",
    failedPrecondition: "The deletion request is not currently allowed.",
    aborted: "The request was interrupted. Use recovery to continue.",
    permissionDenied: "This action is not permitted for the current account.",
    resourceExhausted: "Too many deletion requests were made. Please try later.",
    notFound: "The deletion job could not be found.",
    internal: "A temporary backend error occurred.",
    unauthenticated: "Please sign in and confirm recent authentication.",
  },

  splash: { tagline: "Measure accurately. Build confidently." },

  notFound: smallText.en.notFound,
  error: smallText.en.error,
};

export type Dictionary = typeof en;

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
    backToTop: "Back to top",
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
    heroText: "Send us a message using the form or contact address below.",
    getInTouch: "Get in touch",
    getInTouchText: "Use the form, or write to us directly.",
    tips: [
      { title: "Reporting a problem?", text: "Include your phone model, Android version and what you were doing." },
      { title: "Feedback and ideas", text: "Tell us which calculator or tool you would like to see next." },
    ] as TitledText[],
    footerTitle: "Get in touch",
    footerText: "Questions, bugs or ideas? Send us a message using the form.",
    openPage: "Open the contact page",
    form: {
      title: "Send us a message",
      text: "Fill out the form below to send a message.",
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
      note: "Your message is sent through Formspree for handling.",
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
    deleteAccount: "Delete Account",
  },

  legal: {
    lastUpdated: "Last updated: {date}",
    policyVersion: "Version {version}",
    effectiveDate: "Effective date: {date}",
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
      metaDescription: "How BernBuild handles personal data across its website and app, including Firebase, backups, sensors, analytics and account deletion.",
      title: "Privacy Policy",
      version: "1.0",
      effectiveDate: "11 December 2026",
      updated: "11 December 2026",
      intro:
        "This policy explains how BernBuild handles personal data through the website and Android app. It describes the information used to provide app features, cloud services, support and account deletion. It is written with the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023 (DPDP Act) and DPDP Rules, 2025 in mind. The main DPDP obligations take effect in phases, with most applying from 13 May 2027.",
      sections: [
        {
          heading: "Information we handle",
          blocks: [
            {
              list: [
                "When you use a signed-in app account, Firebase Authentication supports Google Sign-In and email/password sign-in. Depending on your account and provider, Firebase may process your Firebase UID, display name, email address and profile picture.",
                "Offline Guest Mode lets you use supported app features without signing in. Guest use is offline and does not provide a Firebase account identity; account-based cloud features require signing in. Guest data remains subject to the local-storage and deletion information below.",
                "App content you create, such as calculations, project data, estimates, rates, plans, measurements, photos, videos and other site media.",
                "Device registration tokens used by Firebase Cloud Messaging (FCM) to deliver app notifications.",
                "Website contact form submissions, including your name, email address, subject and message. In-app support or bug reports may include a message, subject, feature, severity and optional email address.",
                "Subscription and purchase information handled through Google Play. BernBuild does not receive your card or UPI payment details through this process.",
                "Website technical information: the hosting provider may keep server logs such as your IP address, browser type and request time.",
              ],
            },
          ],
        },
        {
          heading: "How we use information",
          blocks: [
            {
              p: "We use information to provide app and website features, authenticate accounts, store or sync project data when you choose cloud features, send notifications, respond to support requests, manage subscriptions, enforce monthly cloud project quotas, prevent duplicate operations and safely retry interrupted cloud operations, protect the services and meet legal duties. We do not sell your personal data.",
            },
          ],
        },
        {
          heading: "Local data, cloud services and encryption",
          blocks: [
            {
              p: "The app is designed for offline use. Applicable local JSON records, including saved SiteSense readings, are encrypted with AES-256-GCM. Applicable cloud backups and vault payloads are also encrypted with AES-256-GCM. The SQLite/Drift database is not separately encrypted and remains within the app sandbox; we do not claim that the entire local database is encrypted.",
            },
            {
              p: "When you choose optional cloud features, BernBuild uses Firebase Cloud Firestore, Firebase Storage and Firebase Cloud Functions to store or process eligible project and account data. Server-side monthly project-quota and idempotency records support quota enforcement, safe retries and handling repeated requests without duplicating an operation.",
            },
          ],
        },
        {
          heading: "Sensors, camera, microphone and location",
          blocks: [
            {
              p: "WalkPlan uses accelerometer, gyroscope and magnetometer readings. Digital Level and compass features use device sensor readings. Related measurements or project data may be saved or synced when you use app or cloud features; this should not be read as a blanket statement that raw sensor readings from these other features are never transmitted.",
            },
            {
              p: "BuildMetric SiteSense is a construction field-orientation feature that provides compass-style direction and bearing information. In the audited implementation, compass/magnetometer, accelerometer and gyroscope readings and magnetic-declination calculations are processed on-device. Raw sensor streams are not transmitted to BernBuild servers. Saved SiteSense readings are stored locally using AES-256-GCM encryption and are not synced to Firebase or Firestore. GPS coordinates are requested on demand in the foreground only for location-dependent features. Magnetic-declination calculations use an offline model or manual override, or return unavailable; SiteSense does not call an external geomagnetic API. Physical-device runtime behavior has not been independently verified.",
            },
            {
              p: "SiteSense Map View uses `flutter_map` to request raster map tiles from OpenStreetMap at `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. When a tile is requested, OpenStreetMap receives the requested tile coordinates (`z`, `x` and `y`), your device IP address and the app's User-Agent. This describes tile requests and does not assert that GPS coordinates are sent to OpenStreetMap. These map-tile network requests are separate from SiteSense sensor readings.",
            },
            {
              p: "The app requests camera access for site photos and video, and microphone access when recording site video with audio. Foreground location is requested on demand for GPS tagging and other location-dependent features. SiteSense Map View uses OpenStreetMap tiles as described above; other map functionality is provided by the Mapbox SDK. Android controls app permissions; you can review or change them in your device settings.",
            },
          ],
        },
        {
          heading: "Notifications, analytics and cookies",
          blocks: [
            {
              p: "Firebase Cloud Messaging uses an app registration token to deliver notifications. Firebase Analytics and Firebase In-App Messaging are app-level services and are disabled by default; they require the applicable in-app consent before use. These app services are separate from website analytics.",
            },
            {
              p: "{analytics} This website setting describes website Google Analytics and cookies only; it does not describe analytics inside the Android app. Your light or dark website theme choice is saved only in your browser and is not sent to BernBuild.",
            },
          ],
        },
        {
          heading: "Google Drive backups and currency exchange",
          blocks: [
            {
              p: "If you choose to create or restore a Google Drive backup, the app requests the Google OAuth `drive.file` scope and uses access you authorize for that backup. Backup files use the `BuildMetric_Backup` folder name where applicable. Personal backups in your Google Drive are not automatically deleted when you delete your BernBuild account. Currency conversion requests obtain exchange-rate information from the Frankfurter service.",
            },
          ],
        },
        {
          heading: "Support reports and service providers",
          blocks: [
            {
              p: "Website contact forms and in-app support or bug reports are processed by Formspree (formspree.io), a third-party service. In-app reports may contain the message, subject, feature, severity and optional email address you submit. Formspree handles these submissions separately from Firebase account deletion; deleting your BernBuild account does not automatically delete a Formspree submission. Formspree retention is governed by its own practices; we do not specify a retention period here.",
            },
            {
              p: "We use service providers needed to operate the app and website, including Firebase, Google Sign-In, Google Drive, Google Play, Mapbox, OpenStreetMap tile services, Frankfurter, Formspree and our website host. They process information as needed to provide their services or where lawfully required, and may process it outside India subject to applicable law. This website also links to MS Digital Marketing (msdigimark.org), which operates under its own privacy practices.",
            },
          ],
        },
        {
          heading: "Account deletion",
          blocks: [
            {
              p: "You can start deletion in the app at Settings → Account & Profile → Delete Account, or use the [public account deletion portal](/delete-account). The flow requires authentication and reauthentication where applicable. The deletion process removes the Firebase Authentication account and cleans up associated eligible Firestore project data and Firebase Storage objects. Requests may be paused when an ownership transfer or administrative/legal review is required; information subject to that review is not promised to be deleted immediately.",
            },
            {
              p: "Account deletion does not remotely erase local data on your device and does not automatically delete personal Google Drive backups. Some billing and purchase, entitlement, security/audit and support records may be retained or anonymized where needed for legal, security or operational purposes. Formspree support and bug-report submissions are handled separately and are not automatically deleted through BernBuild account deletion.",
            },
          ],
        },
        {
          heading: "Consent, security and retention",
          blocks: [
            {
              p: "You control optional app and cloud features, device permissions and whether to submit a support report. You can withdraw device permissions in Android settings and stop using optional services; withdrawal does not undo processing that has already occurred. We use reasonable safeguards, including HTTPS and input checks on the website and encryption for the specific files and payloads described above. No method is completely secure.",
            },
            {
              p: "Information is retained only as needed for the relevant service, operational, security or legal purpose. Some billing, entitlement, security/audit or support records may be retained or anonymized as described above. Deletion may be paused while ownership-transfer or administrative review is completed. Formspree and other third parties have separate retention practices. We do not state a fixed retention period where one has not been verified.",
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
        { heading: "Links to other websites", blocks: [{ p: "If you follow an external link, the destination may receive the address of this website and standard browser information. The destination's own privacy practices apply." }] },
        { heading: "Changes", blocks: [{ p: "We may update this policy. The version and effective date above identify this version." }] },
      ],
    } as LegalDoc,
    terms: {
      metaTitle: "Terms & Conditions | BernBuild",
      metaDescription: "Terms for using the BernBuild website and Android app, including accounts, project data, subscriptions and planning tools.",
      title: "Terms & Conditions",
      version: "1.0",
      effectiveDate: "12 December 2026",
      updated: "12 December 2026",
      intro:
        "These Terms govern your access to and use of the BernBuild website, Android app and features made available through them (the Services). By visiting, creating an account, using a feature or purchasing a plan, you agree to these Terms. If you do not agree, do not use the Services. Google Play purchase terms may also apply to Android subscriptions. Nothing in these Terms removes a right that cannot be waived under applicable law.",
      sections: [
        {
          heading: "Meaning of key terms",
          blocks: [
            {
              p: "BernBuild means the website and Android application bearing that name. Services means those products and the features made available through them. User Content means the projects, calculations, estimates, plans, measurements, files and media you create, enter, upload or store using the Services. Google Play means the Google Play Store and its related billing services.",
            },
          ],
        },
        {
          heading: "Eligibility and guardian consent",
          blocks: [
            {
              p: "The Services are intended for adults. You must be legally capable of accepting these Terms under the Indian Contract Act, 1872 and other applicable law. A person under 18 may use the Services only where permitted by law and with verifiable consent from a parent or lawful guardian. The parent or guardian should review and supervise that use.",
            },
          ],
        },
        {
          heading: "Accounts and Guest Mode",
          blocks: [
            {
              p: "Where sign-in is offered, Firebase Authentication supports Google Sign-In and email/password authentication. Keep your account information accurate, protect your sign-in credentials and tell us if you suspect unauthorised use. You are responsible for activity through your account, subject to applicable law.",
            },
            {
              p: "Offline Guest Mode allows supported features to be used without signing in. Guest use does not create a Firebase account identity and is limited to features available offline. Account-based cloud features require sign-in and may require an internet connection.",
            },
          ],
        },
        {
          heading: "Your responsibilities and acceptable use",
          blocks: [
            {
              list: [
                "Use the Services lawfully and provide information and content you have the right to use.",
                "Do not attempt unauthorised access, interfere with or disrupt the Services, or introduce malicious code.",
                "Do not misuse, copy, resell, redistribute or reverse engineer the Services except where applicable law permits.",
                "Do not use the Services to infringe another person's rights or to create, store or share unlawful or harmful content.",
                "Obtain permissions required to photograph, record, upload or store people, property, documents or other third-party material.",
                "Review outputs and keep independent copies of records that are important to you.",
              ],
            },
          ],
        },
        {
          heading: "Licence and intellectual property",
          blocks: [
            {
              p: "Subject to these Terms, we grant you a limited, non-exclusive, non-transferable and revocable licence to access and use the Services for their intended personal or internal business purposes. This licence does not transfer ownership of the software, design, text, graphics, trade marks or other BernBuild or third-party material. The [Content Rights Policy](/content-rights) explains permitted use in more detail. Nothing here restricts an exception or right that applicable law provides.",
            },
          ],
        },
        {
          heading: "Your projects, content and media",
          blocks: [
            {
              p: "You retain the rights you hold in your User Content. To provide a feature you choose, you allow BernBuild to host, store, copy, transmit, back up and process that content only as reasonably necessary to operate that feature, including optional cloud backup or sync when you use it. This permission does not transfer ownership or allow unrelated use. You confirm that you have the rights and permissions needed for content you add, including permissions from people shown and property owners where required.",
            },
            {
              p: "Cloud features do not mean that every item on your device is uploaded or synchronised. The [Privacy Policy](/privacy) explains local storage, optional cloud processing, retention and deletion.",
            },
          ],
        },
        {
          heading: "Calculations, estimates and planning tools",
          blocks: [
            {
              p: "{estimates} Check inputs, units, site conditions and outputs before relying on them. WalkPlan drawings are conceptual and are not certified architectural or structural drawings. The Services do not guarantee structural safety, regulatory approval, code compliance, construction accuracy or a particular project result.",
            },
          ],
        },
        {
          heading: "Sensors, SiteSense, location and maps",
          blocks: [
            {
              p: "{sensors} {compass} SiteSense, WalkPlan, Digital Level, compass and map features depend on your device, its sensors, permissions, surroundings and, where applicable, third-party map services. Treat readings and map information as aids only. Verify important measurements, bearings and site decisions with suitable calibrated equipment and a qualified professional. The [Privacy Policy](/privacy) describes the app's sensor, location and map-data handling; these Terms make no additional claim about sensor data transmission.",
            },
          ],
        },
        {
          heading: "Offline use, cloud features and backups",
          blocks: [
            {
              p: "Some features are designed to work offline and depend on your device and available local data. Optional cloud backup, sync and other account features may require sign-in, an internet connection and an eligible plan. Only supported content is handled by each feature; do not assume all device data is synchronised. Cloud features may be subject to plan limits, quotas, maintenance or third-party availability. Keep your own copies of important information. The [Privacy Policy](/privacy) explains storage, encryption and retention.",
            },
          ],
        },
        {
          heading: "Plans, payments, renewals and cancellation",
          blocks: [
            {
              p: "Paid plans, if offered, are purchased through Google Play. Review the price, billing period, trial or offer eligibility, renewal terms and taxes shown by Google Play before confirming a purchase; those purchase details may vary by plan, account, location or time. Where a plan is set to renew automatically, it renews as shown at purchase until cancelled through Google Play. Follow Google Play's cancellation instructions before the displayed renewal date to avoid a later renewal charge. Uninstalling the app or deleting a BernBuild account does not cancel a Google Play subscription. Refund requests are handled under Google Play's policy and any rights available under applicable law.",
            },
          ],
        },
        {
          heading: "Third-party services and links",
          blocks: [
            {
              p: "Some features rely on third-party services, which may have their own terms, availability and privacy practices. The [Privacy Policy](/privacy) identifies relevant providers and describes related data handling. External links lead to services outside BernBuild's control; review the destination's terms and notices before using them. Nothing in this section limits rights or remedies that applicable law provides.",
            },
          ],
        },
        {
          heading: "Service availability and changes",
          blocks: [
            {
              p: "We may maintain, update, change, suspend or discontinue a feature where reasonably necessary, subject to applicable law. The Services may be unavailable because of maintenance, connectivity, device limitations or third-party outages. Offline features depend on your device and local data. We do not promise uninterrupted availability or that every feature will remain available indefinitely.",
            },
          ],
        },
        {
          heading: "Suspension and ending use",
          blocks: [
            {
              p: "You may stop using the Services at any time. Where reasonably necessary to protect users or the Services, address suspected misuse or comply with law, we may restrict or suspend access, subject to applicable law and any notice or process required by it. You may stop using a paid plan, but cancellation and renewal are managed separately through Google Play. Ending use does not remove rights or obligations that accrued before it.",
            },
          ],
        },
        {
          heading: "Account deletion",
          blocks: [
            {
              p: "You can start account deletion in the app at Settings → Account & Profile → Delete Account or through the [account deletion portal](/delete-account). Deletion and any retained records are handled as described in the [Privacy Policy](/privacy). Deleting an account does not remotely erase local device data, automatically delete personal Google Drive backups, or automatically cancel a Google Play subscription. Some records may be retained or anonymised where permitted or required by law.",
            },
          ],
        },
        {
          heading: "Privacy and personal information",
          blocks: [
            {
              p: "The [Privacy Policy](/privacy) explains how personal information is handled through the website and app, including local storage, optional cloud features, third-party providers, retention and account deletion. These Terms do not state that all data is cloud-synchronised and do not replace the Privacy Policy or applicable data-protection law.",
            },
          ],
        },
        {
          heading: "Disclaimers",
          blocks: [
            {
              p: "To the extent permitted by law, the Services and their outputs are provided on an as-available basis. They are tools to support planning and do not replace professional engineering, surveying, architectural, legal or other qualified advice. You must independently assess whether a feature or output is suitable for your project. Nothing in these Terms excludes a warranty or right that cannot lawfully be excluded.",
            },
          ],
        },
        {
          heading: "Limitation of liability",
          blocks: [
            {
              p: "To the extent permitted by applicable law, we are not liable for indirect or consequential loss, or for loss resulting from reliance on an unchecked estimate, measurement, sensor reading, map or third-party service. This does not exclude or limit liability, consumer rights or remedies that cannot lawfully be excluded or limited, including applicable rights under the Consumer Protection Act, 2019.",
            },
          ],
        },
        {
          heading: "Changes to these Terms",
          blocks: [
            {
              p: "We may revise these Terms. The version, effective date and last-updated date shown above identify this revision. Where required by law, we will provide notice of a change. A change does not remove rights or remedies that have already accrued or that cannot be waived.",
            },
          ],
        },
        {
          heading: "Complaints and contact",
          blocks: [
            {
              p: "Use the contact details shown below to ask a question or raise a complaint. Include enough information for the issue to be identified. Where grievance-officer details are displayed, you may use them for a grievance. This process does not restrict any right to approach a competent authority or forum under applicable law.",
            },
          ],
        },
        {
          heading: "Governing law and disputes",
          blocks: [
            {
              p: "These Terms are governed by the laws of India, subject to mandatory legal protections. Any dispute is subject to the competent courts or forums under applicable law. Nothing here excludes access to a consumer commission or another forum where the law permits or requires it. These Terms do not designate an exclusive city or require arbitration.",
            },
          ],
        },
      ],
    } as LegalDoc,
    contentRights: {
      metaTitle: "Content Rights Policy | BernBuild",
      updated: "12 December 2026",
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

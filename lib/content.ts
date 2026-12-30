export interface Bottle {
  id: string;
  name: string;
  tagline: string;
  liquidColor: string;
  oneLiner: string;
  whatsInside: string[];
  deliverable: string;
  bodyCopy?: string[];
  cta: { label: string; href: string };
}

export const meta = {
  title: "ELXR Creative | Founder-led creative studio in New York & New Jersey",
  description: "Work directly with Pranav Prakash on brand strategy, campaign ideas, films and social content. ELXR is an independent creative studio serving New York and New Jersey.",
  ogDescription: "A founder-led creative studio for campaigns, films and brand design in New York and New Jersey.",
};

export const global = {
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  navCta: { label: "Book a call", href: "https://cal.com/elxrnetwork/15min" },
  footer: {
    tagline: "Brewed in New York.",
    email: "pranav@elxrnetwork.com",
    line: "New York & New Jersey. Working everywhere.",
    instagram: { label: "Instagram", href: "https://www.instagram.com/madebyelxr/" },
    legal: "© 2026 ELXR Creative. All rights reserved.",
  },
};

export const loader = {
  pouring: "Pouring...",
  served: "Served.",
  // Boot log on the loading HUD, one line per quarter of real load progress.
  boot: [
    "Grid: Manhattan, locked",
    "Six formulas, measured",
    "Street lights, online",
    "Glass chilled",
  ],
};

export const hero = {
  headline: "The ELXR for marketing growth.", // [NAV: recommended option, alternates in content doc §4]
  subline: "A founder-led creative studio in New York and New Jersey.",
  headlineLead: "The ELXR for",
  headlineEmphasis: "marketing growth.",
  eyebrow: "INDEPENDENT CREATIVE STUDIO",
  scrollCue: "Scroll into the city",
  intro: {
    kicker: "Founder-led creative studio",
    title: "Brewed in New York.",
    caption: "Brand strategy, campaigns and film by ELXR Creative.",
  },
  primaryCta: { label: "Book a call", href: "https://cal.com/elxrnetwork/15min" },
  secondaryCta: { label: "Meet Pranav", href: "#about" },
  nextCue: "What we do",
};

export const thesis = {
  lineOne: "I’m Pranav Prakash, the strategist and filmmaker behind ELXR.",
  emphasis: "Work directly with the founder.",
  lineTwo: "Bring me a product you’re launching, a space you want people to visit or a story you want to tell. I’ll help shape the idea, direct the shoot and see the edit through.",
};

export const strips = {
  categories: ["Art direction", "Campaign ideas", "Brand strategy", "Film production", "Photography", "Social content", "Editing", "Web design"],
  credentials: ["Independent studio", "New York & New Jersey", "Available for projects and retainers"],
  numbers: [
    { tag: "Creative lead", value: "01", caption: "founder leading your project" },
    { tag: "Location", value: "02", caption: "home markets, New York and New Jersey" },
    { tag: "Process", value: "04", caption: "steps from brief to delivery" },
    { tag: "Services", value: "06", caption: "services to choose from" },
  ],
};

export const servicesIntro = {
  eyebrow: "THE MENU",
  heading: "Pick your potion.", // [NAV: recommended option]
  subline: "Every bottle is a service. Explore what each one includes.",
  dragCue: "DRAG TO ROTATE",
  hoverCue: "TOUCH OR CLICK TO OPEN",
  collection: "THE ELXR COLLECTION / SIX FORMULAS",
  loading: "Preparing your formula…",
  fallback: "Explore each formula below.",
  retry: "Reload bottles",
  open: "Open the bottle",
  close: "Seal the bottle",
  details: "Explore the service",
  inside: "What’s inside",
  index: "THE FORMULA INDEX",
  indexCue: "Six specialisms. One creative chemistry.",
};

export const bottles: Bottle[] = [
  {
    id: "attention-engineering",
    name: "Creative Strategy & Campaigns",
    tagline: "A campaign built around one clear idea.",
    liquidColor: "#7038E0",
    oneLiner: "We start with what your audience cares about and develop a concept that can carry across print, film and social.",
    deliverable: "A creative brief, campaign concept and channel plan.",
    whatsInside: [
      "Big-idea development",
      "Campaign concepts and scripts",
      "Earned-media stunts",
      "Interactive and AR activations",
      "Launch creative",
    ],
    cta: { label: "Mix this into your brand →", href: "#contact" },
  },
  {
    id: "content-engine",
    name: "Social Media & Content Production",
    tagline: "A shoot built around your calendar.",
    liquidColor: "#B43FD6",
    oneLiner: "I plan, script, shoot and edit short films and stills around your products, people and upcoming dates.",
    deliverable: "A content calendar, edited reels and stills for your feed.",
    whatsInside: [
      "Monthly content systems",
      "Host-led and creator-led video",
      "Shooting and editing, studio to iPhone",
      "Influencer collaborations",
      "Community management",
      "Live reporting dashboards",
    ],
    cta: { label: "Mix this into your brand →", href: "#contact" },
  },
  {
    id: "launch-moments",
    name: "Product Launches & Events",
    tagline: "From the first invite to the recap.",
    liquidColor: "#F3DFA2",
    oneLiner: "Plan the reveal, capture the event and give people who missed it a reason to come next time.",
    deliverable: "A launch plan, event coverage and a highlight edit.",
    whatsInside: [
      "Launch strategy",
      "Event shot lists",
      "On-site filming and editing",
      "Influencer and VIP moments",
      "Post-event momentum plans",
    ],
    cta: { label: "Mix this into your brand →", href: "#contact" },
  },
  {
    id: "paid-amplification",
    name: "Paid Social & Google Ads",
    tagline: "Know what your budget is testing.",
    liquidColor: "#E8C766",
    oneLiner: "We agree on a measurable action, test different creative approaches and review where to spend next.",
    deliverable: "A media plan, ad variations and a performance report.",
    whatsInside: [
      "Meta and Google campaign builds",
      "Full-funnel strategy",
      "Creative testing",
      "Conversion tracking and dashboards",
      "Budget planning",
    ],
    cta: { label: "Mix this into your brand →", href: "#contact" },
  },
  {
    id: "ai-visibility",
    name: "AI Search & Brand Discoverability",
    tagline: "How does your brand show up?",
    liquidColor: "#A78BFA",
    oneLiner: "I compare how search tools describe your business with what you actually offer.",
    deliverable: "A visibility audit and a prioritized list of website and listing fixes.",
    whatsInside: [
      "AI visibility audit",
      "Entity and structured-data fixes",
      "Authority content strategy",
      "Reviews and listings engine",
      "Monthly AI-answer tracking",
    ],
    cta: { label: "Get your free AI visibility check →", href: "#contact" },
  },
  {
    id: "brand-identity",
    name: "Branding & Web Design",
    tagline: "One identity across every touchpoint.",
    liquidColor: "#4C1D95",
    oneLiner: "I develop the visual identity, language and website around what your business does best.",
    deliverable: "A brand guide, visual assets and responsive page designs.",
    whatsInside: [
      "Positioning and messaging",
      "Naming",
      "Visual identity systems",
      "Brand playbooks",
      "Copy systems",
      "Launch sites",
    ],
    cta: { label: "Mix this into your brand →", href: "#contact" },
  },
];

export const processSteps = [
  { stage: "Brief", title: "What should people do next?",
    question: "Book a table, visit a store or try a new product?",
    action: "We talk through your audience, budget and deadline.",
    output: "A written brief, project scope and quote." },
  { stage: "Direction", title: "Find the idea.",
    question: "What would make someone stop and look?",
    action: "I sketch out the story, pull visual references and plan each shot with you.",
    output: "A concept, shot list and production schedule for approval." },
  { stage: "Production", title: "Make the work.",
    question: "Where will people see it?",
    action: "I direct the shoot with the final placements in mind, from a vertical reel to a wide website banner.",
    output: "A first cut or design review with room for your feedback." },
  { stage: "Delivery", title: "Get ready to publish.",
    question: "What does your team need to go live?",
    action: "I apply the agreed revisions and prepare each file for its channel.",
    output: "Approved assets in the agreed formats, with publishing notes." },
];

export const manifesto = {
  headline: "BREWED IN NEW YORK.",
  subline: "From the first conversation to the final frame, you work with Pranav.",
};

export const about = {
  eyebrow: "THE FOUNDER",
  heading: "Meet Pranav.",
  paragraphs: [
    "I’m Pranav “Nav” Prakash, a creative strategist, filmmaker and founder of ELXR Creative.",
    "Before starting ELXR, I worked on creative teams at Schbang and Dentsu Creative. My role included campaign strategy, copywriting and production across entertainment, healthcare and financial services.",
    "At ELXR, I start by asking what you want people to notice. For a restaurant, that might be the way the kitchen comes alive before service. For a product, it might be a detail you only see up close.",
    "Based in New York and New Jersey.",
  ],
  founder: {
    name: 'Pranav "Nav" Prakash',
    role: "Founder",
    initials: "NP",
    photo: null as string | null,
    coordinates: "40.71°N",
    based: ["New York", "New Jersey"],
    bio: "Pranav Prakash leads strategy, creative direction and production at ELXR.",
    title: ["Studio", "Founder"],
    tenureLabel: "Based in",
    tenure: "NY/NJ",
    method: "Your direct contact from brief to delivery.",
  },
};

export const faq = {
  heading: "Questions, answered.",
  items: [
    { q: "What does ELXR mean?", a: "It’s pronounced elixir. Each bottle on this site represents a different way the studio can help." },
    { q: "Who will I work with?", a: "You’ll work directly with me, Pranav. If your shoot needs extra crew or a specialist, we’ll discuss their role and cost before booking." },
    { q: "Can I book a single shoot?", a: "Yes. You can book a one-off shoot, a launch campaign or a monthly content plan." },
    { q: "How much does a project cost?", a: "Tell me what you need, where it will run and when it’s due. I’ll send a quote covering deliverables, timing and revisions before work begins." },
    { q: "Do you work outside New York and New Jersey?", a: "Strategy, design and editing can happen remotely. For shoots elsewhere, send the location and dates so I can check availability and travel costs." },
  ],
};

export const contact = {
  eyebrow: "LAST CALL",
  heading: "Let’s talk.", // [NAV: recommended option]
  body: "Tell me about your project, your timeline and what you’d like to make. I’ll get back to you personally.",
  primaryCta: { label: "Book a call", href: "https://cal.com/elxrnetwork/15min" },
  email: "pranav@elxrnetwork.com",
  line: "New York & New Jersey. Working everywhere.",
  form: {
    fields: {
      name: "Name",
      brand: "Brand",
      problem: "What would you like to make?",
      email: "Email",
    },
    submit: "Send inquiry",
    success: "Inquiry received. Any requested call time still needs confirmation by email.",
    error: "We couldn’t confirm receipt. Please try again or email us directly.",
  },
};

export const notFound = {
  heading: "This page evaporated.",
  button: "Pour me home",
};

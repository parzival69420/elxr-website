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
  title: "ELXR Creative | Advertising & Marketing in New York and New Jersey",
  description: "Make them ask for you by name. ELXR builds brands, makes ads and helps businesses get found in New York, New Jersey and beyond.",
  ogDescription: "Advertising, social content and websites for businesses with a name to make.",
};

export const global = {
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "/work" },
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
  headline: "Make them ask for you by name.",
  primaryCta: { label: "Work with us", href: "#contact" },
  secondaryCta: { label: "See our work", href: "/work" },
  nextCue: "Explore",
};

export const thesis = {
  emphasis: "You know what makes you good.",
  lineOne: "Let’s make sure your next customer does, too.",
  lineTwo: "Ask a regular why they come back. Chances are, there’s an ad in the answer. At ELXR, we turn that insight into everything from a 15-second spot to a new website.",
};

export const strips = {
  categories: ["Art direction", "Campaign ideas", "Brand strategy", "Film production", "Photography", "Social content", "Editing", "Web design"],
  credentials: ["Advertising & design", "New York & New Jersey", "One-time projects & monthly plans"],
  numbers: [
    { tag: "Focus", value: "01", caption: "clear goal for every brief" },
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
  indexCue: "Open any service to see what’s included and what you’ll take home.",
};

export const bottles: Bottle[] = [
  {
    id: "attention-engineering",
    name: "Creative Strategy & Campaigns",
    tagline: "Give people something to repeat.",
    liquidColor: "#7038E0",
    oneLiner: "We find the reason people choose you and build a campaign around it, from the first headline to the last frame.",
    deliverable: "A creative brief, campaign concept and channel plan.",
    whatsInside: [
      "Creative direction",
      "Campaign concepts and scripts",
      "Publicity stunts",
      "Interactive and AR activations",
      "Launch creative",
    ],
    cta: { label: "Start a project →", href: "#contact" },
  },
  {
    id: "content-engine",
    name: "Social Media & Content Production",
    tagline: "Give them a reason to stop scrolling.",
    liquidColor: "#B43FD6",
    oneLiner: "We plan, shoot and edit a month of posts around the products, people and dates that matter to your business.",
    deliverable: "A content calendar, edited reels and stills for your feed.",
    whatsInside: [
      "Monthly content planning",
      "Host-led and creator-led video",
      "Shooting and editing, studio to iPhone",
      "Influencer collaborations",
      "Community management",
      "Live reporting dashboards",
    ],
    cta: { label: "Start a project →", href: "#contact" },
  },
  {
    id: "launch-moments",
    name: "Product Launches & Events",
    tagline: "Give opening night an encore.",
    liquidColor: "#F3DFA2",
    oneLiner: "We plan the reveal, film the big moments and cut them into clips that keep the launch going after the lights come up.",
    deliverable: "A launch plan, event coverage and a highlight edit.",
    whatsInside: [
      "Launch strategy",
      "Event shot lists",
      "On-site filming and editing",
      "Influencer and VIP moments",
      "Follow-up content",
    ],
    cta: { label: "Start a project →", href: "#contact" },
  },
  {
    id: "paid-amplification",
    name: "Paid Social & Google Ads",
    tagline: "Know what a new customer costs.",
    liquidColor: "#E8C766",
    oneLiner: "Tell us what counts as a win. We’ll test different ads and show you the cost per call, booking or sale.",
    deliverable: "A media plan, ad variations and a performance report.",
    whatsInside: [
      "Meta and Google campaign builds",
      "Audience and budget planning",
      "Creative testing",
      "Conversion tracking and dashboards",
    ],
    cta: { label: "Start a project →", href: "#contact" },
  },
  {
    id: "ai-visibility",
    name: "AI Search & Brand Discoverability",
    tagline: "What does AI tell people about you?",
    liquidColor: "#A78BFA",
    oneLiner: "We ask the questions your customers ask, check what search engines and AI tools say, and flag gaps and errors.",
    deliverable: "A visibility audit and a prioritized list of website and listing fixes.",
    whatsInside: [
      "AI visibility audit",
      "Website data corrections",
      "Answers to customer questions",
      "Review and directory management",
      "Monthly AI-answer tracking",
    ],
    cta: { label: "Get your free AI visibility check →", href: "#contact" },
  },
  {
    id: "brand-identity",
    name: "Branding & Web Design",
    tagline: "Look like yourself. Everywhere.",
    liquidColor: "#4C1D95",
    oneLiner: "We give your business a recognizable look and voice, from the logo on the door to the checkout on a phone.",
    deliverable: "A brand guide, visual assets and responsive page designs.",
    whatsInside: [
      "Positioning and messaging",
      "Naming",
      "Visual identity systems",
      "Brand playbooks",
      "Copy systems",
      "Launch sites",
    ],
    cta: { label: "Start a project →", href: "#contact" },
  },
];

export const processSteps = [
  { stage: "Brief", title: "Start at the finish.",
    question: "What do you want people to do?",
    action: "We agree on the audience, the goal and how much you want to spend.",
    output: "A written brief, a quote and a deadline." },
  { stage: "Direction", title: "Pick the idea.",
    question: "What will people remember tomorrow?",
    action: "We put the idea on paper with sample copy and visuals so you can see where it’s going.",
    output: "A concept and production plan for your approval." },
  { stage: "Production", title: "Bring it to life.",
    question: "How will it look out in the world?",
    action: "We write, design, shoot or build for the places your customers will actually see the work.",
    output: "A first cut, design or working preview to review." },
  { stage: "Delivery", title: "Ready when you are.",
    question: "What do you need to go live?",
    action: "We make the agreed changes and check each version in its final format.",
    output: "Approved files and instructions for publishing them." },
];

export const manifesto = {
  headline: "Brewed in New York.",
  subline: "In a city where people won’t wait for the light to change, an ad has to earn every second.",
};

export const about = {
  eyebrow: "The founder",
  heading: "Meet Pranav Prakash.",
  paragraphs: [
    "Pranav Prakash is an award-winning creative and the founder of ELXR.",
    "At Schbang and Dentsu Creative, he wrote copy and helped shape campaigns across entertainment, healthcare and finance. He shares that recognition with the teams behind the work.",
    "He started ELXR to bring the thinking behind a national campaign to the businesses you pass on your way home.",
    "Based in New York and New Jersey.",
  ],
  founder: {
    name: 'Pranav Prakash',
    role: "Founder",
    initials: "PP",
    photo: null as string | null,
    coordinates: "40.71°N",
    based: ["New York", "New Jersey"],
    bio: "Pranav Prakash leads creative direction at ELXR.",
    title: ["Studio", "Founder"],
    tenureLabel: "Based in",
    tenure: "NY/NJ",
    method: "Strategy and creative direction.",
  },
};

export const faq = {
  heading: "Questions, answered.",
  items: [
    { q: "What does ELXR mean?", a: "It’s pronounced elixir. Each bottle on this site represents a different way the studio can help." },
    { q: "Who will I work with?", a: "We’ll name your point of contact in the proposal. If the project needs a specialist or extra crew, you’ll see their role and cost before you commit." },
    { q: "Can I book a single shoot?", a: "Yes. You can book a one-off shoot, a launch campaign or a monthly content plan." },
    { q: "How much does a project cost?", a: "Tell us what you need, where it will run and when it’s due. We’ll send a quote covering deliverables, timing and revisions before work begins." },
    { q: "Do you work outside New York and New Jersey?", a: "Strategy, design and editing can happen remotely. For shoots elsewhere, send the location and dates so we can check availability and travel costs." },
  ],
};

export const contact = {
  eyebrow: "LAST CALL",
  heading: "Let’s talk.", // [NAV: recommended option]
  body: "What would you like more people to do? Book a table, try a product, walk through the door? Tell us what you have in mind.",
  primaryCta: { label: "Book a call", href: "https://cal.com/elxrnetwork/15min" },
  email: "pranav@elxrnetwork.com",
  line: "New York & New Jersey. Working everywhere.",
  form: {
    fields: {
      name: "Name",
      brand: "Business (optional)",
      problem: "Tell us about your project",
      email: "Email",
    },
    submit: "Send inquiry",
    success: "Thanks. We’ve got your message. If you suggested a call time, we’ll confirm it by email.",
    error: "We couldn’t confirm receipt. Please try again or email us directly.",
  },
};

export const notFound = {
  heading: "This page evaporated.",
  button: "Pour me home",
};

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  category: string;
  industry: string;
  services: string[];
  description: string;
  fullDescription: string;
  challenge: string;
  solution: string;
  image: string;
  scan: string;
  results?: { metric: string; label: string }[];
  technologies: string[];
  clientName?: string;
  duration?: string;
  year?: string;
  liveUrl?: string;
  gallery?: string[];
  sections: string[];
  format?: "web" | "app";
};

export const SELECTED_WORK_IDS = [
  "16",
  "20",
  "17",
  "15",
  "18",
  "19",
  "14",
  "13",
  "12",
] as const;

export const heroFrames = [
  { src: "/projects/project-1.jpg", label: "E-COMMERCE / 01" },
  { src: "/projects/project-2.jpg", label: "PRODUCT / 02" },
  { src: "/projects/project-3.jpg", label: "FINTECH / 03" },
  { src: "/projects/project-7.jpg", label: "BRAND / 04" },
] as const;

export const caseStudies: CaseStudy[] = [
  {
    id: "16",
    slug: "selfish-trader",
    title: "Selfish Trader",
    category: "Web Development",
    industry: "Trading / Community",
    services: ["Web Design", "Development"],
    description:
      "Live trading community site — huddles, memberships, and a path from first visit to Join the Room.",
    fullDescription:
      "We designed and developed Selfishtrader.com for Chris King’s trading room. The site takes a visitor from the hero and Sunday huddle countdown through how it works, what’s inside the room, the book, memberships, and a contact form.",
    challenge:
      "The room lived on Whop and socials. New traders could not see the desk, the book, or the Sunday huddle on one page — so they bounced before they joined.",
    solution:
      "We shipped a dark, mint-accent site: live ticker, countdown to the next huddle, three-step join flow, room features, sample alerts, membership cards, FAQ, and a contact form.",
    image: "/projects/frames/selfish-01.jpg",
    scan: "/projects/selfish-trader.jpg",
    sections: [
      "/projects/frames/selfish-01.jpg",
      "/projects/frames/selfish-02.jpg",
      "/projects/frames/selfish-03.jpg",
      "/projects/frames/selfish-04.jpg",
      "/projects/frames/selfish-05.jpg",
      "/projects/frames/selfish-more-01.jpg",
      "/projects/frames/selfish-more-02.jpg",
      "/projects/frames/selfish-more-03.jpg",
    ],
    results: [
      { metric: "4.9★", label: "Whop Rating" },
      { metric: "74", label: "Traders in Room" },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    clientName: "Selfish Trader",
    duration: "6 weeks",
    year: "2026",
    liveUrl: "https://selfishtrader.com",
  },
  {
    id: "20",
    slug: "foxygenerators",
    title: "Foxy Generators",
    category: "Web Development",
    industry: "AI / Creative Tools",
    services: ["Web Design", "Development"],
    description:
      "AI image, video, and audio studio — tools, gallery, and a path from first visit to Launch App.",
    fullDescription:
      "We designed and built Foxygenerators.com. The site takes a visitor from the hero through the tool set, a three-step generate flow, the gallery, and Launch App.",
    challenge:
      "Most AI tool sites dump a waitlist and a feature list. Creators could not see the tools, start a generate, or get into the app from one page.",
    solution:
      "We shipped a dark, gradient-accent product site: hero with a clear Launch App path, tool cards, describe-generate-export steps, and a gallery.",
    image: "/projects/frames/foxy-01.jpg",
    scan: "/projects/foxygenerators.jpg?v=3",
    sections: [
      "/projects/frames/foxy-01.jpg",
      "/projects/frames/foxy-02.jpg",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    clientName: "Foxy Generators",
    duration: "4 weeks",
    year: "2026",
    liveUrl: "https://foxygenerators.com",
  },
  {
    id: "17",
    slug: "medicare",
    title: "Medicare+",
    category: "Web Design",
    industry: "Healthcare",
    services: ["Web Design", "UI/UX"],
    description:
      "Healthcare landing page — services, doctors, and a path from first visit to a booked appointment.",
    fullDescription:
      "We designed a calm, high-trust site for a healthcare brand: hero with a clear offer, partner proof, service cards, and a consultation form.",
    challenge:
      "Most clinic sites look like a directory. Patients could not tell who they would see, what was offered, or how to book.",
    solution:
      "We designed a light, photographic system: soft color, doctor portraits, service cards, and a persistent book-an-appointment path.",
    image: "/projects/frames/medicare-01.jpg",
    scan: "/projects/medicare.jpg",
    sections: [
      "/projects/frames/medicare-01.jpg",
      "/projects/frames/medicare-02.jpg",
    ],
    technologies: ["Figma", "Next.js", "TypeScript", "Tailwind CSS"],
    clientName: "Medicare+",
    duration: "5 weeks",
    year: "2026",
  },
  {
    id: "15",
    slug: "htlpv",
    title: "Htlpv",
    category: "UI/UX Design",
    industry: "Travel / Hospitality",
    services: ["UI/UX", "Web Design"],
    description:
      "Hotel booking platform — destinations, stay search, and a path from first visit to a booked stay.",
    fullDescription:
      "We designed a travel and hotel booking site for Htlpv. The page opens on a stay-search hero, then moves through popular destinations, a featured city, and a booking path.",
    challenge:
      "Most hotel sites dump filters and inventory. Travelers could not see the destination, compare stays, or start a booking without a long form.",
    solution:
      "We designed a destination-first system: full-bleed hotel photography, a booking card in the hero, destination cards, and a featured stay section.",
    image: "/projects/frames/htlpv-01.jpg?v=2",
    scan: "/projects/htlpv.jpg?v=2",
    sections: ["/projects/htlpv.jpg?v=2"],
    technologies: ["Figma", "Next.js", "TypeScript", "Tailwind CSS"],
    clientName: "Htlpv",
    duration: "5 weeks",
    year: "2026",
  },
  {
    id: "18",
    slug: "mark",
    title: "Mark",
    category: "UI/UX Design",
    industry: "Food / CPG",
    services: ["UI/UX", "Brand"],
    description:
      "Premium meat brand site — cuts, delivery, and a path from first visit to an order.",
    fullDescription:
      "We designed a dark-mode storefront for Mark, a premium meat brand. The page leads with the cut, then a short offer and a search bar for location, class, pickup, and price.",
    challenge:
      "Most butcher sites look like a catalog. Shoppers could not tell the cut, the quality, or how to order without hunting through a generic shop.",
    solution:
      "We designed a product-first system: black ground, a full-bleed cut, a short savory headline, and a bottom search bar that starts the order.",
    image: "/projects/frames/mark-01.jpg?v=2",
    scan: "/projects/mark.jpg?v=2",
    sections: ["/projects/mark.jpg?v=2"],
    technologies: ["Figma", "Next.js", "TypeScript", "Tailwind CSS"],
    clientName: "Mark",
    duration: "4 weeks",
    year: "2026",
  },
  {
    id: "19",
    slug: "yogabnv",
    title: "Yogabnv",
    category: "UI/UX Design",
    industry: "Wellness / Fitness",
    services: ["UI/UX", "Web Design"],
    description:
      "Yoga studio site — classes, programs, and a path from first visit to a booked session.",
    fullDescription:
      "We designed a studio site for Yogabnv. The page opens on a class-first hero, then moves through benefits, programs, a three-step start, and a contact path.",
    challenge:
      "Most studio sites look like a brochure. Visitors could not see class types, hours, or how to start without calling.",
    solution:
      "We designed a calm, forest-green system: full-bleed practice photography, a clear start CTA, program cards, and a simple three-step join flow.",
    image: "/projects/frames/yogabnv-01.jpg?v=2",
    scan: "/projects/yogabnv.jpg?v=2",
    sections: ["/projects/yogabnv.jpg?v=2"],
    technologies: ["Figma", "Next.js", "TypeScript", "Tailwind CSS"],
    clientName: "Yogabnv",
    duration: "4 weeks",
    year: "2026",
  },
  {
    id: "14",
    slug: "novyra",
    title: "Novyra",
    category: "UI/UX Design",
    industry: "CPG / Beverage",
    services: ["UI/UX", "Brand"],
    description:
      "Sparkling-drink landing page — beach photography, flavor shop, and a path from first sip to cart.",
    fullDescription:
      "We designed a conversion-focused landing page for Novyra, a natural sparkling beverage brand. The page opens on lifestyle photography and a clear offer, then moves through brand story, flavor collection, and reviews.",
    challenge:
      "Most drink brands look like a mood board. Visitors could not tell the flavors apart, find a price, or buy without hunting through a generic shop.",
    solution:
      "We designed a summer-first system: full-bleed beach photography, bold wordmark, orange CTAs, flavor cards with price, and a review strip.",
    image: "/projects/frames/novyra-01.jpg",
    scan: "/projects/novyra.jpg",
    sections: [
      "/projects/frames/novyra-01.jpg",
      "/projects/frames/novyra-02.jpg",
    ],
    technologies: ["Figma", "Next.js", "TypeScript", "Tailwind CSS"],
    clientName: "Novyra",
    duration: "4 weeks",
    year: "2026",
  },
  {
    id: "13",
    slug: "redstate",
    title: "RedState",
    category: "UI/UX Design",
    industry: "Real Estate",
    services: ["UI/UX", "Web Design"],
    description:
      "Real estate template — listings, city guides, and quote flow designed to turn browsers into viewings.",
    fullDescription:
      "We designed a conversion-focused real estate site for RedState. The homepage leads with a clear offer, listing volume, and a quote CTA, then moves into ready-property stats, partner proof, and city exploration.",
    challenge:
      "Most property sites bury inventory behind filters. Buyers could not scan listings, compare homes, or request a quote without a long form.",
    solution:
      "We designed a high-trust listing system: navy-and-orange brand, hero with listing count, popular listing cards, and orange CTAs so someone can request a viewing without calling.",
    image: "/projects/frames/redstate-01.jpg",
    scan: "/projects/real-estate.jpg",
    sections: [
      "/projects/frames/redstate-01.jpg",
      "/projects/frames/redstate-02.jpg",
    ],
    technologies: ["Figma", "Next.js", "TypeScript", "Tailwind CSS"],
    clientName: "RedState",
    duration: "5 weeks",
    year: "2026",
  },
  {
    id: "12",
    slug: "evergreen-clean",
    title: "Evergreen Clean",
    category: "UI/UX Design",
    industry: "Home Services",
    services: ["UI/UX", "Web Design"],
    description:
      "Home-cleaning service website — booking, trust, and service pages designed to turn visitors into booked jobs.",
    fullDescription:
      "We designed a conversion-focused website for a professional home cleaning service. The layout leads with a clear offer, social proof, and a one-tap booking path.",
    challenge:
      "Most cleaning companies look interchangeable online. The old brochure site buried pricing and booking.",
    solution:
      "We designed a high-trust landing system: hero with rating and CTA, feature bar, arched photography, FAQ accordion, and a persistent book-a-cleaner strip.",
    image: "/projects/frames/evergreen-01.jpg",
    scan: "/projects/cleaning-service.jpg",
    sections: [
      "/projects/frames/evergreen-01.jpg",
      "/projects/frames/evergreen-02.jpg",
    ],
    technologies: ["Figma", "Next.js", "TypeScript", "Tailwind CSS"],
    clientName: "Evergreen Clean",
    duration: "4 weeks",
    year: "2026",
  },
  {
    id: "1",
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    category: "Web Development",
    industry: "Retail",
    services: ["Development", "UI/UX"],
    description:
      "Complete redesign and development of an e-commerce platform with focus on conversion.",
    fullDescription:
      "We redesigned and developed a modern e-commerce platform for a retail client — faster checkout, clearer merchandising, and a mobile-first architecture.",
    challenge:
      "The existing website was outdated and slow. Mobile users struggled with checkout.",
    solution:
      "We built a Next.js storefront with a streamlined checkout, real-time inventory, and Stripe payments.",
    image: "/projects/frames/ecom-01.jpg",
    scan: "/projects/project-1.jpg",
    sections: [
      "/projects/frames/ecom-01.jpg",
      "/projects/frames/ecom-02.jpg",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
    clientName: "Retail client",
    duration: "8 weeks",
    year: "2024",
  },
  {
    id: "2",
    slug: "saas-dashboard",
    title: "SaaS Dashboard",
    category: "Web Development",
    industry: "SaaS / Analytics",
    services: ["UI/UX", "Development"],
    description:
      "Dashboard interface for a B2B analytics platform — real-time charts and a layout users can rearrange.",
    fullDescription:
      "We designed and developed an analytics dashboard with real-time visualization, customizable widgets, and a clearer information hierarchy.",
    challenge:
      "Key metrics were buried in complex menus, so feature adoption stayed low.",
    solution:
      "We rebuilt the dashboard around the metrics that matter first, with interactive charts and a customizable layout.",
    image: "/projects/frames/saas-01.jpg",
    scan: "/projects/project-2.jpg",
    sections: [
      "/projects/frames/saas-01.jpg",
      "/projects/frames/saas-02.jpg",
    ],
    technologies: ["React", "D3.js", "Framer Motion", "Node.js"],
    clientName: "SaaS client",
    duration: "10 weeks",
    year: "2024",
  },
  {
    id: "3",
    slug: "fintech-application",
    title: "Fintech Application",
    category: "Web Development",
    industry: "Finance",
    services: ["Development", "UI/UX"],
    description:
      "Secure fintech web application with payment integration and real-time transaction tracking.",
    fullDescription:
      "We built a financial web application for managing money, sending payments, and tracking transactions without sacrificing clarity.",
    challenge:
      "The product needed to handle sensitive data while staying simple on every device.",
    solution:
      "We shipped a secure web app with strong authentication, real-time tracking, and a calm, readable interface.",
    image: "/projects/frames/fintech-01.jpg",
    scan: "/projects/project-3.jpg",
    sections: [
      "/projects/frames/fintech-01.jpg",
      "/projects/frames/fintech-02.jpg",
    ],
    technologies: ["React", "Node.js", "Plaid API", "AWS"],
    clientName: "Fintech client",
    duration: "12 weeks",
    year: "2024",
  },
  {
    id: "4",
    slug: "event-booking-app",
    title: "Event Booking App",
    category: "App Development",
    industry: "Events",
    services: ["App Design", "Development"],
    description:
      "Cross-platform app for discovering, booking, and managing events with real-time updates.",
    fullDescription:
      "We designed and built a mobile app for discovering local events, booking tickets, and keeping a calendar in one place.",
    challenge:
      "Existing tools were fragmented — discovery, tickets, and calendar lived in different apps.",
    solution:
      "We built a React Native app with filters, live availability, payments, favorites, and a calendar view.",
    image: "/project-4.jpg",
    scan: "/projects/project-4.jpg",
    format: "app",
    sections: ["/project-4.jpg"],
    technologies: ["React Native", "Firebase", "Stripe", "Node.js"],
    clientName: "Events client",
    duration: "14 weeks",
    year: "2024",
  },
  {
    id: "5",
    slug: "real-estate-app",
    title: "Real Estate App",
    category: "App Development",
    industry: "Real Estate",
    services: ["App Design", "UI/UX"],
    description:
      "Luxury property app for browsing listings, calculating mortgages, and booking viewings.",
    fullDescription:
      "We designed a real estate mobile app for browsing premium listings, running mortgage numbers, and booking viewings.",
    challenge:
      "Buyers were jumping between listing sites, calculators, and agents’ calendars.",
    solution:
      "We designed a single flow: filters, listing detail, mortgage guide, favorites, and instant viewing requests.",
    image: "/project-5.jpg",
    scan: "/projects/project-5.jpg",
    format: "app",
    sections: ["/project-5.jpg"],
    technologies: ["React Native", "Firebase", "Stripe", "Google Maps API"],
    clientName: "Property client",
    duration: "12 weeks",
    year: "2024",
  },
  {
    id: "6",
    slug: "grocery-app",
    title: "Grocery App",
    category: "App Development",
    industry: "Grocery / Delivery",
    services: ["App Design", "UI/UX"],
    description:
      "Fresh grocery delivery app with combo picks, category browsing, and fast checkout.",
    fullDescription:
      "We designed a grocery delivery app around categories, combo picks, and a short path to checkout.",
    challenge:
      "Shoppers needed produce browsing that felt fast, not like a warehouse catalog.",
    solution:
      "We designed category-first navigation, daily deals, a simple cart, and delivery tracking.",
    image: "/project-6.jpg",
    scan: "/projects/project-6.jpg",
    format: "app",
    sections: ["/project-6.jpg"],
    technologies: ["React Native", "Node.js", "MongoDB", "Stripe"],
    clientName: "Grocery client",
    duration: "10 weeks",
    year: "2024",
  },
  {
    id: "7",
    slug: "furniture-store",
    title: "Furniture Store",
    category: "UI/UX Design",
    industry: "Furniture",
    services: ["UI/UX", "Brand"],
    description:
      "E-commerce website design for a furniture brand — large product imagery and a quiet layout.",
    fullDescription:
      "We designed an e-commerce site that lets the furniture lead: large photography, warm accents, and a simple path through the collection.",
    challenge:
      "The brand needed a site that felt like a showroom, not a generic shop template.",
    solution:
      "We designed large product frames, clean typography, and navigation that keeps the collection in view.",
    image: "/project-7.jpg",
    scan: "/projects/project-7.jpg",
    sections: ["/project-7.jpg"],
    technologies: ["Figma", "Adobe XD", "Prototyping"],
    clientName: "Furniture client",
    duration: "5 weeks",
    year: "2024",
  },
  {
    id: "8",
    slug: "furniture-app-ui",
    title: "Furniture App UI",
    category: "UI/UX Design",
    industry: "Furniture",
    services: ["UI/UX", "App Design"],
    description:
      "Mobile shopping UI for furniture — category filters, deals, and product detail.",
    fullDescription:
      "We designed a furniture shopping app with a sage-green system, product browsing, and a calm checkout.",
    challenge:
      "The client wanted a mobile experience that felt closer to a showroom visit.",
    solution:
      "We designed soft color, photography-led cards, category navigation, and a short checkout.",
    image: "/project-8.jpg",
    scan: "/projects/project-8.jpg",
    format: "app",
    sections: ["/project-8.jpg"],
    technologies: ["Figma", "Prototyping", "User Research"],
    clientName: "Interior client",
    duration: "5 weeks",
    year: "2024",
  },
  {
    id: "9",
    slug: "podcast-player-ui",
    title: "Podcast Player UI",
    category: "UI/UX Design",
    industry: "Audio / Media",
    services: ["UI/UX", "App Design"],
    description:
      "Podcast player interface with a dark theme, waveform, and episode navigation.",
    fullDescription:
      "We designed a podcast player around the listening session: waveform, playback, queue, and episode list.",
    challenge:
      "The listening experience was getting lost behind extra chrome and menus.",
    solution:
      "We designed a dark interface that keeps playback, queue, and episodes one tap apart.",
    image: "/project-9.jpg",
    scan: "/projects/project-9.jpg",
    format: "app",
    sections: ["/project-9.jpg"],
    technologies: ["Figma", "Prototyping", "Animation"],
    clientName: "Audio client",
    duration: "4 weeks",
    year: "2024",
  },
];

export const selectedWork = SELECTED_WORK_IDS.map(
  (id) => caseStudies.find((study) => study.id === id)
).filter((study): study is CaseStudy => Boolean(study));

export function getStudyBySlug(slug: string) {
  return selectedWork.find((study) => study.slug === slug);
}

export function getAdjacentWork(slug: string) {
  const index = selectedWork.findIndex((study) => study.slug === slug);
  if (index < 0) return { prev: undefined, next: undefined };
  return {
    prev: selectedWork[index === 0 ? selectedWork.length - 1 : index - 1],
    next: selectedWork[index === selectedWork.length - 1 ? 0 : index + 1],
  };
}

export function assetPath(src: string) {
  return src.split("?")[0];
}

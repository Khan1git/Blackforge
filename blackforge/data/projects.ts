import type { Project } from "@/lib/types";
import {
  barExamNewsGallery,
  beltiAiGallery,
  beltiAiStoryReels,
  centralParkNewsGallery,
  crossBayCurrentGallery,
  crossBayNewsGallery,
  zamaCafeGallery,
  howardBeachNewsGallery,
  menuMateGallery,
  projectImages,
  spainCitizenshipGallery,
} from "@/data/visuals";

export const projects: Project[] = [
  {
    slug: "belti-ai",
    index: "02",
    title: "Belti-Ai: a logistics desk you can talk to",
    client: "Belti-Ai / BiltyDesk",
    year: "2026",
    category: "desktop-apps",
    categoryLabel: "Desktop apps",
    sector: "Logistics and freight",
    location: "Pakistan / worldwide",
    image: projectImages.beltiAi,
    gallery: [...beltiAiGallery],
    storyReels: [...beltiAiStoryReels],
    summary:
      "An Electron logistics desk with a tool-calling AI assistant — chat in plain language, confirm writes, and let the agent create memos, dispatches, and lookups for you.",
    challenge:
      "Freight desks drown in repetitive lookups and form entry. Operators want speed without giving an AI unchecked write access to live bilty, memo, and dispatch data.",
    approach:
      "We built Belti-Ai as a local-first Electron app with a supervised Claude agent: typed tools for search and create flows, ConfirmCard before writes, and a chat UI operators already understand. The agent plans; the desk still owns the data.",
    result:
      "Clients can see the loop in seconds: ask → ConfirmCard → Approve → record on Arrivals. The assistant acts inside the product, not beside it.",
    tools: [
      "Electron",
      "React",
      "TypeScript",
      "SQLite",
      "Claude",
      "Vite",
    ],
    services: [
      "Full-stack web development",
      "AI automation and agents",
      "Graphic design",
    ],
    metrics: [
      { value: "Chat", label: "Plain-language ops" },
      { value: "Tools", label: "Real desk actions" },
      { value: "Confirm", label: "Writes stay supervised" },
    ],
    featured: true,
    url: "https://github.com/Khan1git/Belti-Ai",
  },
  {
    slug: "zama-cafe",
    index: "02",
    title: "ZamaCafe: café POS with live KDS",
    client: "ZamaCafe",
    year: "2026",
    category: "desktop-apps",
    categoryLabel: "Desktop apps",
    sector: "Food and hospitality",
    location: "Worldwide",
    image: projectImages.zamaCafe,
    gallery: [...zamaCafeGallery],
    summary:
      "Restaurant POS with product grid, dine-in / takeaway cart, Hold + Place Order, and a Kitchen Display kanban (Waiting → Preparing → Ready → Delivered).",
    challenge:
      "Cafés need counter and kitchen in sync — orders, modifiers, tables, and ticket status — without depending on a fragile cloud hop during rush.",
    approach:
      "Local-first Electron stack: POS (/pos) with CartPanel order types and Place Order, plus KDS Kanban statuses matching the live kitchen board.",
    result:
      "Counter places the ticket; kitchen advances it with Mark as Preparing / Ready / Delivered. Same brown brand tokens as the running desk.",
    tools: ["Electron", "React", "TypeScript", "SQLite", "Node"],
    services: [
      "Full-stack web development",
      "Graphic design",
      "Hardware and IT support",
    ],
    metrics: [
      { value: "POS", label: "Place Order desk" },
      { value: "KDS", label: "Kanban kitchen" },
      { value: "Local", label: "Offline-capable" },
    ],
    featured: true,
  },
  {
    slug: "menumate",
    index: "03",
    title: "MenuMate: a menu-first app for curious eaters",
    client: "MenuMate",
    year: "2026",
    category: "mobile-apps",
    categoryLabel: "Mobile apps",
    sector: "Food and hospitality",
    location: "United States",
    image: projectImages.menumate,
    gallery: [...menuMateGallery],
    summary:
      "A mobile-first menu discovery app for restaurants, dishes, and the places worth coming back to.",
    challenge:
      "Menus are scattered across PDFs, social posts, and delivery apps. Diners cannot see the full picture before they choose a table, and restaurants struggle to keep their menu current. MenuMate needed to make the menu itself the product.",
    approach:
      "We designed and built a mobile-first experience around the menu: dishes, ingredients, prices, restaurant details, saved places, and a feed of people whose taste you trust. The flow stays short: find a place, see the menu, save the dish, make a plan.",
    result:
      "MenuMate launched with 2,400+ menus and 18,000+ saved dishes in its first release. It gives diners a calmer way to decide where to eat and gives restaurants a menu presence that is worth sharing.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    services: [
      "Mobile app development",
      "Full-stack web development",
      "Graphic design",
    ],
    metrics: [
      { value: "2,400+", label: "Menus in the first release" },
      { value: "18k", label: "Dishes saved by the community" },
      { value: "3", label: "Steps from craving to plan" },
    ],
    featured: true,
    url: "https://menu-mate-two.vercel.app/",
  },
  {
    slug: "central-park-news",
    index: "04",
    title: "Central Park News: a daily newsroom for the park",
    client: "Central Park News",
    year: "2026",
    category: "web-development",
    categoryLabel: "Web development",
    sector: "Local news and publishing",
    location: "Manhattan, New York",
    image: projectImages.centralParkNews,
    gallery: [...centralParkNewsGallery],
    summary:
      "A daily newsroom for Central Park: events, wildlife, safety, park operations, and community stories.",
    challenge:
      "Central Park produces a constant stream of events, alerts, and local reporting. Readers need to find what is happening today without fighting a generic news layout. The site had to make the park, not the template, the story.",
    approach:
      "We built the site around the park's rhythm: a lead story, a clear category system, event and weather modules, an archive, search, and a Friday briefing. The editorial hierarchy stays obvious on a phone, which is where most readers arrive.",
    result:
      "Central Park News now publishes daily park reporting, event updates, and a Friday briefing from one consistent, easy-to-scan site.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    services: [
      "Full-stack web development",
      "SEO and AEO",
      "Content creation",
    ],
    metrics: [
      { value: "10", label: "Topic sections" },
      { value: "Daily", label: "Publishing cadence" },
      { value: "1", label: "Friday briefing" },
    ],
    featured: true,
    url: "https://www.centralpark.news/",
  },
  {
    slug: "cross-bay-current",
    index: "05",
    title: "Cross Bay Current: real-time local reporting",
    client: "Cross Bay Current",
    year: "2026",
    category: "web-development",
    categoryLabel: "Web development",
    sector: "Local news and publishing",
    location: "Queens, New York",
    image: projectImages.crossBayCurrent,
    gallery: [...crossBayCurrentGallery],
    summary:
      "Real-time local reporting for the Cross Bay corridor, built for alerts, transit, and community updates.",
    challenge:
      "Local news moves in bursts: weather alerts, transit closures, public-safety updates, and community meetings. The site needed to surface the latest item without burying the archive.",
    approach:
      "We built a category-led platform with a prominent lead story, alert and weather slots, a clean archive, search, and a Friday newsletter. The layout prioritises recency and scannability, so a reader can catch up in a minute.",
    result:
      "Cross Bay Current now covers Howard Beach, Ozone Park, and the Cross Bay corridor with a fast, consistent publishing workflow.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    services: [
      "Full-stack web development",
      "SEO and AEO",
      "Content creation",
    ],
    metrics: [
      { value: "09", label: "News categories" },
      { value: "Daily", label: "Local updates" },
      { value: "1", label: "Friday briefing" },
    ],
    featured: true,
    url: "https://www.crossbaycurrent.com/",
  },
  {
    slug: "cross-bay-news",
    index: "06",
    title: "Cross Bay News: a local paper for the bay",
    client: "Cross Bay News",
    year: "2026",
    category: "web-development",
    categoryLabel: "Web development",
    sector: "Local news and publishing",
    location: "Queens, New York",
    image: projectImages.crossBayNews,
    gallery: [...crossBayNewsGallery],
    summary:
      "A local paper for Broad Channel, Rockaway, and Howard Beach, with daily reporting and a Friday briefing.",
    challenge:
      "The Cross Bay area has distinct neighborhoods and a shared set of concerns: transit, flooding, local business, and community board decisions. The site needed to serve both without becoming a generic city news page.",
    approach:
      "We built a second local title on a shared publishing system: category pages, a lead story, weather and tide alerts, a newsletter, and a searchable archive. Each neighborhood keeps its own voice while the newsroom runs one workflow.",
    result:
      "Cross Bay News publishes daily local reporting and a Friday briefing for Broad Channel, Rockaway, and Howard Beach.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    services: ["Full-stack web development", "SEO and AEO"],
    metrics: [
      { value: "10", label: "Topic sections" },
      { value: "Daily", label: "Publishing cadence" },
      { value: "1", label: "Shared newsroom system" },
    ],
    featured: false,
    url: "https://www.crossbay.news/",
  },
  {
    slug: "bar-exam-news",
    index: "07",
    title: "Bar Exam News: a specialist legal newsroom",
    client: "Bar Exam News",
    year: "2026",
    category: "web-development",
    categoryLabel: "Web development",
    sector: "Legal education and publishing",
    location: "United States",
    image: projectImages.barExamNews,
    gallery: [...barExamNewsGallery],
    summary:
      "A specialist newsroom for bar exam policy, results, deadlines, and the NextGen Bar Exam.",
    challenge:
      "Bar exam news is time-sensitive and detail-heavy. Candidates need deadlines, state-by-state changes, and results without wading through generic legal coverage.",
    approach:
      "We built a specialist platform with exam-date and score modules, state categories, a NextGen Bar Exam section, search, and a weekly briefing. The information architecture keeps deadlines and policy changes easy to find.",
    result:
      "Bar Exam News now publishes daily exam policy and result updates for candidates and legal educators.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    services: [
      "Full-stack web development",
      "SEO and AEO",
      "Content creation",
    ],
    metrics: [
      { value: "06", label: "Core exam sections" },
      { value: "2027", label: "Exam cycle covered" },
      { value: "1", label: "Weekly briefing" },
    ],
    featured: false,
    url: "https://www.barexam.news/",
  },
  {
    slug: "howard-beach-news",
    index: "08",
    title: "Howard Beach News: hyperlocal reporting at the shoreline",
    client: "Howard Beach News",
    year: "2026",
    category: "web-development",
    categoryLabel: "Web development",
    sector: "Local news and publishing",
    location: "Queens, New York",
    image: projectImages.howardBeachNews,
    gallery: [...howardBeachNewsGallery],
    summary:
      "Hyperlocal reporting for Howard Beach, Lindenwood, and Hamilton Beach.",
    challenge:
      "A coastal neighborhood needs weather, flood, transit, school, and public-safety information in one place, without the noise of a citywide news site.",
    approach:
      "We built a neighborhood-first platform with a lead story, weather and flood alerts, category sections, a community calendar, search, and a Friday newsletter. The design is fast, readable, and built for a daily habit.",
    result:
      "Howard Beach News now publishes daily local reporting and a Friday briefing for the neighborhood.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    services: ["Full-stack web development", "SEO and AEO"],
    metrics: [
      { value: "10", label: "Local sections" },
      { value: "Daily", label: "Publishing cadence" },
      { value: "1", label: "Neighborhood briefing" },
    ],
    featured: false,
    url: "https://www.howardbeach.news/",
  },
  {
    slug: "spain-citizenship-2027",
    index: "01",
    title: "Spain citizenship 2027: offline CCSE study on your phone",
    client: "Spain citizenship 2027",
    year: "2026",
    category: "mobile-apps",
    categoryLabel: "Mobile apps",
    sector: "Education",
    location: "Spain / worldwide",
    image: projectImages.spainCitizenship2027,
    gallery: [...spainCitizenshipGallery],
    summary:
      "A free, offline-first Android app for CCSE citizenship exam prep — lessons, practice, mocks, and progress in Spanish and English.",
    challenge:
      "Candidates need structured study for the Spanish citizenship (CCSE) exam without accounts, subscriptions, or constant connectivity. The product had to feel calm and focused on a phone, stay honest about not being an official government tool, and ship as a free Play Store app.",
    approach:
      "We built an Expo / React Native app with local-only progress, bilingual UI (ES/EN), lessons, practice modes, timed mocks, glossary and flashcards, and optional daily reminders. Store listing assets, privacy policy, and release packaging were prepared for Google Play.",
    result:
      "Spain citizenship 2027 is production-ready for Android: guest study flow, offline content, and Play Store assets in place for public release.",
    tools: [
      "Expo",
      "React Native",
      "TypeScript",
      "Expo Router",
      "EAS Build",
      "Supabase",
    ],
    services: [
      "Mobile app development",
      "Graphic design",
      "Full-stack web development",
    ],
    metrics: [
      { value: "ES/EN", label: "App languages" },
      { value: "Offline", label: "Study after install" },
      { value: "Free", label: "No subscriptions" },
    ],
    featured: true,
    url: "https://github.com/Khan1git/Spain-citizenship-2027",
  },
];

/** Home / featured order — Spain citizenship leads as the flagship product. */
const featuredOrder = [
  "spain-citizenship-2027",
  "belti-ai",
  "zama-cafe",
  "menumate",
  "central-park-news",
  "cross-bay-current",
] as const;

export const featuredProjects = featuredOrder
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => Boolean(project));

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export const projectCategories = Array.from(
  new Map(projects.map((project) => [project.category, project.categoryLabel])),
).map(([slug, label]) => ({ slug, label }));

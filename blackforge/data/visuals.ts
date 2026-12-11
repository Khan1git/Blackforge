// Temporary editorial photography for marketing bands only.
const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

export const visuals = {
  hero: unsplash("photo-1485871981521-5b1fd3805eee", 2200),
  cta: unsplash("photo-1521737604893-d14cc237f11d", 2200),
  services: {
    cybersecurity: unsplash("photo-1550751827-4bd374c3f58b", 1200),
    ai: unsplash("photo-1677442136019-21780ecad995", 1200),
  },
};

/** Project card covers — local UI SVGs (or Spain phone shots). */
export const projectImages = {
  menumate: "/projects/menumate/cover.svg",
  centralParkNews: "/projects/central-park-news/cover.svg",
  crossBayCurrent: "/projects/cross-bay-current/cover.svg",
  crossBayNews: "/projects/cross-bay-news/cover.svg",
  barExamNews: "/projects/bar-exam-news/cover.svg",
  howardBeachNews: "/projects/howard-beach-news/cover.svg",
  spainCitizenship2027: "/projects/spain-citizenship-2027/home.jpg",
  beltiAi: "/projects/belti-ai/cover.svg",
  floCafe: "/projects/flo-cafe/cover.svg",
};

export const spainCitizenshipGallery = [
  "/projects/spain-citizenship-2027/home.jpg",
  "/projects/spain-citizenship-2027/study.jpg",
  "/projects/spain-citizenship-2027/practice.jpg",
  "/projects/spain-citizenship-2027/progress.jpg",
  "/projects/spain-citizenship-2027/settings.png",
] as const;

/** UI frames from Belti-Ai Plan HTML + live React (ArrivalsTable, NewArrival, ConfirmCard). */
export const beltiAiGallery = [
  "/projects/belti-ai/cover.svg",
  "/projects/belti-ai/new-arrival.svg",
  "/projects/belti-ai/arrivals.svg",
  "/projects/belti-ai/ai-chat-demo.svg",
  "/projects/belti-ai/ai-integration-demo.svg",
] as const;

export const beltiAiStoryReels = [
  {
    title: "Chat → Approve → Arrivals",
    caption:
      "Ask Claude to create a Lahore arrival (20 bilties · karya 300). ConfirmCard shows the real create_arrival summary + Details JSON with Reject / Approve. After Approve, Arrivals lists A-0249.",
    src: "/projects/belti-ai/ai-chat-demo.svg",
  },
  {
    title: "How AI is wired",
    caption:
      "Mapped from the app: AiChatWindow → Claude agent → tools (arrivals, memos, dispatches, bookings) → decide() → local SQLite.",
    src: "/projects/belti-ai/ai-integration-demo.svg",
  },
] as const;

export const floCafeGallery = [
  "/projects/flo-cafe/cover.svg",
  "/projects/flo-cafe/kds.svg",
] as const;

export const menuMateGallery = [
  "/projects/menumate/cover.svg",
  "/projects/menumate/app-flow.svg",
] as const;

export const centralParkNewsGallery = [
  "/projects/central-park-news/cover.svg",
  "/projects/central-park-news/article.svg",
] as const;

export const crossBayCurrentGallery = [
  "/projects/cross-bay-current/cover.svg",
  "/projects/cross-bay-current/article.svg",
] as const;

export const crossBayNewsGallery = [
  "/projects/cross-bay-news/cover.svg",
  "/projects/cross-bay-news/article.svg",
] as const;

export const barExamNewsGallery = [
  "/projects/bar-exam-news/cover.svg",
  "/projects/bar-exam-news/article.svg",
] as const;

export const howardBeachNewsGallery = [
  "/projects/howard-beach-news/cover.svg",
  "/projects/howard-beach-news/article.svg",
] as const;

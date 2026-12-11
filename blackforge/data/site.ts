import type { SiteConfig, Stat } from "@/lib/types";

export const site: SiteConfig = {
  name: "BlackForge",
  tagline: "Innovate. Build. Secure.",
  description:
    "BlackForge is an independent IT and digital agency working worldwide. We build, secure, automate, and support the systems that businesses depend on.",
  url: "https://blackforge.agency",
  email: "blackforgetechologiess@gmail.com",
  // Digits only, including country code, with no plus sign or spaces.
  whatsapp: "923476530339",
  responseTime: "one business day",
  founded: 2019,
  nav: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/projects" },
    { label: "Reviews", href: "/reviews" },
    { label: "Process", href: "/process" },
    { label: "Team", href: "/team" },
    { label: "Journal", href: "/blog" },
  ],
  // Leave href empty for links that are not live yet; they are filtered out.
  socials: [
    { label: "LinkedIn", href: "" },
    { label: "GitHub", href: "" },
    { label: "X", href: "" },
  ],
};

export const stats: Stat[] = [
  { value: "07", label: "Selected projects" },
  { value: "09", label: "Disciplines in house" },
  { value: "05", label: "News platforms live" },
  { value: "01", label: "Business-day reply" },
];

export const homeServicesIntro =
  "Six core disciplines on the home page. The full list runs to nine.";

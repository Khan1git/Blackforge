import fs from "node:fs";
import path from "node:path";

const root = path.resolve("public/projects");

const brands = [
  {
    dir: "central-park-news",
    name: "Central Park News",
    accent: "#2F6B4F",
    soft: "#E7F0EA",
    tag: "NYC PARK & COMMUNITY",
    lead: "Service Academies Host Drone Competition in Central Park",
    cats: ["Park Events", "Sports", "Safety", "Wildlife", "Arts", "Visitor Guide"],
    side: ["Weather 50°F", "Hours 6 a.m.–1 a.m.", "Davis Center open"],
    stories: [
      ["Safety & Crime", "Central Park Commander Honors Father's Legacy"],
      ["Park Operations", "Harlem Meer Flood Reduction Project"],
      ["Park Events", "Wreath Interpretations Exhibit Opens"],
    ],
  },
  {
    dir: "cross-bay-current",
    name: "Cross Bay Current",
    accent: "#0B6E8A",
    soft: "#E5F3F7",
    tag: "QUEENS · REAL-TIME LOCAL",
    lead: "Transit alert: Cross Bay corridor updates for tonight",
    cats: ["Transit", "Weather", "Safety", "Schools", "Business", "Community"],
    side: ["Alert: wind advisory", "A train delays", "Community board Tue"],
    stories: [
      ["Transit", "Ozone Park station weekend work"],
      ["Weather", "Shoreline flood watch"],
      ["Community", "Howard Beach meeting tonight"],
    ],
  },
  {
    dir: "cross-bay-news",
    name: "Cross Bay News",
    accent: "#1B3A5F",
    soft: "#E8EEF5",
    tag: "BROAD CHANNEL · ROCKAWAY · HOWARD BEACH",
    lead: "Friday briefing: bay neighborhoods in one paper",
    cats: ["Local", "Transit", "Flood", "Business", "Schools", "Board"],
    side: ["Tide high 7:42pm", "Ferry on time", "School calendar"],
    stories: [
      ["Flood", "Rockaway drainage update"],
      ["Business", "Broad Channel storefronts"],
      ["Transit", "Bridge traffic this weekend"],
    ],
  },
  {
    dir: "bar-exam-news",
    name: "Bar Exam News",
    accent: "#1A2744",
    soft: "#EEF1F6",
    gold: "#C4A35A",
    tag: "LEGAL EDUCATION · NEXTGEN BAR",
    lead: "2027 exam cycle: deadlines, scores, and NextGen updates",
    cats: ["Deadlines", "Results", "NextGen", "States", "Policy", "Briefing"],
    side: ["Next exam window", "Score release map", "Weekly briefing"],
    stories: [
      ["Policy", "UBE jurisdiction changes"],
      ["Results", "Score release calendar"],
      ["NextGen", "Practice module guidance"],
    ],
  },
  {
    dir: "howard-beach-news",
    name: "Howard Beach News",
    accent: "#1E5F8A",
    soft: "#E6F1F7",
    tag: "HOWARD BEACH · LINDENWOOD · HAMILTON BEACH",
    lead: "Shoreline briefing: weather, transit, and neighborhood news",
    cats: ["Weather", "Transit", "Schools", "Safety", "Flood", "Calendar"],
    side: ["Flood gate status", "A train status", "Friday newsletter"],
    stories: [
      ["Weather", "Near-record December warmth"],
      ["Schools", "Local board agenda"],
      ["Safety", "Weekend patrol notes"],
    ],
  },
];

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function newsHome(b) {
  const accent = b.accent;
  const soft = b.soft;
  const gold = b.gold || accent;
  const cats = b.cats
    .map(
      (c, i) =>
        `<text x="${70 + i * 150}" y="118" fill="#444444" font-family="Segoe UI,sans-serif" font-size="13">${esc(c)}</text>`,
    )
    .join("");
  const side = b.side
    .map(
      (s, i) =>
        `<rect x="40" y="${200 + i * 48}" width="280" height="40" rx="8" fill="${soft}"/><text x="56" y="${225 + i * 48}" fill="${accent}" font-family="Segoe UI,sans-serif" font-size="13" font-weight="600">${esc(s)}</text>`,
    )
    .join("");
  const stories = b.stories
    .map(
      (s, i) => `
      <rect x="700" y="${200 + i * 110}" width="500" height="96" rx="10" fill="#FFFFFF" stroke="#E5E7EB"/>
      <text x="720" y="${230 + i * 110}" fill="${accent}" font-family="Segoe UI,sans-serif" font-size="12" font-weight="600">${esc(s[0])}</text>
      <text x="720" y="${258 + i * 110}" fill="#111827" font-family="Georgia,serif" font-size="18" font-weight="700">${esc(s[1])}</text>
      <text x="720" y="${282 + i * 110}" fill="#6B7280" font-family="Segoe UI,sans-serif" font-size="12">Continue reading →</text>`,
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="${esc(b.name)} homepage UI">
  <rect width="1280" height="720" fill="#F8FAFC"/>
  <rect width="1280" height="64" fill="#FFFFFF"/>
  <text x="40" y="42" fill="#111827" font-family="Georgia,serif" font-size="26" font-weight="700">${esc(b.name)}</text>
  <text x="1240" y="40" text-anchor="end" fill="#6B7280" font-family="Segoe UI,sans-serif" font-size="12" letter-spacing="1">${esc(b.tag)}</text>
  <line x1="0" y1="64" x2="1280" y2="64" stroke="#E5E7EB"/>
  <rect y="64" width="1280" height="40" fill="#FFFFFF"/>
  ${cats}
  <line x1="0" y1="104" x2="1280" y2="104" stroke="#E5E7EB"/>

  <text x="40" y="150" fill="${accent}" font-family="Segoe UI,sans-serif" font-size="12" font-weight="700" letter-spacing="1.5">TODAY'S TOP STORY</text>
  <rect x="40" y="170" width="620" height="320" rx="12" fill="#FFFFFF" stroke="#E5E7EB"/>
  <rect x="40" y="170" width="620" height="150" rx="12" fill="${soft}"/>
  <rect x="40" y="300" width="620" height="20" fill="${soft}"/>
  <text x="64" y="360" fill="#111827" font-family="Georgia,serif" font-size="28" font-weight="700">${esc(b.lead)}</text>
  <text x="64" y="396" fill="#6B7280" font-family="Segoe UI,sans-serif" font-size="14">The Short Version · live local reporting</text>
  <rect x="64" y="430" width="160" height="36" rx="8" fill="${accent}"/>
  <text x="144" y="453" text-anchor="middle" fill="#FFFFFF" font-family="Segoe UI,sans-serif" font-size="13" font-weight="600">Continue Reading</text>

  <text x="700" y="150" fill="#111827" font-family="Segoe UI,sans-serif" font-size="14" font-weight="700">More Stories</text>
  ${stories}

  <text x="40" y="530" fill="#111827" font-family="Segoe UI,sans-serif" font-size="14" font-weight="700">At a glance</text>
  ${side}

  <rect x="360" y="540" width="520" height="140" rx="12" fill="${accent}"/>
  <text x="390" y="590" fill="#FFFFFF" font-family="Georgia,serif" font-size="24" font-weight="700">Friday Briefing</text>
  <text x="390" y="622" fill="#E5E7EB" font-family="Segoe UI,sans-serif" font-size="14">Local updates in your inbox every Friday.</text>
  <rect x="390" y="640" width="220" height="24" rx="6" fill="#FFFFFF" opacity="0.9"/>
  <rect x="620" y="638" width="100" height="28" rx="6" fill="${gold}"/>
  <text x="670" y="657" text-anchor="middle" fill="#FFFFFF" font-family="Segoe UI,sans-serif" font-size="12" font-weight="700">Subscribe</text>
</svg>`;
}

function newsArticle(b) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="${esc(b.name)} article UI">
  <rect width="1280" height="720" fill="#FFFFFF"/>
  <text x="80" y="48" fill="#111827" font-family="Georgia,serif" font-size="20" font-weight="700">${esc(b.name)}</text>
  <line x1="80" y1="70" x2="1200" y2="70" stroke="#E5E7EB"/>
  <text x="80" y="110" fill="${b.accent}" font-family="Segoe UI,sans-serif" font-size="12" font-weight="700" letter-spacing="1.5">${esc(b.stories[0][0].toUpperCase())}</text>
  <text x="80" y="160" fill="#111827" font-family="Georgia,serif" font-size="36" font-weight="700">${esc(b.lead)}</text>
  <text x="80" y="200" fill="#6B7280" font-family="Segoe UI,sans-serif" font-size="14">By newsroom · December 2026 · 4 min read</text>
  <rect x="80" y="230" width="760" height="280" rx="12" fill="${b.soft}"/>
  <text x="110" y="290" fill="#111827" font-family="Georgia,serif" font-size="22" font-weight="700">The Short Version</text>
  <text x="110" y="330" fill="#374151" font-family="Segoe UI,sans-serif" font-size="16">A scannable summary sits above the full report so readers</text>
  <text x="110" y="358" fill="#374151" font-family="Segoe UI,sans-serif" font-size="16">can catch the facts fast on a phone — then keep reading.</text>
  <text x="110" y="400" fill="#374151" font-family="Segoe UI,sans-serif" font-size="16">Category rails, search, archive, and Friday briefing share</text>
  <text x="110" y="428" fill="#374151" font-family="Segoe UI,sans-serif" font-size="16">one publishing system across the local news network.</text>
  <rect x="900" y="230" width="280" height="320" rx="12" fill="#F8FAFC" stroke="#E5E7EB"/>
  <text x="920" y="270" fill="#111827" font-family="Segoe UI,sans-serif" font-size="14" font-weight="700">Related</text>
  ${b.stories
    .map(
      (s, i) =>
        `<text x="920" y="${320 + i * 70}" fill="${b.accent}" font-family="Segoe UI,sans-serif" font-size="12">${esc(s[0])}</text>
         <text x="920" y="${344 + i * 70}" fill="#111827" font-family="Georgia,serif" font-size="15" font-weight="700">${esc(s[1])}</text>`,
    )
    .join("")}
</svg>`;
}

for (const b of brands) {
  const dir = path.join(root, b.dir);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "cover.svg"), newsHome(b));
  fs.writeFileSync(path.join(dir, "article.svg"), newsArticle(b));
  console.log("wrote", b.dir);
}

// ZamaCafe POS + KDS from app tokens (#3C241B)
const floCover = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800" role="img" aria-label="ZamaCafe POS UI">
  <rect width="1280" height="800" fill="#F7F4F1"/>
  <rect width="220" height="800" fill="#3C241B"/>
  <text x="28" y="48" fill="#F3EBE4" font-family="Segoe UI,sans-serif" font-size="18" font-weight="700">ZamaCafe</text>
  <g fill="#F3EBE4" font-family="Segoe UI,sans-serif" font-size="13">
    <rect x="16" y="80" width="188" height="40" rx="8" fill="#F3EBE4"/><text x="36" y="105" fill="#3C241B" font-weight="700">POS</text>
    <text x="36" y="160">Orders</text>
    <text x="36" y="200">Tables</text>
    <text x="36" y="240">KDS</text>
    <text x="36" y="280">Products</text>
    <text x="36" y="320">Customers</text>
    <text x="36" y="360">Settings</text>
  </g>
  <text x="250" y="48" fill="#3C241B" font-family="Segoe UI,sans-serif" font-size="22" font-weight="700">Point of Sale</text>
  <text x="250" y="74" fill="#7A6558" font-family="Segoe UI,sans-serif" font-size="13">Offline · SQLite · Counter 1</text>
  <g>
    ${["Latte", "Flat white", "Cappuccino", "Espresso", "Croissant", "Bagel", "Tea", "Juice"]
      .map((n, i) => {
        const x = 250 + (i % 4) * 170;
        const y = 110 + Math.floor(i / 4) * 150;
        return `<rect x="${x}" y="${y}" width="155" height="130" rx="12" fill="#FFFFFF" stroke="#E6D9CF"/><text x="${x + 20}" y="${y + 70}" fill="#3C241B" font-family="Segoe UI,sans-serif" font-size="15" font-weight="600">${n}</text><text x="${x + 20}" y="${y + 96}" fill="#7A6558" font-family="IBM Plex Mono,monospace" font-size="13">Rs. ${(i + 2) * 150}</text>`;
      })
      .join("")}
  </g>
  <rect x="940" y="100" width="300" height="620" rx="14" fill="#FFFFFF" stroke="#E6D9CF"/>
  <text x="960" y="140" fill="#3C241B" font-family="Segoe UI,sans-serif" font-size="16" font-weight="700">Current order</text>
  <text x="960" y="190" fill="#3C241B" font-family="Segoe UI,sans-serif" font-size="14">2× Latte</text>
  <text x="1180" y="190" text-anchor="end" fill="#3C241B" font-family="IBM Plex Mono,monospace" font-size="14">600</text>
  <text x="960" y="230" fill="#3C241B" font-family="Segoe UI,sans-serif" font-size="14">1× Flat white</text>
  <text x="1180" y="230" text-anchor="end" fill="#3C241B" font-family="IBM Plex Mono,monospace" font-size="14">350</text>
  <line x1="960" y1="270" x2="1220" y2="270" stroke="#E6D9CF"/>
  <text x="960" y="310" fill="#7A6558" font-family="Segoe UI,sans-serif" font-size="13">Subtotal</text>
  <text x="1180" y="310" text-anchor="end" fill="#3C241B" font-family="IBM Plex Mono,monospace" font-size="14" font-weight="700">950</text>
  <rect x="960" y="360" width="260" height="48" rx="10" fill="#3C241B"/>
  <text x="1090" y="390" text-anchor="middle" fill="#F3EBE4" font-family="Segoe UI,sans-serif" font-size="15" font-weight="700">Charge</text>
  <rect x="960" y="424" width="120" height="40" rx="8" fill="#F3EBE4"/><text x="1020" y="450" text-anchor="middle" fill="#3C241B" font-size="13" font-family="Segoe UI,sans-serif">Hold</text>
  <rect x="1100" y="424" width="120" height="40" rx="8" fill="#F3EBE4"/><text x="1160" y="450" text-anchor="middle" fill="#3C241B" font-size="13" font-family="Segoe UI,sans-serif">Send KDS</text>
</svg>`;

const floKds = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="ZamaCafe KDS UI">
  <rect width="1280" height="720" fill="#1A1410"/>
  <text x="40" y="48" fill="#F3EBE4" font-family="Segoe UI,sans-serif" font-size="22" font-weight="700">Kitchen Display</text>
  <text x="40" y="76" fill="#A89080" font-family="Segoe UI,sans-serif" font-size="13">Station · Hot bar · Live tickets</text>
  ${[
    ["#1842", "2× Latte · 1× Flat white", "NEW", "#10B981"],
    ["#1841", "1× Cappuccino · croissant", "PREP", "#F59E0B"],
    ["#1840", "Espresso · bagel", "READY", "#3B82F6"],
    ["#1839", "Tea · juice", "NEW", "#10B981"],
  ]
    .map((t, i) => {
      const x = 40 + (i % 4) * 300;
      const y = 120;
      return `<rect x="${x}" y="${y}" width="280" height="220" rx="14" fill="#2A201A" stroke="#3C241B"/>
      <text x="${x + 20}" y="${y + 40}" fill="#F3EBE4" font-family="IBM Plex Mono,monospace" font-size="18" font-weight="700">${t[0]}</text>
      <rect x="${x + 180}" y="${y + 22}" width="70" height="24" rx="12" fill="${t[3]}"/><text x="${x + 215}" y="${y + 39}" text-anchor="middle" fill="#04110A" font-size="11" font-weight="700" font-family="Segoe UI,sans-serif">${t[2]}</text>
      <text x="${x + 20}" y="${y + 90}" fill="#E6D9CF" font-family="Segoe UI,sans-serif" font-size="15">${t[1]}</text>
      <rect x="${x + 20}" y="${y + 160}" width="240" height="36" rx="8" fill="#3C241B"/><text x="${x + 140}" y="${y + 183}" text-anchor="middle" fill="#F3EBE4" font-family="Segoe UI,sans-serif" font-size="13">Bump</text>`;
    })
    .join("")}
</svg>`;

fs.mkdirSync(path.join(root, "zama-cafe"), { recursive: true });
fs.writeFileSync(path.join(root, "zama-cafe/cover.svg"), floCover);
fs.writeFileSync(path.join(root, "zama-cafe/kds.svg"), floKds);
console.log("wrote zama-cafe");

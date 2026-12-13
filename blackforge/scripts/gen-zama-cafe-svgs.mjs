/**
 * ZamaCafe portfolio SVGs traced from real FloCafe/NestCafe UI
 * (POS + KDS Kanban showcase posters + en.json labels).
 * Brand label in portfolio: ZamaCafe (user rename).
 */
import { writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outBf = join(here, "../public/projects/zama-cafe");
const outArif = join(here, "../../../ArifRahman/public/projects/zama-cafe");
mkdirSync(outBf, { recursive: true });
mkdirSync(outArif, { recursive: true });

const F = "ui-sans-serif, system-ui, sans-serif";
const M = "ui-monospace, SFMono-Regular, monospace";

/** Cover = POS (/pos) — light sidebar, product grid, cart with Place Order */
const cover = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" role="img" aria-label="ZamaCafe POS">
  <rect width="1440" height="900" fill="#F4F4F5"/>

  <!-- Sidebar (light, matches real app) -->
  <rect width="240" height="900" fill="#FAFAFA" stroke="#E4E4E7"/>
  <circle cx="36" cy="40" r="14" fill="#3C241B"/>
  <text x="36" y="45" text-anchor="middle" fill="#F3EBE4" font-family="${F}" font-size="12" font-weight="700">Z</text>
  <text x="60" y="45" fill="#18181B" font-family="${F}" font-size="15" font-weight="700">ZamaCafe</text>

  <!-- Nav -->
  <rect x="12" y="78" width="216" height="40" rx="8" fill="#F3EBE4"/>
  <text x="52" y="103" fill="#3C241B" font-family="${F}" font-size="14" font-weight="600">POS</text>
  <g fill="#52525B" font-family="${F}" font-size="14">
    <text x="52" y="155">Dashboard</text>
    <text x="52" y="195">Orders</text>
    <text x="52" y="235">WhatsApp</text>
    <text x="52" y="275">Products</text>
    <text x="52" y="315">Inventory</text>
    <text x="52" y="355">Expenses</text>
    <text x="52" y="395">Tables</text>
    <text x="52" y="435">KDS</text>
    <text x="52" y="475">Customers</text>
    <text x="52" y="515">Staff</text>
    <text x="52" y="555">Settings</text>
  </g>
  <text x="28" y="860" fill="#71717A" font-family="${F}" font-size="12">Cashier</text>
  <text x="28" y="880" fill="#18181B" font-family="${F}" font-size="13" font-weight="600">Solan</text>

  <!-- Top bar -->
  <rect x="240" y="0" width="1200" height="64" fill="#FFFFFF" stroke="#E4E4E7"/>
  <rect x="260" y="16" width="280" height="36" rx="8" fill="#FFFFFF" stroke="#E4E4E7"/>
  <text x="274" y="39" fill="#A1A1AA" font-family="${F}" font-size="13">Search by phone or name…</text>
  <rect x="560" y="16" width="140" height="36" rx="8" fill="#FFFFFF" stroke="#E4E4E7"/>
  <text x="630" y="39" text-anchor="middle" fill="#3F3F46" font-family="${F}" font-size="13">Select Table</text>
  <rect x="1180" y="16" width="120" height="36" rx="8" fill="#FFFFFF" stroke="#E4E4E7"/>
  <text x="1240" y="39" text-anchor="middle" fill="#3F3F46" font-family="${F}" font-size="13">Open shift</text>
  <rect x="1310" y="16" width="110" height="36" rx="8" fill="#FFFFFF" stroke="#E4E4E7"/>
  <text x="1365" y="39" text-anchor="middle" fill="#3F3F46" font-family="${F}" font-size="13">Printer</text>

  <!-- Product area -->
  <rect x="260" y="84" width="560" height="40" rx="8" fill="#FFFFFF" stroke="#E4E4E7"/>
  <text x="276" y="109" fill="#A1A1AA" font-family="${F}" font-size="14">Search products… [/]</text>

  <!-- Category chips -->
  <rect x="260" y="136" width="48" height="30" rx="15" fill="#3C241B"/>
  <text x="284" y="156" text-anchor="middle" fill="#F3EBE4" font-family="${F}" font-size="12" font-weight="600">All</text>
  <rect x="318" y="136" width="130" height="30" rx="15" fill="#FFFFFF" stroke="#E4E4E7"/>
  <text x="383" y="156" text-anchor="middle" fill="#3F3F46" font-family="${F}" font-size="12">Hot &amp; Iced Coffee</text>
  <rect x="458" y="136" width="110" height="30" rx="15" fill="#FFFFFF" stroke="#E4E4E7"/>
  <text x="513" y="156" text-anchor="middle" fill="#3F3F46" font-family="${F}" font-size="12">Artisan Bakery</text>
  <rect x="578" y="136" width="110" height="30" rx="15" fill="#FFFFFF" stroke="#E4E4E7"/>
  <text x="633" y="156" text-anchor="middle" fill="#3F3F46" font-family="${F}" font-size="12">All-Day Brunch</text>

  <!-- Product cards (3×2) -->
  ${[
    ["Vanilla Bean Latte", "$4.75", "#E8DFD6"],
    ["Flat White", "$4.25", "#D9CFC4"],
    ["Nitro Cold Brew", "$5.00", "#C9B8A6"],
    ["Almond Croissant", "$4.25", "#EFE6DC"],
    ["Blueberry Scone", "$3.75", "#E2D5C8"],
    ["Avocado Toast", "$9.50", "#D5E5D0"],
  ]
    .map(([name, price, fill], i) => {
      const x = 260 + (i % 3) * 220;
      const y = 184 + Math.floor(i / 3) * 280;
      return `
  <rect x="${x}" y="${y}" width="208" height="260" rx="12" fill="#FFFFFF" stroke="#E4E4E7"/>
  <rect x="${x + 12}" y="${y + 12}" width="184" height="140" rx="10" fill="${fill}"/>
  <text x="${x + 16}" y="${y + 180}" fill="#18181B" font-family="${F}" font-size="15" font-weight="600">${name}</text>
  <text x="${x + 16}" y="${y + 208}" fill="#3C241B" font-family="${F}" font-size="15" font-weight="700">${price}</text>`;
    })
    .join("")}

  <!-- Cart panel md:w-80 -->
  <rect x="1100" y="64" width="320" height="836" fill="#FFFFFF" stroke="#E4E4E7"/>

  <!-- Order type tabs -->
  <rect x="1116" y="84" width="72" height="32" rx="8" fill="#3C241B"/>
  <text x="1152" y="105" text-anchor="middle" fill="#F3EBE4" font-family="${F}" font-size="12" font-weight="600">Dine in</text>
  <rect x="1194" y="84" width="72" height="32" rx="8" fill="#F4F4F5"/>
  <text x="1230" y="105" text-anchor="middle" fill="#52525B" font-family="${F}" font-size="12">Takeaway</text>
  <rect x="1272" y="84" width="64" height="32" rx="8" fill="#F4F4F5"/>
  <text x="1304" y="105" text-anchor="middle" fill="#52525B" font-family="${F}" font-size="12">Delivery</text>
  <rect x="1342" y="84" width="58" height="32" rx="8" fill="#F4F4F5"/>
  <text x="1371" y="105" text-anchor="middle" fill="#52525B" font-family="${F}" font-size="12">Online</text>

  <!-- Pax -->
  <text x="1116" y="150" fill="#71717A" font-family="${F}" font-size="12">Pax</text>
  <rect x="1320" y="132" width="28" height="28" rx="6" fill="#F4F4F5" stroke="#E4E4E7"/>
  <text x="1334" y="151" text-anchor="middle" fill="#18181B" font-size="14">−</text>
  <text x="1364" y="151" text-anchor="middle" fill="#18181B" font-family="${M}" font-size="14">2</text>
  <rect x="1380" y="132" width="28" height="28" rx="6" fill="#F4F4F5" stroke="#E4E4E7"/>
  <text x="1394" y="151" text-anchor="middle" fill="#18181B" font-size="14">+</text>

  <!-- Line items -->
  <rect x="1116" y="180" width="288" height="88" rx="10" fill="#FAFAFA" stroke="#E4E4E7"/>
  <text x="1132" y="208" fill="#18181B" font-family="${F}" font-size="14" font-weight="600">Vanilla Bean Latte</text>
  <text x="1132" y="230" fill="#71717A" font-family="${F}" font-size="12">+ Sugar ×2</text>
  <text x="1132" y="252" fill="#3C241B" font-family="${F}" font-size="13" font-weight="600">$4.75</text>
  <text x="1370" y="230" text-anchor="middle" fill="#18181B" font-family="${M}" font-size="13">1</text>

  <rect x="1116" y="280" width="288" height="88" rx="10" fill="#FAFAFA" stroke="#E4E4E7"/>
  <text x="1132" y="308" fill="#18181B" font-family="${F}" font-size="14" font-weight="600">Almond Croissant</text>
  <text x="1132" y="330" fill="#71717A" font-family="${F}" font-size="12">no onions</text>
  <text x="1132" y="352" fill="#3C241B" font-family="${F}" font-size="13" font-weight="600">$4.25</text>
  <text x="1370" y="330" text-anchor="middle" fill="#18181B" font-family="${M}" font-size="13">1</text>

  <text x="1116" y="410" fill="#A1A1AA" font-family="${F}" font-size="13">+ Order notes (optional)</text>

  <text x="1116" y="780" fill="#71717A" font-family="${F}" font-size="13">Items 2</text>
  <text x="1116" y="808" fill="#71717A" font-family="${F}" font-size="13">Subtotal</text>
  <text x="1404" y="808" text-anchor="end" fill="#18181B" font-family="${F}" font-size="16" font-weight="700">$9.00</text>

  <rect x="1116" y="830" width="88" height="44" rx="8" fill="#FFFFFF" stroke="#E4E4E7"/>
  <text x="1160" y="857" text-anchor="middle" fill="#18181B" font-family="${F}" font-size="14" font-weight="600">Hold</text>
  <rect x="1214" y="830" width="190" height="44" rx="8" fill="#3C241B"/>
  <text x="1309" y="857" text-anchor="middle" fill="#F3EBE4" font-family="${F}" font-size="14" font-weight="700">Place Order</text>
</svg>`;

/** KDS Kanban — Waiting / Preparing / Ready / Delivered */
const kds = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 820" role="img" aria-label="ZamaCafe Kitchen Display Kanban">
  <rect width="1440" height="820" fill="#F4F4F5"/>

  <!-- Header -->
  <text x="40" y="48" fill="#18181B" font-family="${F}" font-size="24" font-weight="700">Kitchen Display</text>
  <text x="40" y="74" fill="#71717A" font-family="${F}" font-size="13">ZamaCafe · Chef station</text>

  <circle cx="1180" cy="44" r="5" fill="#00CC61"/>
  <text x="1194" y="49" fill="#3F3F46" font-family="${F}" font-size="13">Live</text>
  <rect x="1240" y="28" width="56" height="32" rx="8" fill="#FFFFFF" stroke="#E4E4E7"/>
  <text x="1268" y="49" text-anchor="middle" fill="#52525B" font-family="${F}" font-size="13">Tabs</text>
  <rect x="1302" y="28" width="78" height="32" rx="8" fill="#3C241B"/>
  <text x="1341" y="49" text-anchor="middle" fill="#F3EBE4" font-family="${F}" font-size="13" font-weight="600">Kanban</text>

  <!-- Columns -->
  ${[
    {
      title: "Waiting",
      count: "1",
      dot: "#F59E0B",
      x: 32,
      cards: [
        {
          id: "#ORD-20261012-0002",
          meta: "Dine In · 00:16",
          lines: ["1× Almond Croissant", "1× Nitro Cold Brew"],
        },
      ],
    },
    {
      title: "Preparing",
      count: "1",
      dot: "#3B82F6",
      x: 380,
      cards: [
        {
          id: "#ORD-20261012-0003",
          meta: "Takeaway · 00:09",
          lines: ["2× Flat White", "1× Blueberry Scone"],
        },
      ],
    },
    {
      title: "Ready",
      count: "1",
      dot: "#15803D",
      x: 728,
      cards: [
        {
          id: "#ORD-20261012-0004",
          meta: "Dine In · Table T1 · 00:04",
          lines: ["1× Vanilla Bean Latte"],
        },
      ],
    },
    {
      title: "Delivered",
      count: "1",
      dot: "#7C3AED",
      x: 1076,
      cards: [
        {
          id: "#ORD-20261012-0001",
          meta: "Dine In · Table T2 · 00:25",
          lines: ["2× Nitro Cold Brew", "1× Avocado Toast"],
        },
      ],
    },
  ]
    .map((col) => {
      const cards = col.cards
        .map((card, ci) => {
          const y = 140 + ci * 220;
          const lines = card.lines
            .map(
              (line, li) =>
                `<rect x="${col.x + 16}" y="${y + 78 + li * 44}" width="280" height="36" rx="8" fill="#F4F4F5"/>
          <text x="${col.x + 28}" y="${y + 101 + li * 44}" fill="#18181B" font-family="${F}" font-size="14">${line}</text>`,
            )
            .join("");
          return `
  <rect x="${col.x}" y="${y}" width="312" height="200" rx="12" fill="#FFFFFF" stroke="#E4E4E7"/>
  <text x="${col.x + 16}" y="${y + 32}" fill="#18181B" font-family="${M}" font-size="14" font-weight="700">${card.id}</text>
  <text x="${col.x + 16}" y="${y + 58}" fill="#71717A" font-family="${F}" font-size="12">${card.meta}</text>
  ${lines}
  <text x="${col.x + 16}" y="${y + 186}" fill="#3C241B" font-family="${F}" font-size="12" font-weight="600">Mark as ${col.title === "Waiting" ? "Preparing" : col.title === "Preparing" ? "Ready" : col.title === "Ready" ? "Delivered" : "—"}</text>`;
        })
        .join("");
      return `
  <circle cx="${col.x + 10}" cy="108" r="5" fill="${col.dot}"/>
  <text x="${col.x + 24}" y="113" fill="#18181B" font-family="${F}" font-size="15" font-weight="600">${col.title}</text>
  <text x="${col.x + 280}" y="113" fill="#71717A" font-family="${M}" font-size="14">${col.count}</text>
  ${cards}`;
    })
    .join("")}
</svg>`;

writeFileSync(join(outBf, "cover.svg"), cover);
writeFileSync(join(outBf, "kds.svg"), kds);
writeFileSync(join(outArif, "cover.svg"), cover);
writeFileSync(join(outArif, "kds.svg"), kds);
console.log("Wrote ZamaCafe POS + KDS SVGs →", outBf, "and", outArif);

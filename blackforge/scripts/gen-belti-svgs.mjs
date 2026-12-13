/**
 * Generate Belti Desk portfolio SVGs from live BiltyDesk UI copy/layout.
 * Layout is clipped and column-aligned so nothing overflows panels.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "../public/projects/belti-ai");
mkdirSync(outDir, { recursive: true });

const F = "'IBM Plex Sans', 'Segoe UI', sans-serif";
const M = "'IBM Plex Mono', Consolas, monospace";

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/** Two-line rail labels so 62px width never overflows */
function navLabel(x, y, line1, line2, fill) {
  if (line2) {
    return `<text x="${x}" y="${y}" text-anchor="middle" fill="${fill}" font-family="${F}" font-size="9">
      <tspan x="${x}" dy="0">${esc(line1)}</tspan>
      <tspan x="${x}" dy="11">${esc(line2)}</tspan>
    </text>`;
  }
  return `<text x="${x}" y="${y + 6}" text-anchor="middle" fill="${fill}" font-family="${F}" font-size="9">${esc(line1)}</text>`;
}

function chrome({ title, activeNav }) {
  // [id, y, line1, line2?]
  const nav = [
    ["dashboard", 74, "Dashboard"],
    ["new-arrival", 132, "New", "Arrival"],
    ["arrivals", 190, "Arrivals"],
    ["new-memo", 248, "New", "Memo"],
    ["memos", 306, "Memos"],
    ["new-dispatch", 364, "New", "Dispatch"],
    ["dispatches", 422, "Dispatches"],
    ["booking", 480, "Booking"],
  ];

  const navItems = nav
    .map(([id, y, a, b]) => {
      const on = id === activeNav;
      const fill = on ? "#0B5E48" : "#444B57";
      return `
      ${on ? `<rect x="5" y="${y}" width="62" height="52" rx="8" fill="#D9F0E8"/>` : ""}
      ${navLabel(36, y + 28, a, b, fill)}`;
    })
    .join("");

  return `
  <rect width="1280" height="800" fill="#F4F5F7"/>
  <rect width="1280" height="36" fill="#E6E8EC"/>
  <text x="14" y="23" fill="#1A1D23" font-family="${F}" font-size="12" font-weight="600">BiltyDesk  ·  ${esc(title)}</text>
  <g fill="none" stroke="#444B57" stroke-width="1.6" stroke-linecap="round">
    <path d="M1186 18h14"/><rect x="1212" y="11" width="12" height="12"/><path d="M1244 11l12 12M1256 11l-12 12"/>
  </g>
  <rect y="36" width="1280" height="28" fill="#EEF0F3" stroke="#D9DCE2"/>
  <g fill="#444B57" font-family="${F}" font-size="12">
    <text x="14" y="54">File</text><text x="52" y="54">Edit</text><text x="92" y="54">View</text>
    <text x="138" y="54">Reports</text><text x="198" y="54">Tools</text><text x="246" y="54">Help</text>
  </g>
  <rect y="64" width="72" height="710" fill="#FFFFFF" stroke="#D9DCE2"/>
  ${navItems}
  <rect x="5" y="640" width="62" height="52" rx="8" fill="#D9F0E8"/>
  <g fill="none" stroke="#0B5E48" stroke-width="1.6"><path d="M24 656h20a6 6 0 010 12H28l-6 5v-5a8 8 0 01-4-7 8 8 0 016-5z"/></g>
  <text x="36" y="682" text-anchor="middle" fill="#0B5E48" font-family="${F}" font-size="9">AI Chat</text>
  <text x="36" y="730" text-anchor="middle" fill="#444B57" font-family="${F}" font-size="9">Settings</text>
  <rect y="774" width="1280" height="26" fill="#1A1D23"/>
  <g fill="#D8DBE0" font-family="${F}" font-size="11.5">
    <text x="14" y="791">Database saved</text>
    <text x="160" y="791">Backup: today 09:12</text>
    <text x="320" y="791">v1.0.0</text>
  </g>`;
}

const planRows = [
  ["A-0248", "B-10231…", "29-11-2026", "TRK-4821", "Karachi", "5", "64", "41,500", "Not memoed", "#FCEFD2", "#6B4300"],
  ["A-0247", "B-10220…", "29-11-2026", "TRK-5530", "Lahore", "7", "88", "52,000", "Not memoed", "#FCEFD2", "#6B4300"],
  ["A-0246", "B-10210…", "29-11-2026", "TRK-3317", "Multan", "4", "41", "26,500", "Not memoed", "#FCEFD2", "#6B4300"],
  ["A-0245", "B-10190…", "28-11-2026", "TRK-4821", "Karachi", "9", "112", "68,000", "Partial", "#E2E8FB", "#27348B"],
  ["A-0244", "B-10180…", "28-11-2026", "TRK-6102", "Rawalpindi", "5", "57", "33,500", "All memoed", "#D9F0E8", "#0B5E48"],
  ["A-0243", "B-10170…", "27-11-2026", "TRK-5530", "Lahore", "6", "73", "44,000", "All memoed", "#D9F0E8", "#0B5E48"],
];

const aiRow = [
  "A-0249",
  "B-10250…",
  "29-11-2026",
  "TRK-5530",
  "Lahore",
  "20",
  "20",
  "6,000",
  "Not memoed",
  "#FCEFD2",
  "#6B4300",
];

/** Fixed arrivals columns — all content stays inside x=100..1260 */
const ARR = {
  panelX: 100,
  panelW: 1160,
  // column left edges
  check: 114,
  id: 140,
  bilty: 208,
  date: 300,
  truck: 392,
  from: 488,
  bilties: 590,
  qty: 648,
  karaya: 702,
  memo: 790,
  actions: 980,
};

function arrivalsPane({ includeAiRow, highlightAi }) {
  const rows = (includeAiRow ? [aiRow, ...planRows] : planRows).slice(0, 6);
  const headerY = 262;

  const head = `
    <text x="${ARR.id}" y="${headerY}" fill="#444B57" font-family="${F}" font-size="10" font-weight="600" letter-spacing="0.04em">ID</text>
    <text x="${ARR.bilty}" y="${headerY}" fill="#444B57" font-family="${F}" font-size="10" font-weight="600" letter-spacing="0.04em">BILTY NO</text>
    <text x="${ARR.date}" y="${headerY}" fill="#444B57" font-family="${F}" font-size="10" font-weight="600" letter-spacing="0.04em">DATE ▼</text>
    <text x="${ARR.truck}" y="${headerY}" fill="#444B57" font-family="${F}" font-size="10" font-weight="600" letter-spacing="0.04em">TRUCK</text>
    <text x="${ARR.from}" y="${headerY}" fill="#444B57" font-family="${F}" font-size="10" font-weight="600" letter-spacing="0.04em">FROM</text>
    <text x="${ARR.bilties}" y="${headerY}" fill="#444B57" font-family="${F}" font-size="10" font-weight="600" letter-spacing="0.04em">BILTIES</text>
    <text x="${ARR.qty}" y="${headerY}" fill="#444B57" font-family="${F}" font-size="10" font-weight="600" letter-spacing="0.04em">QTY</text>
    <text x="${ARR.karaya}" y="${headerY}" fill="#444B57" font-family="${F}" font-size="10" font-weight="600" letter-spacing="0.04em">KARAYA</text>
    <text x="${ARR.memo}" y="${headerY}" fill="#444B57" font-family="${F}" font-size="10" font-weight="600" letter-spacing="0.04em">MEMO STATUS</text>`;

  const body = rows
    .map((r, i) => {
      const y = 292 + i * 36;
      const isAi = includeAiRow && i === 0;
      const bg =
        isAi && highlightAi
          ? `<rect x="${ARR.panelX}" y="${y - 24}" width="${ARR.panelW}" height="36" fill="#D9F0E8"/>`
          : "";
      const pillW = r[8].length > 10 ? 92 : 84;
      return `${bg}
      <rect x="${ARR.check}" y="${y - 10}" width="13" height="13" fill="#fff" stroke="#C5C9D1"/>
      <text x="${ARR.id}" y="${y}" fill="#5F6672" font-family="${M}" font-size="11">${r[0]}</text>
      <text x="${ARR.bilty}" y="${y}" fill="#1A1D23" font-family="${M}" font-size="11" font-weight="600">${r[1]}</text>
      <text x="${ARR.date}" y="${y}" fill="#1A1D23" font-family="${F}" font-size="11">${r[2]}</text>
      <text x="${ARR.truck}" y="${y}" fill="#1A1D23" font-family="${M}" font-size="11" font-weight="600">${r[3]}</text>
      <text x="${ARR.from}" y="${y}" fill="#1A1D23" font-family="${F}" font-size="11">${r[4]}</text>
      <text x="${ARR.bilties}" y="${y}" fill="#1A1D23" font-family="${M}" font-size="11">${r[5]}</text>
      <text x="${ARR.qty}" y="${y}" fill="#1A1D23" font-family="${M}" font-size="11">${r[6]}</text>
      <text x="${ARR.karaya}" y="${y}" fill="#1A1D23" font-family="${M}" font-size="11">${r[7]}</text>
      <rect x="${ARR.memo}" y="${y - 12}" width="${pillW}" height="18" rx="99" fill="${r[9]}"/>
      <text x="${ARR.memo + 8}" y="${y}" fill="${r[10]}" font-family="${F}" font-size="10" font-weight="600">${r[8]}</text>
      <text x="${ARR.actions}" y="${y}" fill="#0B5E48" font-family="${F}" font-size="11" font-weight="600">View</text>
      <text x="${ARR.actions + 48}" y="${y}" fill="#0B5E48" font-family="${F}" font-size="11" font-weight="600">Edit</text>
      <text x="${ARR.actions + 92}" y="${y}" fill="#8A1C1C" font-family="${F}" font-size="11" font-weight="600">Delete</text>
      <path d="M${ARR.panelX} ${y + 12}h${ARR.panelW}" stroke="#E6E8EC"/>`;
    })
    .join("\n");

  const showing = includeAiRow
    ? "Showing 1–6 of 249 arrivals  ·  0 selected"
    : "Showing 1–6 of 248 arrivals  ·  0 selected";

  return `
  <text x="100" y="98" fill="#1A1D23" font-family="${F}" font-size="20" font-weight="600">Arrivals</text>
  <rect x="990" y="76" width="118" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="1049" y="98" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="12" font-weight="600">Export Excel</text>
  <rect x="1118" y="76" width="142" height="34" rx="5" fill="#0F7B5F"/>
  <text x="1189" y="98" text-anchor="middle" fill="#fff" font-family="${F}" font-size="12" font-weight="600">New arrival</text>

  <!-- filters panel -->
  <rect x="100" y="122" width="1160" height="96" rx="7" fill="#fff" stroke="#D9DCE2"/>
  <rect x="114" y="134" width="720" height="32" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="126" y="154" fill="#5F6672" font-family="${F}" font-size="12">Search truck, location, bilty, owner… (F2)</text>
  <rect x="850" y="134" width="88" height="32" rx="5" fill="#1A1D23"/>
  <text x="894" y="154" text-anchor="middle" fill="#fff" font-family="${F}" font-size="11" font-weight="600">Arrivals</text>
  <rect x="938" y="134" width="100" height="32" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="988" y="154" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="11" font-weight="600">All bilties</text>
  <text x="1060" y="154" fill="#0B5E48" font-family="${F}" font-size="11" font-weight="600">Clear filters</text>

  <g fill="#444B57" font-family="${F}" font-size="10.5">
    <text x="114" y="186">From location</text>
    <text x="280" y="186">Truck</text>
    <text x="430" y="186">Date from</text>
    <text x="580" y="186">Date to</text>
    <text x="730" y="186">Memo status</text>
  </g>
  <rect x="114" y="192" width="150" height="28" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="124" y="210" fill="#1A1D23" font-family="${F}" font-size="11">All locations</text>
  <rect x="280" y="192" width="134" height="28" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="290" y="210" fill="#1A1D23" font-family="${F}" font-size="11">All trucks</text>
  <rect x="430" y="192" width="134" height="28" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="440" y="210" fill="#1A1D23" font-family="${M}" font-size="11">01-11-2026</text>
  <rect x="580" y="192" width="134" height="28" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="590" y="210" fill="#1A1D23" font-family="${M}" font-size="11">29-11-2026</text>
  <rect x="730" y="192" width="120" height="28" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="740" y="210" fill="#1A1D23" font-family="${F}" font-size="11">Any</text>
  <rect x="870" y="194" width="58" height="24" rx="99" fill="#E6E8EC"/>
  <text x="899" y="210" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="10" font-weight="600">Today</text>
  <rect x="936" y="194" width="78" height="24" rx="99" fill="#E6E8EC"/>
  <text x="975" y="210" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="10" font-weight="600">This week</text>
  <rect x="1022" y="194" width="88" height="24" rx="99" fill="#D9F0E8"/>
  <text x="1066" y="210" text-anchor="middle" fill="#0B5E48" font-family="${F}" font-size="10" font-weight="600">This month</text>

  <!-- table -->
  <rect x="100" y="232" width="1160" height="480" rx="7" fill="#fff" stroke="#D9DCE2"/>
  <rect x="100" y="232" width="1160" height="40" rx="7" fill="#EEF0F3"/>
  <rect x="100" y="260" width="1160" height="12" fill="#EEF0F3"/>
  ${head}
  <g clip-path="url(#arrivalsRowsClip)">
    ${body}
  </g>
  <text x="114" y="680" fill="#5F6672" font-family="${F}" font-size="12">${showing}</text>
  <rect x="1050" y="662" width="28" height="28" rx="5" fill="#0F7B5F"/>
  <text x="1064" y="681" text-anchor="middle" fill="#fff" font-family="${F}" font-size="11" font-weight="600">1</text>
  <rect x="1084" y="662" width="28" height="28" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="1098" y="681" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="11">2</text>
  <rect x="1118" y="662" width="52" height="28" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="1144" y="681" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="11">Next</text>`;
}

function defsShared() {
  return `
  <defs>
    <clipPath id="arrivalsRowsClip"><rect x="100" y="272" width="1160" height="370"/></clipPath>
    <clipPath id="biltyRowsClip"><rect x="400" y="238" width="860" height="430"/></clipPath>
    <clipPath id="chatBodyClip"><rect x="820" y="122" width="430" height="500"/></clipPath>
  </defs>`;
}

function writeArrivals() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800" role="img" aria-label="BiltyDesk Arrivals list">
${defsShared()}
${chrome({ title: "Arrivals", activeNav: "arrivals" })}
${arrivalsPane({ includeAiRow: false, highlightAi: false })}
</svg>`;
  writeFileSync(join(outDir, "arrivals.svg"), svg);
}

function writeNewArrival() {
  // Columns inside panel x=400..1260 (860px): # | ITEMS | QTY | KARAYA | OWNER | PHONE | actions
  const C = {
    n: 414,
    items: 448,
    qty: 700,
    karaya: 760,
    owner: 860,
    phone: 1040,
    act: 1160,
  };

  const biltyRows = [
    ["1", "Cloth bales", "12", "8,000", "Haji Rehmat", "0300-5550101"],
    ["2", "Steel utensils", "20", "12,500", "Al-Noor Traders", "0312-5550177"],
    ["3", "Mobile accessories", "6", "4,500", "Gul Khan", "0333-5550144"],
    ["4", "Rice bags", "18", "11,000", "Shah Brothers", "0345-5550162"],
    ["5", "Spare parts", "8", "5,500", "Tariq Autos", "0321-5550119"],
    ["6", "Plastic chairs", "30", "9,000", "Mian Furniture", "0300-5550123"],
    ["7", "Tea cartons", "14", "7,500", "Khyber Tea", "0321-5550188"],
    ["8", "Garments", "22", "10,500", "Zeb Garments", "0333-5550155"],
  ];

  const rows = biltyRows
    .map((r, i) => {
      const y = 264 + i * 34;
      return `
      <text x="${C.n}" y="${y}" fill="#5F6672" font-family="${M}" font-size="11">${r[0]}</text>
      <text x="${C.items}" y="${y}" fill="#1A1D23" font-family="${F}" font-size="11">${esc(r[1])}</text>
      <text x="${C.qty}" y="${y}" fill="#1A1D23" font-family="${M}" font-size="11">${r[2]}</text>
      <text x="${C.karaya}" y="${y}" fill="#1A1D23" font-family="${M}" font-size="11">${r[3]}</text>
      <text x="${C.owner}" y="${y}" fill="#1A1D23" font-family="${F}" font-size="11">${esc(r[4])}</text>
      <text x="${C.phone}" y="${y}" fill="#1A1D23" font-family="${M}" font-size="11">${r[5]}</text>
      <text x="${C.act}" y="${y}" fill="#0B5E48" font-family="${F}" font-size="11" font-weight="600">Edit</text>
      <text x="${C.act + 40}" y="${y}" fill="#8A1C1C" font-family="${F}" font-size="11" font-weight="600">Remove</text>
      <path d="M400 ${y + 12}h860" stroke="#E6E8EC"/>`;
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800" role="img" aria-label="BiltyDesk New truck arrival">
${defsShared()}
${chrome({ title: "New Arrival", activeNav: "new-arrival" })}

  <!-- ArrivalSidebar 310px -->
  <rect x="72" y="64" width="310" height="710" fill="#FFFFFF" stroke="#D9DCE2"/>
  <text x="92" y="96" fill="#5F6672" font-family="${F}" font-size="10.5" font-weight="600" letter-spacing="0.09em">TRUCK</text>
  <text x="92" y="126" fill="#444B57" font-family="${F}" font-size="11.5">Truck name / number</text>
  <rect x="92" y="134" width="270" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="102" y="156" fill="#1A1D23" font-family="${F}" font-size="13">TRK-4821</text>
  <text x="92" y="196" fill="#444B57" font-family="${F}" font-size="11.5">Arrival date</text>
  <rect x="92" y="204" width="270" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="102" y="226" fill="#1A1D23" font-family="${M}" font-size="13">2026-11-29</text>
  <text x="92" y="266" fill="#444B57" font-family="${F}" font-size="11.5">Adda Name / Location Name</text>
  <rect x="92" y="274" width="270" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="102" y="296" fill="#1A1D23" font-family="${F}" font-size="13">Karachi</text>
  <text x="92" y="336" fill="#444B57" font-family="${F}" font-size="11.5">Notes (optional)</text>
  <rect x="92" y="344" width="270" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>

  <rect x="92" y="520" width="270" height="100" rx="7" fill="#F4F5F7" stroke="#D9DCE2"/>
  <text x="106" y="548" fill="#1A1D23" font-family="${F}" font-size="13">Bilties</text>
  <text x="346" y="548" text-anchor="end" fill="#1A1D23" font-family="${M}" font-size="13" font-weight="700">18</text>
  <text x="106" y="576" fill="#1A1D23" font-family="${F}" font-size="13">Total quantity</text>
  <text x="346" y="576" text-anchor="end" fill="#1A1D23" font-family="${M}" font-size="13" font-weight="700">263</text>
  <text x="106" y="604" fill="#1A1D23" font-family="${F}" font-size="13">Total karaya</text>
  <text x="346" y="604" text-anchor="end" fill="#1A1D23" font-family="${M}" font-size="13" font-weight="700">Rs. 142,300</text>

  <rect x="92" y="640" width="270" height="44" rx="5" fill="#0F7B5F"/>
  <text x="227" y="667" text-anchor="middle" fill="#fff" font-family="${F}" font-size="14" font-weight="600">Save arrival</text>
  <rect x="92" y="694" width="270" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="227" y="716" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="13" font-weight="600">Clear all</text>

  <!-- Main pane -->
  <text x="410" y="96" fill="#1A1D23" font-family="${F}" font-size="20" font-weight="600">New truck arrival</text>
  <rect x="1060" y="78" width="190" height="26" rx="99" fill="#FCEFD2"/>
  <text x="1155" y="96" text-anchor="middle" fill="#6B4300" font-family="${F}" font-size="11" font-weight="600">Not saved · 18 bilties</text>
  <text x="410" y="122" fill="#5F6672" font-family="${F}" font-size="12">Type in the green row · Enter to move · Ctrl+Enter to add. Nothing is stored until Save.</text>

  <rect x="400" y="138" width="860" height="590" rx="7" fill="#fff" stroke="#D9DCE2"/>
  <rect x="400" y="138" width="860" height="32" fill="#EEF0F3"/>
  <g fill="#444B57" font-family="${F}" font-size="10" font-weight="600" letter-spacing="0.04em">
    <text x="${C.n}" y="158">#</text>
    <text x="${C.items}" y="158">ITEMS</text>
    <text x="${C.qty}" y="158">QTY</text>
    <text x="${C.karaya}" y="158">KARAYA</text>
    <text x="${C.owner}" y="158">OWNER</text>
    <text x="${C.phone}" y="158">PHONE</text>
  </g>

  <!-- green entry row — inputs sized to columns -->
  <rect x="400" y="170" width="860" height="52" fill="#E7F4EF"/>
  <path d="M400 170h860" stroke="#0F7B5F" stroke-width="2"/>
  <path d="M400 222h860" stroke="#BFE3D6"/>
  <text x="${C.n}" y="202" fill="#0B5E48" font-family="${M}" font-size="12" font-weight="600">+</text>
  <rect x="${C.items}" y="182" width="230" height="28" rx="4" fill="#fff" stroke="#C5C9D1"/>
  <text x="${C.items + 8}" y="200" fill="#5F6672" font-family="${F}" font-size="11">Items</text>
  <rect x="${C.qty}" y="182" width="48" height="28" rx="4" fill="#fff" stroke="#C5C9D1"/>
  <text x="${C.qty + 16}" y="200" fill="#5F6672" font-family="${M}" font-size="11">0</text>
  <rect x="${C.karaya}" y="182" width="80" height="28" rx="4" fill="#fff" stroke="#C5C9D1"/>
  <text x="${C.karaya + 32}" y="200" text-anchor="middle" fill="#5F6672" font-family="${M}" font-size="11">0</text>
  <rect x="${C.owner}" y="182" width="160" height="28" rx="4" fill="#fff" stroke="#C5C9D1"/>
  <text x="${C.owner + 8}" y="200" fill="#5F6672" font-family="${F}" font-size="11">Owner name</text>
  <rect x="${C.phone}" y="182" width="118" height="28" rx="4" fill="#fff" stroke="#C5C9D1"/>
  <text x="${C.phone + 8}" y="200" fill="#5F6672" font-family="${M}" font-size="11">03xx-xxxxxxx</text>
  <rect x="1192" y="182" width="52" height="28" rx="5" fill="#0F7B5F"/>
  <text x="1218" y="200" text-anchor="middle" fill="#fff" font-family="${F}" font-size="11" font-weight="600">Add</text>

  <g clip-path="url(#biltyRowsClip)">
    ${rows}
  </g>

  <rect x="400" y="686" width="860" height="42" fill="#E3E7EC"/>
  <path d="M400 686h860" stroke="#1A1D23" stroke-width="2"/>
  <text x="414" y="712" fill="#1A1D23" font-family="${F}" font-size="12" font-weight="600">TOTAL  ·  18 bilties</text>
  <text x="${C.qty}" y="712" fill="#1A1D23" font-family="${M}" font-size="12" font-weight="600">263</text>
  <text x="${C.karaya}" y="712" fill="#1A1D23" font-family="${M}" font-size="12" font-weight="600">142,300</text>
</svg>`;
  writeFileSync(join(outDir, "new-arrival.svg"), svg);
}

function writeAiChatDemo() {
  const DUR = "22s";
  const summaryL1 = "Create arrival on 2026-11-29 — truck";
  const summaryL2 = "TRK-5530 from Lahore, 20 bilty(s), Rs 6,000";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800" role="img" aria-label="BiltyDesk AI: ask, approve create_arrival, see Arrivals row">
${defsShared()}

  <!-- PHASE 1: desk + chat -->
  <g>
    <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.58;0.60;0.97;1" dur="${DUR}" repeatCount="indefinite"/>
    ${chrome({ title: "Arrivals", activeNav: "arrivals" })}
    ${arrivalsPane({ includeAiRow: false, highlightAi: false })}
  </g>

  <!-- PHASE 2: Arrivals with row — chat fully gone -->
  <g opacity="0">
    <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.60;0.62;0.97;1" dur="${DUR}" repeatCount="indefinite"/>
    ${chrome({ title: "Arrivals", activeNav: "arrivals" })}
    ${arrivalsPane({ includeAiRow: true, highlightAi: true })}
    <rect x="100" y="268" width="1160" height="36" fill="none" stroke="#0F7B5F" stroke-width="2.5">
      <animate attributeName="opacity" values="0.35;1;0.35" dur="1.1s" repeatCount="indefinite"/>
    </rect>
    <rect x="460" y="708" width="360" height="28" rx="6" fill="#0F7B5F"/>
    <text x="640" y="727" text-anchor="middle" fill="#fff" font-family="${F}" font-size="12" font-weight="600">A-0249 added · Lahore · 20 bilties</text>
  </g>

  <!-- AI WINDOW — hard hide after approve -->
  <g>
    <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.58;0.60;0.97;1" dur="${DUR}" repeatCount="indefinite"/>
    <rect x="820" y="64" width="430" height="690" rx="14" fill="#FFFFFF" stroke="#C5C9D1" stroke-width="1.5"/>
    <rect x="820" y="64" width="430" height="48" rx="14" fill="#FFFFFF"/>
    <rect x="820" y="96" width="430" height="16" fill="#FFFFFF"/>
    <path d="M820 112h430" stroke="#D9DCE2"/>
    <rect x="836" y="76" width="28" height="28" rx="8" fill="#D9F0E8"/>
    <path d="M844 86h12a4 4 0 010 8h-6l-4 3v-3a5 5 0 01-3-4 5 5 0 014-4z" fill="none" stroke="#0B5E48" stroke-width="1.5"/>
    <text x="874" y="88" fill="#1A1D23" font-family="${F}" font-size="13" font-weight="600">BiltyDesk Assistant</text>
    <text x="874" y="104" fill="#5F6672" font-family="${F}" font-size="11">
      Ready · Claude
      <animate attributeName="opacity" values="1;0;0;0;1" keyTimes="0;0.12;0.55;0.72;1" dur="${DUR}" repeatCount="indefinite"/>
    </text>
    <text x="874" y="104" fill="#0B5E48" font-family="${F}" font-size="11" opacity="0">
      Thinking
      <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.12;0.22;0.26;1" dur="${DUR}" repeatCount="indefinite"/>
    </text>
    <text x="874" y="104" fill="#6B4300" font-family="${F}" font-size="11" opacity="0">
      Approval needed
      <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.26;0.28;0.56;0.58;1" dur="${DUR}" repeatCount="indefinite"/>
    </text>

    <rect x="820" y="112" width="430" height="548" fill="#F4F5F7"/>

    <g clip-path="url(#chatBodyClip)">
      <!-- USER bubble — fits inside chat (padding 16) -->
      <g opacity="0">
        <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.05;0.54;0.57;1" dur="${DUR}" repeatCount="indefinite"/>
        <rect x="896" y="128" width="334" height="96" rx="16" fill="#0F7B5F"/>
        <text x="912" y="152" fill="#fff" font-family="${F}" font-size="12">Create a record — truck arrived from</text>
        <text x="912" y="172" fill="#fff" font-family="${F}" font-size="12">Lahore having 20 bilties. Karya of each</text>
        <text x="912" y="192" fill="#fff" font-family="${F}" font-size="12">bilty is 300. Arrived today at 4pm.</text>
        <text x="912" y="210" fill="#D9F0E8" font-family="${F}" font-size="11">Please save this arrival</text>
      </g>

      <!-- thinking -->
      <g opacity="0">
        <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.12;0.14;0.24;0.28;1" dur="${DUR}" repeatCount="indefinite"/>
        <rect x="836" y="244" width="28" height="28" rx="8" fill="#D9F0E8"/>
        <rect x="872" y="244" width="140" height="40" rx="14" fill="#FFFFFF" stroke="#D9DCE2"/>
        <circle cx="896" cy="264" r="3" fill="#0F7B5F"><animate attributeName="cy" values="264;259;264" dur="0.55s" repeatCount="indefinite"/></circle>
        <circle cx="908" cy="264" r="3" fill="#0F7B5F"><animate attributeName="cy" values="264;259;264" dur="0.55s" begin="0.12s" repeatCount="indefinite"/></circle>
        <circle cx="920" cy="264" r="3" fill="#0F7B5F"><animate attributeName="cy" values="264;259;264" dur="0.55s" begin="0.24s" repeatCount="indefinite"/></circle>
        <text x="934" y="268" fill="#5F6672" font-family="${F}" font-size="11">Thinking</text>
      </g>

      <!-- ConfirmCard — fully inside chat width -->
      <g opacity="0">
        <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.26;0.30;0.54;0.57;1" dur="${DUR}" repeatCount="indefinite"/>
        <rect x="836" y="236" width="398" height="348" rx="16" fill="#FFFFFF" stroke="#C5C9D1"/>
        <rect x="852" y="252" width="24" height="24" rx="6" fill="#D9F0E8"/>
        <text x="860" y="269" fill="#0B5E48" font-family="${F}" font-size="13" font-weight="700">!</text>
        <text x="884" y="269" fill="#1A1D23" font-family="${F}" font-size="13" font-weight="600">Approval needed</text>

        <rect x="852" y="288" width="366" height="228" rx="12" fill="#F4F5F7" stroke="#D9DCE2"/>
        <rect x="866" y="302" width="14" height="14" fill="#0F7B5F" stroke="#0B5E48"/>
        <path d="M869 309l3 3 6-6" fill="none" stroke="#fff" stroke-width="1.6"/>
        <text x="888" y="314" fill="#1A1D23" font-family="${F}" font-size="12" font-weight="500">${esc(summaryL1)}</text>
        <text x="888" y="332" fill="#1A1D23" font-family="${F}" font-size="12" font-weight="500">${esc(summaryL2)}</text>
        <text x="888" y="356" fill="#0B5E48" font-family="${F}" font-size="11" font-weight="600">Details</text>

        <rect x="866" y="366" width="338" height="132" rx="8" fill="#FFFFFF" stroke="#D9DCE2"/>
        <text x="878" y="386" fill="#5F6672" font-family="${M}" font-size="10">{</text>
        <text x="890" y="404" fill="#444B57" font-family="${M}" font-size="10">"truckName": "TRK-5530",</text>
        <text x="890" y="420" fill="#444B57" font-family="${M}" font-size="10">"arrivalDate": "2026-11-29",</text>
        <text x="890" y="436" fill="#444B57" font-family="${M}" font-size="10">"locationName": "Lahore",</text>
        <text x="890" y="452" fill="#444B57" font-family="${M}" font-size="10">"notes": "",</text>
        <text x="890" y="468" fill="#444B57" font-family="${M}" font-size="10">"bilties": [ { "biltyNumber":</text>
        <text x="890" y="484" fill="#444B57" font-family="${M}" font-size="10">  "B-10250", "karaya": 300 }, …×20 ]</text>

        <rect x="990" y="532" width="78" height="32" rx="6" fill="#FFFFFF" stroke="#C5C9D1"/>
        <text x="1029" y="553" text-anchor="middle" fill="#8A1C1C" font-family="${F}" font-size="12" font-weight="600">Reject</text>
        <rect x="1078" y="532" width="98" height="32" rx="6" fill="#0F7B5F"/>
        <text x="1127" y="553" text-anchor="middle" fill="#fff" font-family="${F}" font-size="12" font-weight="600">Approve</text>
      </g>

      <g opacity="0">
        <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.54;0.555;0.575;0.585;1" dur="${DUR}" repeatCount="indefinite"/>
        <rect x="836" y="300" width="398" height="52" rx="16" fill="#FFFFFF" stroke="#D9DCE2"/>
        <text x="856" y="332" fill="#0B5E48" font-family="${F}" font-size="14" font-weight="600">✔ Approved</text>
      </g>
    </g>

    <!-- composer — short placeholder that fits the field -->
    <rect x="820" y="660" width="430" height="94" fill="#FFFFFF"/>
    <path d="M820 660h430" stroke="#D9DCE2"/>
    <rect x="836" y="676" width="348" height="40" rx="10" fill="#F4F5F7" stroke="#C5C9D1"/>
    <text x="850" y="701" fill="#5F6672" font-family="${F}" font-size="12">Ask about arrivals, memos…</text>
    <rect x="1196" y="680" width="28" height="32" rx="8" fill="#0F7B5F"/>
    <path d="M1204 690l12 6-12 6z" fill="#fff"/>
  </g>

  <rect x="0" y="774" width="1280" height="26" fill="#1A1D23"/>
  <text x="640" y="791" text-anchor="middle" fill="#D8DBE0" font-family="${F}" font-size="12">
    1 · Ask Claude
    <animate attributeName="opacity" values="1;1;0;0;0;1" keyTimes="0;0.12;0.16;0.9;0.98;1" dur="${DUR}" repeatCount="indefinite"/>
  </text>
  <text x="640" y="791" text-anchor="middle" fill="#FCEFD2" font-family="${F}" font-size="12" font-weight="600" opacity="0">
    2 · Approve create_arrival
    <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.26;0.30;0.54;0.58;1" dur="${DUR}" repeatCount="indefinite"/>
  </text>
  <text x="640" y="791" text-anchor="middle" fill="#7DFFB3" font-family="${F}" font-size="12" font-weight="600" opacity="0">
    3 · Arrivals · A-0249 populated
    <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.60;0.62;0.97;1" dur="${DUR}" repeatCount="indefinite"/>
  </text>
</svg>`;
  writeFileSync(join(outDir, "ai-chat-demo.svg"), svg);
}

writeArrivals();
writeNewArrival();
writeAiChatDemo();
console.log("Wrote arrivals.svg, new-arrival.svg, ai-chat-demo.svg →", outDir);

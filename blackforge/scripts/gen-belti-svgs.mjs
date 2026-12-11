/**
 * Generate Belti Desk portfolio SVGs from live BiltyDesk UI copy/layout
 * (en.ts + ArrivalsTable + NewArrival + ConfirmCard + Plan sample rows).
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

function chrome({ title, activeNav }) {
  const nav = [
    ["Dashboard", 74],
    ["New Arrival", 130],
    ["Arrivals", 186],
    ["New Memo", 242],
    ["Memos", 298],
    ["New Dispatch", 354],
    ["Dispatches", 410],
    ["Booking", 466],
  ];
  const navItems = nav
    .map(([label, y]) => {
      const on = label === activeNav;
      return `
      ${on ? `<rect x="5" y="${y}" width="62" height="48" rx="8" fill="#D9F0E8"/>` : ""}
      <text x="36" y="${y + 30}" text-anchor="middle" fill="${on ? "#0B5E48" : "#444B57"}" font-family="${F}" font-size="9.5">${esc(label)}</text>`;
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
  <rect x="5" y="660" width="62" height="48" rx="8" fill="#D9F0E8"/>
  <g fill="none" stroke="#0B5E48" stroke-width="1.6"><path d="M24 674h20a6 6 0 010 12H28l-6 5v-5a8 8 0 01-4-7 8 8 0 016-5z"/></g>
  <text x="36" y="702" text-anchor="middle" fill="#0B5E48" font-family="${F}" font-size="9.5">AI Chat</text>
  <text x="36" y="748" text-anchor="middle" fill="#444B57" font-family="${F}" font-size="9.5">Settings</text>
  <rect y="774" width="1280" height="26" fill="#1A1D23"/>
  <g fill="#D8DBE0" font-family="${F}" font-size="11.5">
    <text x="14" y="791">Database saved</text>
    <text x="160" y="791">Backup: today 09:12</text>
    <text x="320" y="791">v1.0.0</text>
  </g>`;
}

/** Sample rows from Plan Arrivals HTML (Label.dc.html) */
const planRows = [
  ["A-0248", "B-10231…", "29-11-2026", "TRK-4821", "Karachi", "5", "64", "41,500", "Not memoed", "#FCEFD2", "#6B4300"],
  ["A-0247", "B-10220…", "29-11-2026", "TRK-5530", "Lahore", "7", "88", "52,000", "Not memoed", "#FCEFD2", "#6B4300"],
  ["A-0246", "B-10210…", "29-11-2026", "TRK-3317", "Multan", "4", "41", "26,500", "Not memoed", "#FCEFD2", "#6B4300"],
  ["A-0245", "B-10190…", "28-11-2026", "TRK-4821", "Karachi", "9", "112", "68,000", "6 of 9 memoed", "#E2E8FB", "#27348B"],
  ["A-0244", "B-10180…", "28-11-2026", "TRK-6102", "Rawalpindi", "5", "57", "33,500", "All memoed", "#D9F0E8", "#0B5E48"],
  ["A-0243", "B-10170…", "27-11-2026", "TRK-5530", "Lahore", "6", "73", "44,000", "All memoed", "#D9F0E8", "#0B5E48"],
  ["A-0242", "B-10160…", "27-11-2026", "TRK-2208", "Faisalabad", "8", "95", "57,500", "All memoed", "#D9F0E8", "#0B5E48"],
  ["A-0241", "B-10150…", "26-11-2026", "TRK-3317", "Multan", "3", "36", "21,000", "All memoed", "#D9F0E8", "#0B5E48"],
];

/** New row created by AI approve — matches create_arrival summarize() */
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

function arrivalsPane({ includeAiRow, highlightAi }) {
  const rows = includeAiRow ? [aiRow, ...planRows] : planRows;
  const headerY = 268;
  const cols = [
    [112, ""],
    [142, "ID"],
    [210, "BILTY NO"],
    [300, "DATE ▼"],
    [390, "TRUCK"],
    [500, "FROM"],
    [600, "BILTIES"],
    [660, "QTY"],
    [720, "KARAYA"],
    [820, "MEMO STATUS"],
  ];

  const head = cols
    .map(
      ([x, t]) =>
        `<text x="${x}" y="${headerY}" fill="#444B57" font-family="${F}" font-size="11" font-weight="600" letter-spacing="0.06em">${t}</text>`
    )
    .join("");

  const body = rows
    .map((r, i) => {
      const y = 300 + i * 34;
      const isAi = includeAiRow && i === 0;
      const bg =
        isAi && highlightAi
          ? `<rect x="100" y="${y - 22}" width="1160" height="34" fill="#D9F0E8"/>`
          : "";
      return `${bg}
      <rect x="112" y="${y - 12}" width="14" height="14" fill="#fff" stroke="#C5C9D1"/>
      <text x="142" y="${y}" fill="#5F6672" font-family="${M}" font-size="12">${r[0]}</text>
      <text x="210" y="${y}" fill="#1A1D23" font-family="${M}" font-size="12" font-weight="600">${r[1]}</text>
      <text x="300" y="${y}" fill="#1A1D23" font-family="${F}" font-size="12">${r[2]}</text>
      <text x="390" y="${y}" fill="#1A1D23" font-family="${M}" font-size="12" font-weight="600">${r[3]}</text>
      <text x="500" y="${y}" fill="#1A1D23" font-family="${F}" font-size="12">${r[4]}</text>
      <text x="600" y="${y}" fill="#1A1D23" font-family="${M}" font-size="12">${r[5]}</text>
      <text x="660" y="${y}" fill="#1A1D23" font-family="${M}" font-size="12">${r[6]}</text>
      <text x="720" y="${y}" fill="#1A1D23" font-family="${M}" font-size="12">${r[7]}</text>
      <rect x="820" y="${y - 14}" width="${r[8].length > 12 ? 110 : 90}" height="20" rx="99" fill="${r[9]}"/>
      <text x="830" y="${y}" fill="${r[10]}" font-family="${F}" font-size="11" font-weight="600">${r[8]}</text>
      <text x="1060" y="${y}" fill="#0B5E48" font-family="${F}" font-size="12" font-weight="600">View</text>
      <text x="1110" y="${y}" fill="#0B5E48" font-family="${F}" font-size="12" font-weight="600">Edit</text>
      <text x="1160" y="${y}" fill="#8A1C1C" font-family="${F}" font-size="12" font-weight="600">Delete</text>
      <path d="M100 ${y + 12}h1160" stroke="#E6E8EC"/>`;
    })
    .join("\n");

  const showing = includeAiRow
    ? "Showing 1–9 of 249 arrivals  ·  0 selected"
    : "Showing 1–10 of 248 arrivals  ·  0 selected";

  return `
  <text x="100" y="100" fill="#1A1D23" font-family="${F}" font-size="20" font-weight="600">Arrivals</text>
  <rect x="980" y="78" width="120" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="1040" y="100" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="13" font-weight="600">Export Excel</text>
  <rect x="1110" y="78" width="150" height="34" rx="5" fill="#0F7B5F"/>
  <text x="1185" y="100" text-anchor="middle" fill="#fff" font-family="${F}" font-size="13" font-weight="600">New arrival</text>

  <rect x="100" y="126" width="1160" height="100" rx="7" fill="#fff" stroke="#D9DCE2"/>
  <rect x="114" y="140" width="760" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="126" y="162" fill="#5F6672" font-family="${F}" font-size="12.5">Search truck, location, bilty number, owner name or phone   (F2)</text>
  <rect x="890" y="140" width="100" height="34" rx="5" fill="#1A1D23"/>
  <text x="940" y="162" text-anchor="middle" fill="#fff" font-family="${F}" font-size="12" font-weight="600">Arrivals</text>
  <rect x="990" y="140" width="110" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="1045" y="162" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="12" font-weight="600">All bilties</text>
  <g fill="#444B57" font-family="${F}" font-size="11.5">
    <text x="114" y="198">From location</text>
    <text x="280" y="198">Truck</text>
    <text x="430" y="198">Date from</text>
    <text x="580" y="198">Date to</text>
    <text x="730" y="198">Memo status</text>
  </g>
  <rect x="114" y="204" width="150" height="28" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="124" y="223" fill="#1A1D23" font-family="${F}" font-size="12">All locations</text>
  <rect x="280" y="204" width="130" height="28" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="290" y="223" fill="#1A1D23" font-family="${F}" font-size="12">All trucks</text>
  <rect x="430" y="204" width="130" height="28" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="440" y="223" fill="#1A1D23" font-family="${M}" font-size="12">01-11-2026</text>
  <rect x="580" y="204" width="130" height="28" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="590" y="223" fill="#1A1D23" font-family="${M}" font-size="12">29-11-2026</text>
  <rect x="730" y="204" width="130" height="28" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="740" y="223" fill="#1A1D23" font-family="${F}" font-size="12">Any</text>
  <rect x="880" y="204" width="70" height="24" rx="99" fill="#E6E8EC"/>
  <text x="915" y="220" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="11" font-weight="600">Today</text>
  <rect x="958" y="204" width="88" height="24" rx="99" fill="#E6E8EC"/>
  <text x="1002" y="220" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="11" font-weight="600">This week</text>
  <rect x="1054" y="204" width="96" height="24" rx="99" fill="#D9F0E8"/>
  <text x="1102" y="220" text-anchor="middle" fill="#0B5E48" font-family="${F}" font-size="11" font-weight="600">This month</text>

  <rect x="100" y="240" width="1160" height="480" rx="7" fill="#fff" stroke="#D9DCE2"/>
  <rect x="100" y="240" width="1160" height="40" rx="7" fill="#EEF0F3"/>
  <rect x="100" y="268" width="1160" height="12" fill="#EEF0F3"/>
  ${head}
  ${body}
  <text x="114" y="700" fill="#5F6672" font-family="${F}" font-size="12.5">${showing}</text>
  <rect x="980" y="680" width="30" height="30" rx="5" fill="#0F7B5F"/>
  <text x="995" y="700" text-anchor="middle" fill="#fff" font-family="${F}" font-size="12" font-weight="600">1</text>
  <rect x="1016" y="680" width="30" height="30" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="1031" y="700" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="12">2</text>
  <rect x="1052" y="680" width="56" height="30" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="1080" y="700" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="12">Next</text>`;
}

function writeArrivals() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800" role="img" aria-label="BiltyDesk Arrivals list">
${chrome({ title: "Arrivals", activeNav: "Arrivals" })}
${arrivalsPane({ includeAiRow: false, highlightAi: false })}
</svg>`;
  writeFileSync(join(outDir, "arrivals.svg"), svg);
}

function writeNewArrival() {
  /** Live React: ArrivalSidebar + BiltyTable columns from en.ts (no BILTY NO in entry table). Sample rows from Plan. */
  const biltyRows = [
    ["1", "Cloth bales", "12", "8,000", "Haji Rehmat Ullah", "0300-5550101"],
    ["2", "Steel utensils (cartons)", "20", "12,500", "Al-Noor Traders", "0312-5550177"],
    ["3", "Mobile accessories", "6", "4,500", "Gul Khan", "0333-5550144"],
    ["4", "Rice bags", "18", "11,000", "Shah Brothers", "0345-5550162"],
    ["5", "Spare parts", "8", "5,500", "Tariq Autos", "0321-5550119"],
    ["6", "Plastic chairs", "30", "9,000", "Mian Furniture", "0300-5550123"],
    ["7", "Tea cartons", "14", "7,500", "Khyber Tea House", "0321-5550188"],
    ["8", "Garments", "22", "10,500", "Zeb Garments", "0333-5550155"],
  ];

  const rows = biltyRows
    .map((r, i) => {
      const y = 290 + i * 34;
      return `
      <text x="412" y="${y}" fill="#5F6672" font-family="${M}" font-size="12">${r[0]}</text>
      <text x="450" y="${y}" fill="#1A1D23" font-family="${F}" font-size="12">${esc(r[1])}</text>
      <text x="700" y="${y}" fill="#1A1D23" font-family="${M}" font-size="12">${r[2]}</text>
      <text x="770" y="${y}" fill="#1A1D23" font-family="${M}" font-size="12">${r[3]}</text>
      <text x="880" y="${y}" fill="#1A1D23" font-family="${F}" font-size="12">${esc(r[4])}</text>
      <text x="1060" y="${y}" fill="#1A1D23" font-family="${M}" font-size="12">${r[5]}</text>
      <text x="1180" y="${y}" fill="#0B5E48" font-family="${F}" font-size="12" font-weight="600">Edit</text>
      <text x="1220" y="${y}" fill="#8A1C1C" font-family="${F}" font-size="12" font-weight="600">Remove</text>
      <path d="M400 ${y + 12}h860" stroke="#E6E8EC"/>`;
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800" role="img" aria-label="BiltyDesk New truck arrival">
${chrome({ title: "New Arrival", activeNav: "New Arrival" })}

  <!-- ArrivalSidebar 310px — labels from en.newArrival -->
  <rect x="72" y="64" width="310" height="710" fill="#FFFFFF" stroke="#D9DCE2"/>
  <text x="92" y="96" fill="#5F6672" font-family="${F}" font-size="10.5" font-weight="600" letter-spacing="0.09em">TRUCK</text>
  <text x="92" y="126" fill="#444B57" font-family="${F}" font-size="11.5">Truck name / number</text>
  <rect x="92" y="134" width="270" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="102" y="156" fill="#1A1D23" font-family="${F}" font-size="13.5">TRK-4821</text>
  <text x="92" y="196" fill="#444B57" font-family="${F}" font-size="11.5">Arrival date</text>
  <rect x="92" y="204" width="270" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="102" y="226" fill="#1A1D23" font-family="${M}" font-size="13.5">2026-11-29</text>
  <text x="92" y="266" fill="#444B57" font-family="${F}" font-size="11.5">Adda Name / Location Name</text>
  <rect x="92" y="274" width="270" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="102" y="296" fill="#1A1D23" font-family="${F}" font-size="13.5">Karachi</text>
  <text x="92" y="336" fill="#444B57" font-family="${F}" font-size="11.5">Notes (optional)</text>
  <rect x="92" y="344" width="270" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>

  <rect x="92" y="520" width="270" height="100" rx="7" fill="#F4F5F7" stroke="#D9DCE2"/>
  <text x="106" y="548" fill="#1A1D23" font-family="${F}" font-size="13">Bilties</text>
  <text x="340" y="548" text-anchor="end" fill="#1A1D23" font-family="${M}" font-size="13" font-weight="700">18</text>
  <text x="106" y="576" fill="#1A1D23" font-family="${F}" font-size="13">Total quantity</text>
  <text x="340" y="576" text-anchor="end" fill="#1A1D23" font-family="${M}" font-size="13" font-weight="700">263</text>
  <text x="106" y="604" fill="#1A1D23" font-family="${F}" font-size="13">Total karaya</text>
  <text x="340" y="604" text-anchor="end" fill="#1A1D23" font-family="${M}" font-size="13" font-weight="700">Rs. 142,300</text>

  <rect x="92" y="640" width="270" height="44" rx="5" fill="#0F7B5F"/>
  <text x="227" y="668" text-anchor="middle" fill="#fff" font-family="${F}" font-size="14" font-weight="600">Save arrival</text>
  <rect x="92" y="694" width="270" height="34" rx="5" fill="#fff" stroke="#C5C9D1"/>
  <text x="227" y="716" text-anchor="middle" fill="#1A1D23" font-family="${F}" font-size="13" font-weight="600">Clear all</text>

  <!-- Main pane — New truck arrival + BiltyTable -->
  <text x="410" y="100" fill="#1A1D23" font-family="${F}" font-size="20" font-weight="600">New truck arrival</text>
  <rect x="1040" y="80" width="200" height="26" rx="99" fill="#FCEFD2"/>
  <text x="1140" y="98" text-anchor="middle" fill="#6B4300" font-family="${F}" font-size="11.5" font-weight="600">Not saved · 18 bilties added</text>
  <text x="410" y="128" fill="#5F6672" font-family="${F}" font-size="13">Type in the green row, press Enter to move across and Ctrl+Enter to add. Nothing is stored until you press Save.</text>

  <rect x="400" y="148" width="860" height="580" rx="7" fill="#fff" stroke="#D9DCE2"/>
  <rect x="400" y="148" width="860" height="32" fill="#EEF0F3"/>
  <g fill="#444B57" font-family="${F}" font-size="11" font-weight="600" letter-spacing="0.06em">
    <text x="412" y="170">#</text>
    <text x="450" y="170">ITEMS</text>
    <text x="700" y="170">QTY</text>
    <text x="770" y="170">KARAYA</text>
    <text x="880" y="170">OWNER</text>
    <text x="1060" y="170">PHONE</text>
  </g>
  <!-- green entry row -->
  <rect x="400" y="180" width="860" height="58" fill="#E7F4EF" stroke="#BFE3D6"/>
  <path d="M400 180h860" stroke="#0F7B5F" stroke-width="2"/>
  <text x="412" y="214" fill="#0B5E48" font-family="${M}" font-size="13" font-weight="600">+</text>
  <rect x="450" y="194" width="220" height="30" rx="4" fill="#fff" stroke="#C5C9D1"/>
  <text x="460" y="214" fill="#5F6672" font-family="${F}" font-size="12">Items</text>
  <rect x="690" y="194" width="56" height="30" rx="4" fill="#fff" stroke="#C5C9D1"/>
  <text x="708" y="214" fill="#5F6672" font-family="${M}" font-size="12">0</text>
  <rect x="760" y="194" width="90" height="30" rx="4" fill="#fff" stroke="#C5C9D1"/>
  <text x="790" y="214" fill="#5F6672" font-family="${M}" font-size="12">0</text>
  <rect x="870" y="194" width="160" height="30" rx="4" fill="#fff" stroke="#C5C9D1"/>
  <text x="880" y="214" fill="#5F6672" font-family="${F}" font-size="12">Owner name</text>
  <rect x="1048" y="194" width="130" height="30" rx="4" fill="#fff" stroke="#C5C9D1"/>
  <text x="1058" y="214" fill="#5F6672" font-family="${M}" font-size="12">03xx-xxxxxxx</text>
  <rect x="1190" y="194" width="54" height="30" rx="5" fill="#0F7B5F"/>
  <text x="1217" y="214" text-anchor="middle" fill="#fff" font-family="${F}" font-size="12" font-weight="600">Add</text>
  ${rows}
  <rect x="400" y="686" width="860" height="42" fill="#E3E7EC"/>
  <path d="M400 686h860" stroke="#1A1D23" stroke-width="2"/>
  <text x="412" y="712" fill="#1A1D23" font-family="${F}" font-size="13" font-weight="600">TOTAL  ·  18 bilties</text>
  <text x="700" y="712" fill="#1A1D23" font-family="${M}" font-size="13" font-weight="600">263</text>
  <text x="770" y="712" fill="#1A1D23" font-family="${M}" font-size="13" font-weight="600">142,300</text>
</svg>`;
  writeFileSync(join(outDir, "new-arrival.svg"), svg);
}

function writeAiChatDemo() {
  /** Animated: ask → ConfirmCard (real summary + Details JSON) → Approve → Arrivals with new row */
  const DUR = "24s";
  const summary =
    "Create arrival on 2026-11-29 — truck TRK-5530 from Lahore, 20 bilty(s), Rs 6,000";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800" role="img" aria-label="BiltyDesk AI: ask, approve create_arrival, see Arrivals row">
  <defs>
    <clipPath id="chatClip"><rect x="820" y="80" width="430" height="620" rx="14"/></clipPath>
  </defs>

  <!-- BASE: Arrivals without AI row (phases 1-2) -->
  <g>
    <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.58;0.64;0.96;1" dur="${DUR}" repeatCount="indefinite"/>
    ${chrome({ title: "Arrivals", activeNav: "Arrivals" })}
    ${arrivalsPane({ includeAiRow: false, highlightAi: false })}
  </g>

  <!-- AFTER APPROVE: Arrivals with new Lahore row highlighted -->
  <g opacity="0">
    <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.62;0.66;0.96;1" dur="${DUR}" repeatCount="indefinite"/>
    ${chrome({ title: "Arrivals", activeNav: "Arrivals" })}
    ${arrivalsPane({ includeAiRow: true, highlightAi: true })}
    <!-- pulse on new row -->
    <rect x="100" y="278" width="1160" height="34" fill="none" stroke="#0F7B5F" stroke-width="2" opacity="0.85">
      <animate attributeName="opacity" values="0.2;1;0.2" dur="1.2s" repeatCount="indefinite"/>
    </rect>
  </g>

  <!-- dim overlay while chat is active (before result page focus) -->
  <rect x="72" y="64" width="1208" height="710" fill="#1A1D23" opacity="0">
    <animate attributeName="opacity" values="0;0.18;0.18;0;0;0" keyTimes="0;0.04;0.58;0.64;0.96;1" dur="${DUR}" repeatCount="indefinite"/>
  </rect>

  <!-- AI WINDOW -->
  <g>
    <animate attributeName="opacity" values="1;1;0.35;0.35;1" keyTimes="0;0.58;0.66;0.96;1" dur="${DUR}" repeatCount="indefinite"/>
    <rect x="820" y="80" width="430" height="620" rx="14" fill="#FFFFFF" stroke="#C5C9D1" stroke-width="1.5"/>
    <rect x="820" y="80" width="430" height="52" rx="14" fill="#FFFFFF"/>
    <path d="M820 118h430" stroke="#D9DCE2"/>
    <rect x="836" y="92" width="28" height="28" rx="8" fill="#D9F0E8"/>
    <path d="M844 102h12a4 4 0 010 8h-6l-4 3v-3a5 5 0 01-3-4 5 5 0 014-4z" fill="none" stroke="#0B5E48" stroke-width="1.5"/>
    <text x="874" y="104" fill="#1A1D23" font-family="${F}" font-size="13" font-weight="600">BiltyDesk Assistant</text>

    <text x="874" y="120" fill="#5F6672" font-family="${F}" font-size="11">
      Ready · Claude
      <animate attributeName="opacity" values="1;0;0;0;1" keyTimes="0;0.12;0.55;0.72;1" dur="${DUR}" repeatCount="indefinite"/>
    </text>
    <text x="874" y="120" fill="#0B5E48" font-family="${F}" font-size="11" opacity="0">
      Thinking
      <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.12;0.22;0.26;1" dur="${DUR}" repeatCount="indefinite"/>
    </text>
    <text x="874" y="120" fill="#6B4300" font-family="${F}" font-size="11" opacity="0">
      Approval needed
      <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.26;0.28;0.55;0.60;1" dur="${DUR}" repeatCount="indefinite"/>
    </text>
    <text x="874" y="120" fill="#0B5E48" font-family="${F}" font-size="11" opacity="0">
      Ready · Claude
      <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.58;0.62;0.96;1" dur="${DUR}" repeatCount="indefinite"/>
    </text>

    <rect x="820" y="132" width="430" height="488" fill="#F4F5F7"/>

    <!-- USER bubble (emerald) -->
    <g opacity="0">
      <animate attributeName="opacity" values="0;1;1;1;0" keyTimes="0;0.05;0.55;0.92;1" dur="${DUR}" repeatCount="indefinite"/>
      <rect x="900" y="148" width="330" height="92" rx="16" fill="#0F7B5F"/>
      <text x="916" y="172" fill="#fff" font-family="${F}" font-size="12.5">Create a record — truck arrived from</text>
      <text x="916" y="192" fill="#fff" font-family="${F}" font-size="12.5">Lahore having 20 bilties. Karya of each</text>
      <text x="916" y="212" fill="#fff" font-family="${F}" font-size="12.5">bilty is 300. Arrived today at 4pm.</text>
      <text x="916" y="230" fill="#D9F0E8" font-family="${F}" font-size="11">Please save this arrival</text>
    </g>

    <!-- thinking -->
    <g opacity="0">
      <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.12;0.14;0.24;0.28;1" dur="${DUR}" repeatCount="indefinite"/>
      <rect x="836" y="260" width="28" height="28" rx="8" fill="#D9F0E8"/>
      <rect x="872" y="260" width="150" height="42" rx="16" fill="#FFFFFF" stroke="#D9DCE2"/>
      <circle cx="896" cy="281" r="3" fill="#0F7B5F"><animate attributeName="cy" values="281;276;281" dur="0.55s" repeatCount="indefinite"/></circle>
      <circle cx="908" cy="281" r="3" fill="#0F7B5F"><animate attributeName="cy" values="281;276;281" dur="0.55s" begin="0.12s" repeatCount="indefinite"/></circle>
      <circle cx="920" cy="281" r="3" fill="#0F7B5F"><animate attributeName="cy" values="281;276;281" dur="0.55s" begin="0.24s" repeatCount="indefinite"/></circle>
      <text x="936" y="285" fill="#5F6672" font-family="${F}" font-size="11">Thinking</text>
    </g>

    <!-- ConfirmCard — exact ConfirmCard.tsx structure -->
    <g opacity="0">
      <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.26;0.30;0.55;0.60;1" dur="${DUR}" repeatCount="indefinite"/>
      <rect x="836" y="252" width="398" height="340" rx="16" fill="#FFFFFF" stroke="#C5C9D1"/>
      <rect x="852" y="268" width="24" height="24" rx="6" fill="#D9F0E8"/>
      <text x="860" y="285" fill="#0B5E48" font-family="${F}" font-size="13" font-weight="700">!</text>
      <text x="884" y="285" fill="#1A1D23" font-family="${F}" font-size="13" font-weight="600">Approval needed</text>

      <rect x="852" y="304" width="366" height="220" rx="12" fill="#F4F5F7" stroke="#D9DCE2"/>
      <rect x="866" y="318" width="14" height="14" fill="#0F7B5F" stroke="#0B5E48"/>
      <path d="M869 325l3 3 6-6" fill="none" stroke="#fff" stroke-width="1.6"/>
      <text x="888" y="330" fill="#1A1D23" font-family="${F}" font-size="13" font-weight="500">${esc(summary.slice(0, 42))}</text>
      <text x="888" y="348" fill="#1A1D23" font-family="${F}" font-size="13" font-weight="500">${esc(summary.slice(42))}</text>
      <text x="888" y="372" fill="#0B5E48" font-family="${F}" font-size="11.5" font-weight="600">Details</text>

      <!-- Details expanded — real create_arrival args shape from arrivalCreateSchema -->
      <rect x="866" y="382" width="338" height="128" rx="8" fill="#FFFFFF" stroke="#D9DCE2"/>
      <text x="878" y="400" fill="#5F6672" font-family="${M}" font-size="10">{</text>
      <text x="890" y="416" fill="#444B57" font-family="${M}" font-size="10">"truckName": "TRK-5530",</text>
      <text x="890" y="432" fill="#444B57" font-family="${M}" font-size="10">"arrivalDate": "2026-11-29",</text>
      <text x="890" y="448" fill="#444B57" font-family="${M}" font-size="10">"locationName": "Lahore",</text>
      <text x="890" y="464" fill="#444B57" font-family="${M}" font-size="10">"notes": "",</text>
      <text x="890" y="480" fill="#444B57" font-family="${M}" font-size="10">"bilties": [ { "biltyNumber": "B-10250",</text>
      <text x="890" y="496" fill="#444B57" font-family="${M}" font-size="10">  "items": "…", "karaya": 300 }, … ×20 ]</text>

      <rect x="980" y="540" width="78" height="32" rx="6" fill="#FFFFFF" stroke="#C5C9D1"/>
      <text x="1019" y="561" text-anchor="middle" fill="#8A1C1C" font-family="${F}" font-size="12" font-weight="600">Reject</text>
      <rect x="1068" y="540" width="98" height="32" rx="6" fill="#0F7B5F"/>
      <text x="1117" y="561" text-anchor="middle" fill="#fff" font-family="${F}" font-size="12" font-weight="600">Approve</text>
      <circle cx="1117" cy="556" r="0" fill="#0F7B5F" opacity="0.3">
        <animate attributeName="r" values="0;28;0" keyTimes="0;0.5;1" dur="${DUR}" begin="11s" repeatCount="indefinite"/>
      </circle>
    </g>

    <!-- ✔ Approved + assistant reply -->
    <g opacity="0">
      <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.56;0.60;0.92;1" dur="${DUR}" repeatCount="indefinite"/>
      <rect x="836" y="260" width="398" height="72" rx="16" fill="#FFFFFF" stroke="#D9DCE2"/>
      <text x="856" y="292" fill="#0B5E48" font-family="${F}" font-size="13" font-weight="600">✔ Approved</text>
      <text x="856" y="314" fill="#5F6672" font-family="${F}" font-size="12">create_arrival wrote to local SQLite</text>

      <rect x="836" y="348" width="28" height="28" rx="8" fill="#D9F0E8"/>
      <rect x="872" y="348" width="362" height="100" rx="16" fill="#FFFFFF" stroke="#D9DCE2"/>
      <text x="888" y="378" fill="#1A1D23" font-family="${F}" font-size="13">Saved arrival A-0249 — truck TRK-5530</text>
      <text x="888" y="400" fill="#1A1D23" font-family="${F}" font-size="13">from Lahore, 20 bilty(s), Rs 6,000.</text>
      <text x="888" y="424" fill="#5F6672" font-family="${F}" font-size="12">It now appears on Arrivals.</text>
    </g>

    <!-- composer -->
    <rect x="820" y="620" width="430" height="80" fill="#FFFFFF"/>
    <path d="M820 620h430" stroke="#D9DCE2"/>
    <rect x="836" y="636" width="360" height="40" rx="10" fill="#F4F5F7" stroke="#C5C9D1"/>
    <text x="850" y="661" fill="#5F6672" font-family="${F}" font-size="12">Ask about arrivals, memos, dispatches, bookings or locations…</text>
    <rect x="1206" y="640" width="28" height="32" rx="8" fill="#0F7B5F"/>
    <path d="M1214 650l12 6-12 6z" fill="#fff"/>
  </g>

  <!-- captions -->
  <rect x="820" y="708" width="430" height="28" fill="#FFFFFF"/>
  <text x="1035" y="728" text-anchor="middle" fill="#5F6672" font-family="${F}" font-size="12">
    1 · Ask Claude to create the arrival
    <animate attributeName="opacity" values="1;1;0;0;0;1" keyTimes="0;0.12;0.16;0.9;0.98;1" dur="${DUR}" repeatCount="indefinite"/>
  </text>
  <text x="1035" y="728" text-anchor="middle" fill="#6B4300" font-family="${F}" font-size="12" font-weight="600" opacity="0">
    2 · ConfirmCard · Details JSON · Approve
    <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;0.26;0.30;0.55;0.60;1" dur="${DUR}" repeatCount="indefinite"/>
  </text>
  <text x="1035" y="728" text-anchor="middle" fill="#0B5E48" font-family="${F}" font-size="12" font-weight="600" opacity="0">
    3 · Arrivals list · A-0249 Lahore row added
    <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.58;0.64;0.92;1" dur="${DUR}" repeatCount="indefinite"/>
  </text>

  <rect x="820" y="742" width="430" height="3" rx="1.5" fill="#D9DCE2"/>
  <rect x="820" y="742" width="430" height="3" rx="1.5" fill="#0F7B5F">
    <animate attributeName="width" values="0;430;430;0" keyTimes="0;0.92;0.97;1" dur="${DUR}" repeatCount="indefinite"/>
  </rect>
</svg>`;
  writeFileSync(join(outDir, "ai-chat-demo.svg"), svg);
}

writeArrivals();
writeNewArrival();
writeAiChatDemo();
console.log("Wrote arrivals.svg, new-arrival.svg, ai-chat-demo.svg →", outDir);

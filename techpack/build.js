// Builds the LOYTH Drop 01 tech pack (HTML + PDF).
// Run from the repo root:  node techpack/build.js
// Needs Playwright (preinstalled in the build environment).

const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const OUT = __dirname;
const DATE = "December 2026";
const VERSION = "v4 (flare bottoms added)";

const INK = "#1B1B1B";
const COBALT = "#3B4CCA";
const LINE = "#1B1B1B";

// ---------- brand marks ----------
const mark = (size, stroke = INK) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 100 100"><path d="M18 14 H82 M50 14 V86 H82" fill="none" stroke="${stroke}" stroke-width="11" stroke-linecap="square"/><circle cx="24" cy="80" r="7" fill="${COBALT}"/></svg>`;
const wordmark = fs
  .readFileSync(path.join(__dirname, "..", "public/brand/loyth-wordmark-ink.svg"), "utf8")
  .replace("<svg ", '<svg style="height:100%;width:auto" ');

// small LT mark placed inside a flat drawing
const flatMark = (x, y, s = 12) =>
  `<g transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 100})"><path d="M18 14 H82 M50 14 V86 H82" fill="none" stroke="${INK}" stroke-width="11"/><circle cx="24" cy="80" r="8" fill="${COBALT}"/></g>`;

const callout = (x, y, n) =>
  `<g><circle cx="${x}" cy="${y}" r="7" fill="${COBALT}"/><text x="${x}" y="${y + 3.2}" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" font-family="Inter, sans-serif">${n}</text></g>`;

const S = `fill="#fff" stroke="${LINE}" stroke-width="1.6" stroke-linejoin="round"`;
const SEAM = `fill="none" stroke="${LINE}" stroke-width="0.9" stroke-dasharray="3 2.5"`;
const THIN = `fill="none" stroke="${LINE}" stroke-width="1"`;

// ---------- flat drawings ----------
// Top body (crewneck + hoodie share it). Dropped shoulder, relaxed body.
const topBody = `
  <path ${S} d="M112 30 L62 48 L22 250 L18 280 L54 284 L58 254 L80 128 L80 318 L220 318 L220 128 L242 254 L246 284 L282 280 L278 250 L238 48 L188 30 Z"/>
  <path ${SEAM} d="M64 50 Q78 88 80 128"/><path ${SEAM} d="M236 50 Q222 88 220 128"/>
  <line x1="80" y1="292" x2="220" y2="292" ${THIN}/>
  ${[86, 98, 110, 122, 134, 146, 158, 170, 182, 194, 206].map((x) => `<line x1="${x + 3}" y1="294" x2="${x + 3}" y2="316" stroke="${LINE}" stroke-width="0.4"/>`).join("")}
  <path ${THIN} d="M22 250 L58 254"/><path ${THIN} d="M278 250 L242 254"/>`;

const crewFront = `<svg viewBox="0 -10 300 340" width="100%">
  ${topBody}
  <path ${S} d="M112 30 Q150 40 188 30 Q150 70 112 30 Z"/>
  <path ${THIN} d="M118 33 Q150 62 182 33"/>
  ${flatMark(178, 96, 14)}
  ${callout(150, 74, 1)}${callout(196, 96, 2)}${callout(70, 100, 3)}${callout(150, 306, 4)}${callout(36, 268, 5)}
</svg>`;

const crewBack = `<svg viewBox="0 -10 300 340" width="100%">
  ${topBody}
  <path ${S} d="M112 30 Q150 40 188 30 Q150 50 112 30 Z"/>
  ${callout(150, 56, 6)}
</svg>`;

const hoodFront = `<svg viewBox="0 -40 300 370" width="100%">
  ${topBody}
  <path ${S} d="M112 30 Q94 -22 150 -30 Q206 -22 188 30 Q170 50 150 62 Q130 50 112 30 Z"/>
  <path ${S} d="M124 36 Q118 -8 150 -14 Q182 -8 176 36 L150 62 Z"/>
  <path ${THIN} d="M128 40 L150 62 L172 40"/>
  <circle cx="141" cy="52" r="2.2" fill="#fff" stroke="${LINE}"/><circle cx="159" cy="52" r="2.2" fill="#fff" stroke="${LINE}"/>
  <path fill="none" stroke="${LINE}" stroke-width="2.4" d="M141 52 L138 112 M159 52 L162 112"/>
  <rect x="136" y="112" width="4" height="9" fill="${LINE}"/><rect x="160" y="112" width="4" height="9" fill="${LINE}"/>
  <path ${S} d="M100 200 L200 200 L214 282 L86 282 Z"/>
  <path ${THIN} d="M100 200 L86 282 M200 200 L214 282"/>
  <path ${SEAM} d="M104 204 L196 204"/>
  ${flatMark(150, 150, 16)}
  ${callout(108, -6, 1)}${callout(130, 92, 2)}${callout(172, 150, 3)}${callout(150, 242, 4)}${callout(150, 306, 5)}${callout(36, 268, 6)}
</svg>`;

const hoodBack = `<svg viewBox="0 -40 300 370" width="100%">
  ${topBody}
  <path ${S} d="M112 30 Q94 -22 150 -30 Q206 -22 188 30 Q150 44 112 30 Z"/>
  <path ${SEAM} d="M150 -30 L150 38"/>
  ${callout(166, 0, 7)}
</svg>`;

const pantsOutline = `
  <path ${S} d="M40 14 L200 14 L204 120 L200 392 L128 392 L120 156 L112 392 L40 392 L36 120 Z"/>
  <rect x="40" y="14" width="160" height="26" ${S}/>
  <line x1="40" y1="380" x2="112" y2="380" ${SEAM}/><line x1="128" y1="380" x2="200" y2="380" ${SEAM}/>`;

const flareOutline = `
  <path ${S} d="M40 14 L200 14 L204 120 L192 262 L214 392 L128 392 L124 262 L120 156 L116 262 L112 392 L26 392 L48 262 L36 120 Z"/>
  <rect x="40" y="14" width="160" height="26" ${S}/>
  <line x1="27" y1="380" x2="112" y2="380" ${SEAM}/><line x1="128" y1="380" x2="213" y2="380" ${SEAM}/>
  <path fill="none" stroke="#fff" stroke-width="3" d="M28.5 391 L31 372 M211.5 391 L209 372"/>
  <path ${THIN} d="M26 392 L31 371 L36 392 M214 392 L209 371 L204 392"/>
  <rect x="29" y="368" width="4" height="3" fill="${LINE}"/><rect x="207" y="368" width="4" height="3" fill="${LINE}"/>`;

const flareFront = `<svg viewBox="0 0 240 400" width="100%">
  ${flareOutline}
  <circle cx="112" cy="27" r="2.2" fill="#fff" stroke="${LINE}"/><circle cx="128" cy="27" r="2.2" fill="#fff" stroke="${LINE}"/>
  <path fill="none" stroke="${LINE}" stroke-width="2.2" d="M112 27 Q108 50 106 78 M128 27 Q132 50 134 80"/>
  <rect x="104" y="78" width="4" height="8" fill="${LINE}"/><rect x="132" y="80" width="4" height="8" fill="${LINE}"/>
  <path ${THIN} d="M42 42 L54 104"/><path ${THIN} d="M198 42 L186 104"/>
  <path ${SEAM} d="M120 40 L120 156"/>
  ${flatMark(162, 84, 12)}
  ${callout(60, 27, 1)}${callout(120, 104, 2)}${callout(38, 74, 3)}${callout(178, 84, 4)}${callout(84, 262, 5)}${callout(70, 380, 6)}${callout(18, 362, 7)}
</svg>`;

const flareBack = `<svg viewBox="0 0 240 400" width="100%">
  ${flareOutline}
  <path ${SEAM} d="M120 40 L120 156"/>
  <rect x="140" y="62" width="42" height="46" ${S}/>
  <path ${SEAM} d="M143 66 L179 66"/>
  ${callout(161, 124, 8)}
</svg>`;

const pantsFront = `<svg viewBox="0 0 240 400" width="100%">
  ${pantsOutline}
  <circle cx="112" cy="27" r="2.2" fill="#fff" stroke="${LINE}"/><circle cx="128" cy="27" r="2.2" fill="#fff" stroke="${LINE}"/>
  <path fill="none" stroke="${LINE}" stroke-width="2.2" d="M112 27 Q108 50 106 78 M128 27 Q132 50 134 80"/>
  <rect x="104" y="78" width="4" height="8" fill="${LINE}"/><rect x="132" y="80" width="4" height="8" fill="${LINE}"/>
  <path ${THIN} d="M42 42 L54 104"/><path ${THIN} d="M198 42 L186 104"/>
  <path ${SEAM} d="M120 40 L120 156"/>
  ${flatMark(162, 84, 12)}
  ${callout(60, 27, 1)}${callout(120, 104, 2)}${callout(38, 74, 3)}${callout(178, 84, 4)}${callout(76, 250, 5)}${callout(76, 380, 6)}
</svg>`;

const pantsBack = `<svg viewBox="0 0 240 400" width="100%">
  ${pantsOutline}
  <path ${SEAM} d="M120 40 L120 156"/>
  <rect x="140" y="62" width="42" height="46" ${S}/>
  <path ${SEAM} d="M143 66 L179 66"/>
  ${callout(161, 124, 7)}
</svg>`;

// ---------- data ----------
const colours = [
  { name: "Black", hex: "#1B1B1B", thread: "Stone (off-white) + cobalt dot", label: "Black label, stone text" },
  { name: "Grey marl", hex: "#9EA1A3", marl: true, thread: "Black + cobalt dot", label: "Black label, stone text" },
  { name: "Brown", hex: "#4A3428", thread: "Stone (off-white) + cobalt dot", label: "Black label, stone text" },
];

const sizes = ["S", "M", "L", "XL"];

const crewPOM = [
  ["A", "Body length, HPS to hem", [66, 68, 70, 72], 1],
  ["B", "Chest width, 2 cm below armhole (flat)", [63, 65, 67, 69], 1],
  ["C", "Hem width, rib relaxed (flat)", [54, 56, 58, 60], 1],
  ["D", "Shoulder width, seam to seam", [56, 58, 60, 62], 1],
  ["E", "Sleeve length, shoulder seam to cuff end", [58, 59, 60, 61], 1],
  ["F", "Armhole, straight (flat)", [27, 28, 29, 30], 0.5],
  ["G", "Bicep width, 2 cm below armhole (flat)", [24, 25, 26, 27], 0.5],
  ["H", "Cuff width, relaxed (flat)", [9, 9.5, 10, 10.5], 0.5],
  ["I", "Cuff height", [7, 7, 7, 7], 0.3],
  ["J", "Hem rib height", [7, 7, 7, 7], 0.3],
  ["K", "Neck width, seam to seam", [19, 19.5, 20, 20.5], 0.5],
  ["L", "Front neck drop, HPS to seam", [9, 9, 9.5, 9.5], 0.5],
  ["M", "Neck rib height", [2.5, 2.5, 2.5, 2.5], 0.2],
];

const hoodPOM = [
  ["A", "Body length, HPS to hem", [66, 68, 70, 72], 1],
  ["B", "Chest width, 2 cm below armhole (flat)", [63, 65, 67, 69], 1],
  ["C", "Hem width, rib relaxed (flat)", [54, 56, 58, 60], 1],
  ["D", "Shoulder width, seam to seam", [56, 58, 60, 62], 1],
  ["E", "Sleeve length, shoulder seam to cuff end", [58, 59, 60, 61], 1],
  ["F", "Armhole, straight (flat)", [27, 28, 29, 30], 0.5],
  ["G", "Bicep width, 2 cm below armhole (flat)", [24, 25, 26, 27], 0.5],
  ["H", "Cuff width, relaxed (flat)", [9, 9.5, 10, 10.5], 0.5],
  ["I", "Cuff / hem rib height", [7, 7, 7, 7], 0.3],
  ["J", "Hood height, HPS to top of hood", [36, 37, 38, 39], 1],
  ["K", "Hood width, at widest (flat)", [25, 25.5, 26, 26.5], 0.5],
  ["L", "Kangaroo pocket width, at top", [31, 32, 33, 34], 0.5],
  ["M", "Kangaroo pocket height", [22, 22, 23, 23], 0.5],
  ["N", "Neck width, seam to seam", [20, 20.5, 21, 21.5], 0.5],
];

const pantsPOM = [
  ["A", "Waist, relaxed (flat)", [35, 37, 39, 41], 1],
  ["B", "Waist, fully stretched (flat)", [49, 51, 53, 55], 1],
  ["C", "Waistband height", [4.5, 4.5, 4.5, 4.5], 0.3],
  ["D", "Hip, 18 cm below top of waistband (flat)", [51, 53.5, 56, 58.5], 1],
  ["E", "Front rise, incl. waistband", [30, 30, 30.5, 30.5], 0.5],
  ["F", "Back rise, incl. waistband", [39, 40, 41, 42], 0.5],
  ["G", "Thigh, 2.5 cm below crotch (flat)", [31.5, 32.5, 33.5, 34.5], 0.5],
  ["H", "Knee, 35 cm below crotch (flat)", [25, 25.5, 26, 26.5], 0.5],
  ["I", "Leg opening (flat)", [24.5, 25, 25.5, 26], 0.5],
  ["J", "Inseam, crotch to hem", [77, 78, 79, 80], 1],
  ["K", "Outseam, top of waistband to hem", [107, 108, 109, 110], 1],
  ["L", "Hem height (turned, twin needle)", [3, 3, 3, 3], 0.2],
];

// ---------- page helpers ----------
const fmt = (n) => (Number.isInteger(n) ? `${n}` : n.toFixed(1));

const header = (title, styleNo, page) => `
  <header class="hd">
    <div class="hd-l"><div class="wm">${wordmark}</div><div class="hd-t">${title}</div></div>
    <div class="hd-r">
      <div><span>Style</span>${styleNo}</div>
      <div><span>Season</span>Drop 01</div>
      <div><span>Fit</span>Relaxed unisex</div>
      <div><span>Date</span>${DATE}</div>
      <div><span>Page</span>${page}</div>
    </div>
  </header>`;

const TOPS_NOTE = "<b>Chest (B) and body length (A) are fixed</b> from the LOYTH size guide (half chest 63/65/67/69 cm, length 66/68/70/72 cm) and must be kept. Other measurements are a starting point to suit that body; manufacturer to adjust and confirm on the fit sample.";
const flarePOM = [
  ["A", "Waist, relaxed (flat)", [35, 37, 39, 41], 1],
  ["B", "Waist, fully stretched (flat)", [49, 51, 53, 55], 1],
  ["C", "Waistband height", [4.5, 4.5, 4.5, 4.5], 0.3],
  ["D", "Hip, 18 cm below top of waistband (flat)", [51, 53.5, 56, 58.5], 1],
  ["E", "Front rise, incl. waistband", [30, 30, 30.5, 30.5], 0.5],
  ["F", "Back rise, incl. waistband", [39, 40, 41, 42], 0.5],
  ["G", "Thigh, 2.5 cm below crotch (flat)", [30.5, 31.5, 32.5, 33.5], 0.5],
  ["H", "Knee, 35 cm below crotch (flat)", [21, 22, 23, 24], 0.5],
  ["I", "Leg opening (flat)", [29, 30, 31, 32], 0.5],
  ["J", "Inseam, crotch to hem", [78.5, 81.5, 84, 85], 1],
  ["K", "Outseam, top of waistband to hem", [108.5, 111.5, 114, 115.5], 1],
  ["L", "Hem height (turned, twin needle)", [3, 3, 3, 3], 0.2],
  ["M", "Side slit at hem, height", [8, 8, 8, 8], 0.3],
];
const FLARE_NOTE = "<b>Waist (A) is fixed</b> from the LOYTH size guide and matches LY-002. Inseam (J) follows a long flare length so the hem stacks on the shoe. The flare comes from the knee (H) being narrower than the leg opening (I); manufacturer to confirm the shape on the fit sample.";
const PANTS_NOTE = "<b>Waist (A), outseam (K) and inseam (J) are fixed</b> from the LOYTH size guide (half waist 35/37/39/41 cm, length 107/108/109/110 cm, inside leg 77/78/79/80 cm) and must be kept. Other measurements are a starting point for a relaxed straight leg; manufacturer to adjust and confirm on the fit sample.";
const pomTable = (rows, extra = "") => `
  <table class="pom">
    <thead><tr><th>POM</th><th class="l">Description (cm)</th>${sizes.map((s) => `<th>${s}</th>`).join("")}<th>Tol ±</th></tr></thead>
    <tbody>${rows
      .map(
        ([c, d, v, t]) =>
          `<tr><td class="c">${c}</td><td class="l">${d}</td>${v.map((x, i) => `<td class="${i === 1 ? "base" : ""}">${fmt(x)}</td>`).join("")}<td>${fmt(t)}</td></tr>`
      )
      .join("")}</tbody>
  </table>
  ${extra ? `<p class="note">${extra}</p>` : ""}<p class="note">Sample size: <b>M</b> (shaded). Measurements are a starting point for a relaxed unisex fit. Manufacturer to confirm against their own block and grading, and flag anything that doesn't suit the fabric. Final measurements are approved on the fit sample.</p>`;

const colourRow = () => `
  <div class="cw">${colours
    .map(
      (c) =>
        `<div class="sw"><div class="chip" style="background:${c.marl ? `repeating-linear-gradient(45deg,#9EA1A3 0 2px,#B3B6B8 2px 4px)` : c.hex}"></div><div><b>${c.name}</b><br><span>Embroidery: ${c.thread}</span></div></div>`
    )
    .join("")}</div>`;

const details = (items) => `<ol class="det">${items.map((t) => `<li>${t}</li>`).join("")}</ol>`;

const fabricBox = (main, rib) => `
  <div class="box">
    <h4>Fabric</h4>
    <p><b>Main:</b> ${main}</p>
    <p><b>Rib:</b> ${rib}</p>
  </div>`;

const MAIN_FABRIC =
  "100% cotton loopback (French terry), target <b>450–480 gsm</b>, brushed or unbrushed back to be confirmed on swatch. Pre-shrunk / garment-washed; max. shrinkage 3% length and width after 5 washes.";
const RIB = "1×1 rib, 95% cotton / 5% elastane, heavyweight, dyed to match body colour.";

// ---------- pages ----------
const pages = [];

// Cover
pages.push(`
<section class="page cover">
  <div class="cv-top">
    <div class="cv-wm">${wordmark}</div>
    <p class="eyebrow">Tech pack · Drop 01</p>
    <h1>Tracksuit sets &amp; hoodie</h1>
    <p class="lede">Four styles in one heavyweight cotton, cut to a relaxed unisex fit. The crewneck is sold as a matching set with either the straight-leg or the flare bottoms.</p>
  </div>
  <div class="cv-grid">
    <div class="cv-card"><div class="cv-art">${crewFront}</div><b>LY-001</b> Crewneck</div>
    <div class="cv-card"><div class="cv-art">${pantsFront}</div><b>LY-002</b> Straight-leg</div>
    <div class="cv-card"><div class="cv-art">${flareFront}</div><b>LY-004</b> Flare</div>
    <div class="cv-card"><div class="cv-art">${hoodFront}</div><b>LY-003</b> Hoodie</div>
    <div class="cv-info">
      <div><span>Brand</span>LOYTH, London</div>
      <div><span>Sizes</span>S, M, L, XL (sample size M)</div>
      <div><span>Colours</span>Black, Grey marl, Brown</div>
      <div><span>Fabric</span>100% cotton loopback, 450–480 gsm</div>
      <div><span>Version</span>${VERSION}</div>
      <div><span>Date</span>${DATE}</div>
      <div><span>Contact</span>[YOUR NAME · EMAIL · PHONE]</div>
    </div>
  </div>
</section>`);

// Crewneck
pages.push(`
<section class="page">
  ${header("LY-001 Crewneck · Design", "LY-001", 2)}
  <div class="two">
    <div class="flats"><figure>${crewFront}<figcaption>Front</figcaption></figure><figure>${crewBack}<figcaption>Back</figcaption></figure></div>
    <div class="side">
      <h4>Construction details</h4>
      ${details([
        "Crew neck in 1×1 rib, 2.5 cm finished height, twin-needle coverstitch at seam. Self-fabric back-neck tape.",
        "<b>LT mark embroidered</b> on wearer's left chest: 5.5 cm wide, centre 18 cm below HPS and 9 cm from centre front. Dot in cobalt thread.",
        "Dropped shoulder. Seams overlocked (4-thread) and topstitched with twin-needle coverstitch.",
        "Hem rib 7 cm, 1×1 rib, no side vents.",
        "Cuff rib 7 cm, 1×1 rib.",
        "Main woven label at centre back neck; size label below; care label in left side seam, 10 cm above hem.",
      ])}
      ${fabricBox(MAIN_FABRIC, RIB)}
      <p class="note">Must match LY-002 bottoms exactly in colour: <b>cut from the same fabric lot and dyed in the same batch</b>.</p>
    </div>
  </div>
</section>`);

pages.push(`
<section class="page">
  ${header("LY-001 Crewneck · Measurements & colours", "LY-001", 3)}
  <div class="two">
    <div>${pomTable(crewPOM, TOPS_NOTE)}</div>
    <div class="side">
      <h4>Colourways</h4>${colourRow()}
      <div class="box"><h4>Embroidery</h4><p>LT mark, 5.5 cm wide, flat satin stitch, density to suit heavy fabric. Use backing that does not show through or pucker. Supplier to send an embroidery strike-off for approval.</p></div>
      <div class="box"><h4>Measuring</h4><p>All measurements in cm, garment laid flat, after washing. HPS = high point shoulder (where shoulder seam meets neck rib).</p></div>
    </div>
  </div>
</section>`);

// Bottoms
pages.push(`
<section class="page">
  ${header("LY-002 Straight-leg bottoms · Design", "LY-002", 4)}
  <div class="two">
    <div class="flats pants"><figure>${pantsFront}<figcaption>Front</figcaption></figure><figure>${pantsBack}<figcaption>Back</figcaption></figure></div>
    <div class="side">
      <h4>Construction details</h4>
      ${details([
        "Waistband 4.5 cm, enclosed elastic (3.5 cm) with self-fabric cover. Waistband in main fabric, not rib.",
        "Flat cotton drawcord (1 cm), colour-matched, with matt metal tips, through two metal eyelets at centre front. Drawcord stitched at centre back so it can't pull out.",
        "Two side-seam pockets, 17 cm opening, pocket bags in self-fabric.",
        "<b>LT mark embroidered</b> on wearer's left front thigh: 4 cm wide, centre 10 cm below waistband and 8 cm from side seam.",
        "<b>True straight leg:</b> knee and leg opening nearly the same width. No taper, no cuffs, no elastic at the ankle.",
        "Hem turned 3 cm, finished with twin-needle coverstitch.",
        "One back patch pocket on wearer's right, 14 × 15 cm, twin-needle topstitch.",
      ])}
      ${fabricBox(MAIN_FABRIC, "Not used on this style.")}
      <p class="note">Must match LY-001 crewneck exactly in colour: <b>same fabric lot, same dye batch</b>.</p>
    </div>
  </div>
</section>`);

pages.push(`
<section class="page">
  ${header("LY-002 Straight-leg bottoms · Measurements & colours", "LY-002", 5)}
  <div class="two">
    <div>${pomTable(pantsPOM, PANTS_NOTE)}</div>
    <div class="side">
      <h4>Colourways</h4>${colourRow()}
      <div class="box"><h4>Embroidery</h4><p>LT mark, 4 cm wide, flat satin stitch. Same thread colours as the crewneck so the set matches.</p></div>
      <div class="box"><h4>Fit notes</h4><p>Relaxed through the hip and thigh, then straight down to the hem. The hem should fall cleanly onto the shoe, not gather or bunch.</p></div>
    </div>
  </div>
</section>`);

// Flare bottoms
pages.push(`
<section class="page">
  ${header("LY-004 Flare bottoms · Design", "LY-004", 6)}
  <div class="two">
    <div class="flats pants"><figure>${flareFront}<figcaption>Front</figcaption></figure><figure>${flareBack}<figcaption>Back</figcaption></figure></div>
    <div class="side">
      <h4>Construction details</h4>
      ${details([
        "Waistband 4.5 cm, enclosed elastic (3.5 cm) with self-fabric cover. Same as LY-002.",
        "Flat cotton drawcord (1 cm), colour-matched, matt metal tips, two metal eyelets at centre front. Stitched at centre back.",
        "Two side-seam pockets, 17 cm opening, pocket bags in self-fabric.",
        "<b>LT mark embroidered</b> on wearer's left front thigh: 4 cm wide, centre 10 cm below waistband and 8 cm from side seam.",
        "<b>Flare leg:</b> relaxed at the hip, slimmer through the thigh and knee, then widening evenly from the knee to the hem. No cuffs, no ankle elastic.",
        "Hem turned 3 cm, twin-needle coverstitch. Cut long so the hem stacks on the shoe.",
        "<b>Side slit at hem:</b> 8 cm on the outside seam of each leg, edges turned and coverstitched, bartack at the top.",
        "One back patch pocket on wearer's right, 14 × 15 cm, twin-needle topstitch.",
      ])}
      ${fabricBox(MAIN_FABRIC, "Not used on this style.")}
      <p class="note">Same fabric and colours as LY-001 and LY-002, so it can be sold as a set with the crewneck too.</p>
    </div>
  </div>
</section>`);

pages.push(`
<section class="page">
  ${header("LY-004 Flare bottoms · Measurements & colours", "LY-004", 7)}
  <div class="two">
    <div>${pomTable(flarePOM, FLARE_NOTE)}</div>
    <div class="side">
      <h4>Colourways</h4>${colourRow()}
      <div class="box"><h4>Embroidery</h4><p>LT mark, 4 cm wide, flat satin stitch. Same thread colours as the other styles.</p></div>
      <div class="box"><h4>Fit notes</h4><p>Close but not tight through the thigh and knee, then a clear flare to the hem. The hem should stack gently on the shoe and the slit should open slightly over the shoe. Not a wide-leg or bootcut jean shape.</p></div>
    </div>
  </div>
</section>`);

// Hoodie
pages.push(`
<section class="page">
  ${header("LY-003 Hoodie · Design", "LY-003", 8)}
  <div class="two">
    <div class="flats"><figure>${hoodFront}<figcaption>Front</figcaption></figure><figure>${hoodBack}<figcaption>Back</figcaption></figure></div>
    <div class="side">
      <h4>Construction details</h4>
      ${details([
        "Double-layer hood (self-lined), crossover at centre front neck. Structured, so it holds its shape.",
        "Flat cotton drawcord (1.2 cm), colour-matched, with matt metal tips, through matt metal eyelets.",
        "<b>LT mark embroidered</b> at centre chest: 6.5 cm wide, centre 22 cm below HPS. Dot in cobalt thread.",
        "Kangaroo pocket in self-fabric, twin-needle topstitch, bartacks at pocket openings.",
        "Hem rib 7 cm, 1×1 rib.",
        "Cuff rib 7 cm, 1×1 rib. Dropped shoulder, seams overlocked and coverstitched.",
        "Centre-back hood seam, coverstitched. Main label at centre back neck; care label in left side seam.",
      ])}
      ${fabricBox(MAIN_FABRIC, RIB)}
    </div>
  </div>
</section>`);

pages.push(`
<section class="page">
  ${header("LY-003 Hoodie · Measurements & colours", "LY-003", 9)}
  <div class="two">
    <div>${pomTable(hoodPOM, TOPS_NOTE)}</div>
    <div class="side">
      <h4>Colourways</h4>${colourRow()}
      <div class="box"><h4>Embroidery</h4><p>LT mark, 6.5 cm wide, flat satin stitch. Supplier to send an embroidery strike-off for approval.</p></div>
      <div class="box"><h4>Fit notes</h4><p>Relaxed and slightly boxy. Should sit just below the hip; the hood should stand up slightly on its own, not collapse flat.</p></div>
    </div>
  </div>
</section>`);

// Labels, trims, packaging
pages.push(`
<section class="page">
  ${header("Labels, trims & packaging · All styles", "ALL", 10)}
  <div class="three">
    <div class="box lab">
      <h4>1. Main neck label</h4>
      <div class="label-art main"><div class="wm sm">${wordmark.replace(/#1B1B1B/g, "#E9E6DF")}</div><span>LONDON</span></div>
      <p>Woven damask, black background, stone (off-white) text. Approx. 5 × 2 cm, end-folded, stitched at centre back neck on all four sides.</p>
    </div>
    <div class="box lab">
      <h4>2. Size + care labels</h4>
      <div class="label-art care"><b>M</b><span>100% COTTON<br>Machine wash 30°C inside out<br>Do not tumble dry<br>Cool iron, not on embroidery<br>Do not bleach · Do not dry clean<br>MADE IN [COUNTRY]</span></div>
      <p>Size label: woven, under main label. Care label: printed satin, left side seam, 10 cm above hem. Include fibre content and country of origin (required for UK sale).</p>
    </div>
    <div class="box lab">
      <h4>3. Numbered label (optional, to confirm)</h4>
      <div class="label-art num"><span>No. ____</span><span>Began: ______________</span></div>
      <p>Printed label inside the left side seam with a blank line the owner can write on with a fabric pen. Each piece numbered in sequence. <b>Please quote with and without this label.</b></p>
    </div>
  </div>
  <div class="three" style="margin-top:14px">
    <div class="box"><h4>Trims</h4><p>Drawcords: flat cotton, colour-matched, matt metal tips (gunmetal). Eyelets: matt metal (gunmetal). Elastic: 3.5 cm, enclosed in waistband. Thread: colour-matched polyester core-spun.</p></div>
    <div class="box"><h4>Hang tag</h4><p>Heavy uncoated card, stone colour, LOYTH wordmark front, "Wear it like a beginning." on back. Attached with black cotton string at the main label. Artwork to follow.</p></div>
    <div class="box"><h4>Packaging</h4><p>Each piece folded and packed in a recyclable polybag with suffocation warning and size sticker. Sets (LY-001 + LY-002 or LY-004) packed separately, matched by size and colour.</p></div>
  </div>
</section>`);

// Quote & sample request
pages.push(`
<section class="page">
  ${header("Quotation & sample request", "ALL", 11)}
  <div class="two">
    <div>
      <h4>Please quote for</h4>
      <table class="pom q">
        <thead><tr><th class="l">Style</th><th>Colours</th><th>Sizes</th><th>Sample cost</th><th>Unit price at MOQ</th><th>MOQ per colour</th></tr></thead>
        <tbody>
          <tr><td class="l">LY-001 Crewneck</td><td>3</td><td>S–XL</td><td></td><td></td><td></td></tr>
          <tr><td class="l">LY-002 Straight-leg bottoms</td><td>3</td><td>S–XL</td><td></td><td></td><td></td></tr>
          <tr><td class="l">LY-004 Flare bottoms</td><td>3</td><td>S–XL</td><td></td><td></td><td></td></tr>
          <tr><td class="l">LY-003 Hoodie</td><td>3</td><td>S–XL</td><td></td><td></td><td></td></tr>
        </tbody>
      </table>
      <h4 style="margin-top:18px">Please also confirm</h4>
      ${details([
        "Lead time for samples, and for bulk production after sample approval.",
        "Fabric options you can offer at 450–480 gsm loopback, with swatches and lab dips for Black, Grey marl and Brown.",
        "Price difference with and without the numbered inside label.",
        "Embroidery strike-off cost and time.",
        "Payment terms, and shipping cost to London, UK.",
      ])}
    </div>
    <div class="side">
      <h4>Approval steps</h4>
      ${details([
        "Fabric swatches + lab dips (colour) approved.",
        "Embroidery strike-off approved.",
        "Fit sample in size M, all four styles, in one colour.",
        "Wash test: 5 washes at 30°C, check shrinkage and shape.",
        "Pre-production sample in each colour approved.",
        "Bulk production.",
      ])}
      <div class="box"><h4>Contact</h4><p>LOYTH, London<br>[YOUR NAME]<br>[EMAIL] · [PHONE]</p></div>
    </div>
  </div>
</section>`);

const css = `
@page { size: A4 landscape; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; font-family: Inter, Arial, sans-serif; color: ${INK}; font-size: 10.5px; line-height: 1.45; }
.page { width: 297mm; height: 210mm; padding: 11mm 12mm; page-break-after: always; overflow: hidden; display: flex; flex-direction: column; gap: 10px; }
h1 { font-family: 'Space Grotesk', Arial, sans-serif; font-size: 40px; margin: 6px 0 0; letter-spacing: -0.02em; }
h4 { margin: 0 0 6px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; }
p { margin: 0 0 6px; }
.eyebrow { margin: 18px 0 0; font-weight: 600; letter-spacing: 0.3em; text-transform: uppercase; color: ${COBALT}; font-size: 11px; }
.lede { font-size: 13px; color: #48443D; max-width: 560px; margin-top: 8px; }
.hd { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid ${INK}; padding-bottom: 7px; }
.hd-l { display: flex; align-items: center; gap: 14px; }
.wm { height: 16px; }
.wm.sm { height: 13px; }
.hd-t { font-family: 'Space Grotesk', Arial, sans-serif; font-size: 15px; font-weight: 700; }
.hd-r { display: flex; gap: 16px; font-size: 9.5px; font-weight: 600; }
.hd-r span { display: block; font-weight: 500; color: #6A655C; text-transform: uppercase; letter-spacing: 0.08em; font-size: 8px; }
.two { display: grid; grid-template-columns: 1.25fr 1fr; gap: 22px; flex: 1; min-height: 0; }
.three { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.flats { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: end; align-self: center; }
.flats.pants { padding: 0 36px; }
figure { margin: 0; text-align: center; }
figcaption { margin-top: 4px; font-weight: 600; letter-spacing: 0.15em; text-transform: uppercase; font-size: 9px; color: #6A655C; }
.side { display: flex; flex-direction: column; gap: 10px; }
.det { margin: 0; padding-left: 18px; }
.det li { margin-bottom: 4px; }
.det li::marker { color: ${COBALT}; font-weight: 700; }
.box { border: 1px solid #CFCAC0; border-radius: 4px; padding: 9px 11px; background: #FAF9F6; }
.box p:last-child { margin: 0; }
.note { font-size: 9.5px; color: #48443D; }
.pom { width: 100%; border-collapse: collapse; font-size: 10px; }
.pom th { background: ${INK}; color: #fff; font-weight: 600; padding: 5px 6px; text-align: center; }
.pom td { border-bottom: 1px solid #DDD8CE; padding: 4.5px 6px; text-align: center; }
.pom .l { text-align: left; }
.pom td.c { font-weight: 700; color: ${COBALT}; }
.pom td.base { background: #EEF0FB; font-weight: 600; }
.pom + .note { margin-top: 8px; }
.q td { height: 26px; }
.cw { display: flex; flex-direction: column; gap: 6px; }
.sw { display: flex; gap: 10px; align-items: center; }
.sw span { color: #6A655C; font-size: 9.5px; }
.chip { width: 34px; height: 34px; border-radius: 4px; border: 1px solid #bbb; flex: 0 0 auto; }
.cover { background: #E9E6DF; justify-content: space-between; }
.cv-wm { height: 34px; }
.cv-grid { display: grid; grid-template-columns: 1fr 0.72fr 0.72fr 1fr 1.05fr; gap: 16px; align-items: end; }
.cv-card { background: #fff; border-radius: 6px; padding: 12px; text-align: center; font-size: 11px; }
.cv-art { height: 250px; display: flex; align-items: center; justify-content: center; margin-bottom: 6px; }
.cv-art svg { height: 100%; width: auto; }
.cv-info { display: flex; flex-direction: column; gap: 7px; font-size: 11px; font-weight: 600; }
.cv-info span { display: block; font-weight: 500; font-size: 8.5px; letter-spacing: 0.1em; text-transform: uppercase; color: #6A655C; }
.lab p { margin-top: 8px; }
.label-art { height: 86px; border-radius: 3px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; }
.label-art.main { background: #111; color: #E9E6DF; font-size: 7px; letter-spacing: 0.4em; }
.label-art.care { background: #fff; border: 1px dashed #999; flex-direction: row; gap: 14px; font-size: 8.5px; line-height: 1.4; }
.label-art.care b { font-size: 22px; font-family: 'Space Grotesk', Arial, sans-serif; }
.label-art.num { background: #fff; border: 1px dashed #999; align-items: flex-start; padding: 0 18px; font-family: 'Space Grotesk', Arial, sans-serif; font-size: 13px; font-weight: 700; }
`;

const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>LOYTH Tech Pack · Drop 01</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet">
<style>${css}</style></head><body>${pages.join("\n")}</body></html>`;

(async () => {
  const htmlPath = path.join(OUT, "LOYTH-Tech-Pack-Drop-01.html");
  fs.writeFileSync(htmlPath, html);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("file://" + htmlPath, { waitUntil: "networkidle" }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: path.join(OUT, "LOYTH-Tech-Pack-Drop-01.pdf"), format: "A4", landscape: true, printBackground: true });
  if (process.argv.includes("--png")) {
    await page.setViewportSize({ width: 1123, height: 794 });
    const n = await page.locator(".page").count();
    for (let i = 0; i < n; i++) await page.locator(".page").nth(i).screenshot({ path: path.join(process.argv[process.argv.indexOf("--png") + 1], `p${i + 1}.png`) });
  }
  await browser.close();
  console.log("Built", n0());
  function n0() { return "LOYTH-Tech-Pack-Drop-01.pdf"; }
})();

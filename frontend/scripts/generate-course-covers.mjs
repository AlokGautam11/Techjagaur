import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const output = path.resolve('public/images/courses');
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
async function logo(name, x, y, size) {
  const source = await fs.readFile(path.resolve('public/images/technologies', name + '.svg'));
  return `<image href="data:image/svg+xml;base64,${source.toString('base64')}" x="${x}" y="${y}" width="${size}" height="${size}"/>`;
}
function text(value, x, y, size = 24, color = '#dbece6', weight = 500, family = 'Arial, sans-serif') {
  return `<text x="${x}" y="${y}" fill="${color}" font-family="${family}" font-size="${size}" font-weight="${weight}">${escape(value)}</text>`;
}
function panel(x, y, width, height, fill = '#183d43') {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="20" fill="${fill}" stroke="#ffffff36" stroke-width="2"/>`;
}
function chrome(x, y, width) {
  return `<path d="M${x + 20} ${y}h${width - 40}q20 0 20 20v24H${x}V${y + 20}q0-20 20-20" fill="#ffffff12"/><circle cx="${x + 23}" cy="${y + 23}" r="5" fill="#eea184"/><circle cx="${x + 42}" cy="${y + 23}" r="5" fill="#e8c47f"/><circle cx="${x + 61}" cy="${y + 23}" r="5" fill="#87baa5"/>`;
}
const specifications = [
  { key: 'full-stack', title: ['Full Stack', 'Development'], subtitle: 'Build complete web applications', label: 'Code. Connect. Deploy.', base: '#10393e', accent: '#efc981', art: async () => {
    let svg = panel(754, 174, 433, 278) + chrome(754, 174, 433);
    svg += `<rect x="778" y="242" width="140" height="174" rx="9" fill="#83b8a133"/><rect x="937" y="242" width="223" height="59" rx="9" fill="#dfbc7955"/>`;
    for (let i = 0; i < 3; i++) svg += `<rect x="${937 + i * 77}" y="318" width="68" height="98" rx="8" fill="#ffffff12"/>`;
    svg += panel(688, 384, 318, 164, '#0d292f') + text('GET /api/your-ideas', 712, 430, 20, '#e6c785', 500, 'monospace') + text('{ ready: true,', 712, 470, 19, '#a8d9c4', 500, 'monospace') + text('  status: 200 }', 712, 503, 19, '#a8d9c4', 500, 'monospace');
    svg += await logo('react', 1084, 478, 94); return svg;
  } },
  { key: 'ai-data', title: ['Python &', 'Data Science'], subtitle: 'Find patterns. Turn data into insight.', label: 'Explore. Analyse. Understand.', base: '#182f4d', accent: '#9cd7de', art: async () => {
    let svg = panel(738, 164, 452, 367, '#203d5d') + chrome(738, 164, 452);
    svg += `<path d="M778 235v239h362" stroke="#c9e0eb66" stroke-width="2" fill="none"/>`;
    for (let i = 0; i < 4; i++) svg += `<path d="M778 ${261 + i * 53}h360" stroke="#ffffff12"/>`;
    const heights = [70, 105, 90, 158, 137, 196];
    heights.forEach((height, i) => { svg += `<rect x="${800 + i * 51}" y="${474 - height}" width="30" height="${height}" rx="6" fill="${i % 2 ? '#8fd1c2' : '#d4bb80'}" opacity=".9"/>`; });
    svg += `<path d="m812 368 52-43 51 17 51-78 52 18 51-60" fill="none" stroke="#f8fbff" stroke-width="4"/>`;
    svg += panel(680, 464, 139, 126, '#e8f0ee') + await logo('python', 706, 483, 88); return svg;
  } },
  { key: 'cybersecurity', title: ['Cybersecurity', 'Basics'], subtitle: 'Understand risks. Protect systems.', label: 'Networking. Linux. Defence.', base: '#102e3f', accent: '#8dd7c3', art: async () => {
    let svg = `<g fill="none" stroke="#7bb8b44d" stroke-width="3"><path d="M965 185v-44M812 345H715m250 145v84m147-229h94M851 239l-74-58m303 58 73-58M851 454l-74 58m303-58 73 58"/></g>`;
    for (const [x, y] of [[965, 135], [704, 345], [965, 585], [1216, 345], [767, 173], [1163, 173], [767, 522], [1163, 522]]) svg += `<circle cx="${x}" cy="${y}" r="14" fill="#b3d7c9" stroke="#ffffff55" stroke-width="5"/>`;
    svg += `<path d="m965 195 140 58v115c0 94-140 156-140 156s-140-62-140-156V253Z" fill="#1b4e56" stroke="#c1e1cf" stroke-width="5"/><path d="m965 218 119 49v101c0 67-119 132-119 132s-119-65-119-132V267Z" fill="none" stroke="#ffffff20" stroke-width="2"/><rect x="914" y="331" width="103" height="88" rx="13" fill="#ebce92"/><path d="M933 333v-29a33 33 0 0 1 66 0v29" fill="none" stroke="#ebce92" stroke-width="11"/><circle cx="966" cy="369" r="10" fill="#17424b"/><path d="M966 375v16" stroke="#17424b" stroke-width="7"/>`; return svg;
  } },
  { key: 'python', title: ['Python', 'Programming'], subtitle: 'Your first language. Endless possibilities.', label: 'Logic. Functions. Automation.', base: '#20384b', accent: '#f3d273', art: async () => {
    let svg = panel(755, 163, 433, 354, '#f3f5ef');
    svg += `<rect x="755" y="163" width="433" height="52" rx="20" fill="#e4ebeb"/>` + text('hello_python.py', 781, 197, 19, '#3e6172', 600, 'monospace');
    svg += await logo('python', 881, 236, 165);
    svg += text('def build_your_future():', 781, 438, 19, '#295a7b', 600, 'monospace') + text('    return "I can code."', 781, 472, 19, '#477a56', 500, 'monospace');
    svg += panel(701, 489, 289, 88, '#2c5b72') + text('>>> Hello, possibilities!', 721, 541, 18, '#fff0b5', 600, 'monospace'); return svg;
  } },
  { key: 'java', title: ['Java', 'Masterclass'], subtitle: 'Strong foundations. Structured thinking.', label: 'Objects. Collections. Problem solving.', base: '#422c30', accent: '#f0bd85', art: async () => {
    let svg = panel(778, 162, 400, 391, '#f2eee7') + await logo('java', 901, 187, 157);
    svg += `<path d="M979 377v35m-110 0h220m-220 0v26m110-26v26m110-26v26" stroke="#91765c" stroke-width="3" fill="none"/>`;
    for (const [x, value] of [[818, 'Class'], [928, 'Object'], [1038, 'Method']]) svg += `<rect x="${x}" y="439" width="103" height="65" rx="9" fill="#dce6e8" stroke="#b7cacf"/>` + text(value, x + 10, 478, 19, '#284d62', 600);
    svg += panel(701, 487, 192, 87, '#5f3d3c') + text('Java + OOP', 725, 539, 23, '#ffdb9f', 600, 'monospace'); return svg;
  } },
  { key: 'frontend', title: ['Frontend', 'Development'], subtitle: 'Create interfaces people love to use.', label: 'HTML. CSS. JavaScript. React.', base: '#273e47', accent: '#edc39e', art: async () => {
    let svg = panel(729, 170, 452, 322, '#f5f4ee') + chrome(729, 170, 452);
    svg += `<rect x="752" y="229" width="406" height="33" rx="6" fill="#dce8df"/><rect x="752" y="278" width="213" height="121" rx="9" fill="#b7d2c2"/><rect x="982" y="278" width="176" height="18" rx="5" fill="#5b7d70"/><rect x="982" y="309" width="146" height="10" rx="5" fill="#c4cfc7"/><rect x="982" y="332" width="160" height="10" rx="5" fill="#c4cfc7"/><rect x="982" y="366" width="110" height="33" rx="7" fill="#bd8a5c"/>`;
    for (let i = 0; i < 3; i++) svg += `<rect x="${752 + i * 139}" y="418" width="127" height="49" rx="7" fill="#e4e9de"/>`;
    svg += panel(1054, 365, 147, 216, '#163e44') + `<rect x="1070" y="385" width="116" height="170" rx="10" fill="#e8eee6"/><rect x="1081" y="400" width="94" height="63" rx="6" fill="#7db2a1"/>`;
    svg += await logo('html5', 739, 513, 63) + await logo('css3', 822, 513, 63) + await logo('react', 911, 515, 63); return svg;
  } },
  { key: 'robotics-iot', title: ['Robotics', '& IoT'], subtitle: 'Connect code to the physical world.', label: 'Sensors. Circuits. Connected devices.', base: '#2c3c30', accent: '#d7db9d', art: async () => {
    let svg = `<g stroke="#a5c99f66" stroke-width="4" fill="none"><path d="M886 250h-90v-61h-64m316 61h89v-61h61M886 414h-97v97h-55m314-97h86v97h64M965 234v-72m0 264v136"/></g>`;
    for (const [x, y] of [[729, 189], [1198, 189], [729, 511], [1198, 511], [965, 148], [965, 577]]) svg += `<circle cx="${x}" cy="${y}" r="12" fill="#c5ce91"/>`;
    svg += `<rect x="850" y="238" width="232" height="228" rx="22" fill="#254f3c" stroke="#b6cfa1" stroke-width="3"/><rect x="882" y="270" width="168" height="162" rx="14" fill="#142e28" stroke="#577a58" stroke-width="2"/>`;
    for (let i = 0; i < 6; i++) svg += `<path d="M${873 + i * 37} 224v14m0 228v14M836 ${258 + i * 37}h14m232 0h14" stroke="#e0d6a0" stroke-width="7"/>`;
    svg += `<rect x="912" y="316" width="109" height="77" rx="13" fill="#e2e6bf"/><circle cx="942" cy="348" r="10" fill="#244936"/><circle cx="991" cy="348" r="10" fill="#244936"/><path d="M945 375h42m-20-62v-19" stroke="#244936" stroke-width="5" stroke-linecap="round"/><circle cx="967" cy="288" r="8" fill="#dfb66f"/><path d="M919 193a67 67 0 0 1 94 0m-77 15a43 43 0 0 1 60 0" stroke="#e3daa4" stroke-width="5" stroke-linecap="round" fill="none"/>`; return svg;
  } },
  { key: 'c-cpp', title: ['C & C++', 'Programming'], subtitle: 'Build the foundations behind software.', label: 'Memory. Algorithms. Performance.', base: '#1c354c', accent: '#a8d5ec', art: async () => {
    let svg = `<path d="m963 178 159 92v183l-159 92-159-92V270Z" fill="#285f8b" stroke="#a3cdeb" stroke-width="4"/><path d="m963 201 138 80v159l-138 79-138-79V281Z" fill="#1e4669" stroke="#ffffff20" stroke-width="2"/>`;
    svg += text('C++', 851, 403, 100, '#f0f8ff', 700, 'Arial, sans-serif');
    svg += panel(706, 459, 304, 110, '#112c42') + text('int main() {', 730, 500, 21, '#91c7e5', 500, 'monospace') + text('  return 0;', 730, 535, 21, '#dfc98e', 500, 'monospace'); return svg;
  } },
];

await fs.mkdir(output, { recursive: true });
const previews = [];
for (const spec of specifications) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><defs><linearGradient id="wash" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${spec.base}"/><stop offset="1" stop-color="#0d252d"/></linearGradient><pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0v48" fill="none" stroke="#ffffff" stroke-opacity=".035"/></pattern></defs><rect width="1280" height="720" fill="url(#wash)"/><rect width="1280" height="720" fill="url(#grid)"/><circle cx="985" cy="354" r="275" stroke="${spec.accent}" stroke-opacity=".12" fill="none"/><circle cx="985" cy="354" r="245" stroke="#ffffff" stroke-opacity=".06" fill="none"/>${text('TECHJAGUAR ACADEMY', 66, 104, 19, spec.accent, 700)}<rect x="66" y="174" width="52" height="5" rx="2" fill="${spec.accent}"/>${spec.title.map((line, index) => text(line, 62, 296 + index * 86, 68, index ? spec.accent : '#ffffff', 700)).join('')}${text(spec.subtitle, 66, 446, 22, '#d5e5df')}${text(spec.label, 66, 494, 19, '#adc7bf')}${await spec.art()}<path d="M66 615h1148" stroke="#ffffff20"/>${text('Hands-on learning. Built around your next step.', 66, 655, 18, '#adc7bf')}${text('REWA  /  486001', 1010, 655, 17, spec.accent, 600)}</svg>`;
  const file = path.join(output, `${spec.key}-cover-v1.webp`);
  await sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile(file);
  previews.push(await sharp(file).resize(480, 270).toBuffer());
  console.log(`${spec.key}: ${path.relative(process.cwd(), file)}`);
}
const sheet = await sharp({ create: { width: 960, height: 1080, channels: 3, background: '#ffffff' } }).composite(previews.map((input, index) => ({ input, left: index % 2 * 480, top: Math.floor(index / 2) * 270 }))).webp({ quality: 90 }).toBuffer();
await fs.writeFile(path.join(output, 'course-covers-preview.webp'), sheet);

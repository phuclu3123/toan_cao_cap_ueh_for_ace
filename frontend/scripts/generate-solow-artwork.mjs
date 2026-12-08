import { writeFile } from 'node:fs/promises';

// Original M4A artwork: a stone path that accumulates into a quiet upper terrace.
// Orthographic geometry, face lighting, engravings and seeded paper texture are
// drawn here so the cover stays editable without a stock image or design tool.
const project = (u, v, z = 0) => [790 + (u - v) * 1.12, 475 + (u + v) * 0.49 - z];
const point = coordinates => coordinates.map(value => Number(value.toFixed(2))).join(',');
const polygon = (vertices, fill, extra = '') => `<polygon points="${vertices.map(point).join(' ')}" fill="${fill}" ${extra}/>`;
const line = (a, b, color, opacity = 1, width = 1) => `<path d="M${point(a)}L${point(b)}" fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="${width}"/>`;

function stone(u, v, width, depth, height, base = 0, accent = false) {
  const a = project(u, v, base + height);
  const b = project(u + width, v, base + height);
  const c = project(u + width, v + depth, base + height);
  const d = project(u, v + depth, base + height);
  const b0 = project(u + width, v, base);
  const c0 = project(u + width, v + depth, base);
  const d0 = project(u, v + depth, base);
  const parts = [
    polygon([d, c, c0, d0], accent ? 'url(#amber-front)' : 'url(#stone-front)'),
    polygon([b, c, c0, b0], accent ? 'url(#amber-side)' : 'url(#stone-side)'),
    polygon([a, b, c, d], accent ? 'url(#amber-top)' : 'url(#stone-top)')
  ];
  // Closely spaced engraved strata follow each face, rather than screen coordinates.
  for (let z = base + 4; z < base + height; z += 5) {
    parts.push(line(project(u, v + depth, z), project(u + width, v + depth, z), accent ? '#fff0b0' : '#f5ead5', .22));
    parts.push(line(project(u + width, v, z), project(u + width, v + depth, z), accent ? '#5d230d' : '#1c2c66', .22));
  }
  for (let x = 6; x < width; x += 6) {
    parts.push(line(project(u + x, v + 2, base + height + .1), project(u + x, v + depth - 2, base + height + .1), accent ? '#fff9d0' : '#fffdf0', .25));
  }
  parts.push(line(a, b, '#ffffff', .64, 1.15), line(a, d, '#ffffff', .4), line(b, c, '#fff8e6', .5));
  return `<g>${parts.join('')}</g>`;
}

const floor = [];
// Perspective floor, deliberately interrupted around the sculpture's footprint.
for (let u = -760; u <= 900; u += 96) floor.push(line(project(u, -1000, -36), project(u, 1000, -36), '#c7dbff', .11));
for (let v = -760; v <= 900; v += 96) floor.push(line(project(-1000, v, -36), project(1000, v, -36), '#c7dbff', .11));

// Three broad turns form one ascending, open courtyard. The diminishing rises
// are an abstract reference to accumulation approaching a steady state.
const blocks = [
  [-270, 96, 410, 76, 62],
  [64, -78, 76, 174, 118],
  [-194, -154, 334, 76, 169],
  [-270, -154, 76, 174, 210],
  [-270, 20, 240, 76, 242],
  [-106, -52, 76, 72, 266],
  [-106, -128, 172, 76, 282]
];
// Paint from back to front; these independently lit solid faces need no 3D runtime.
const ordered = [...blocks].sort((left, right) => (left[0] + left[1]) - (right[0] + right[1]));
const architecture = ordered.map(args => stone(...args)).join('');
const contactShadows = blocks.map(([u, v, width, depth, height]) => polygon([
  project(u, v, -10), project(u + width, v, -10),
  project(u + width + height * .7, v + height * .28, -10),
  project(u + width + height * .7, v + depth + height * .28, -10),
  project(u, v + depth, -10)
], '#14295b', 'opacity=".16"')).join('');

let seed = 81;
const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const flecks = Array.from({ length: 1250 }, () => `<path d="M${(random() * 1600).toFixed(1)} ${(random() * 900).toFixed(1)}h${(.25 + random() * 1.5).toFixed(1)}" stroke="${random() > .55 ? '#f6eadb' : '#0e1843'}" stroke-width=".65" opacity="${(.08 + random() * .12).toFixed(2)}"/>`).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" role="img" aria-labelledby="title description">
<title id="title">Solow — Tích lũy thành hình</title>
<desc id="description">Một công trình điêu khắc bằng các bậc đá sáng uốn quanh khoảng sân mở, tiến dần lên khối màu hổ phách. Nền xanh lam có bóng đổ, nét khắc và chất liệu in hạt.</desc>
<defs>
  <linearGradient id="ground" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#4265e8"/><stop offset=".46" stop-color="#2544d7"/><stop offset="1" stop-color="#122d9c"/></linearGradient>
  <radialGradient id="light" cx=".25" cy=".12" r=".88"><stop stop-color="#87a6ff" stop-opacity=".35"/><stop offset="1" stop-color="#1934ba" stop-opacity="0"/></radialGradient>
  <linearGradient id="stone-top" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff9e9"/><stop offset="1" stop-color="#d4d8d3"/></linearGradient>
  <linearGradient id="stone-front" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#aeb9c6"/><stop offset=".55" stop-color="#8195b1"/><stop offset="1" stop-color="#4e6892"/></linearGradient>
  <linearGradient id="stone-side" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#354f7a"/><stop offset="1" stop-color="#172c5e"/></linearGradient>
  <linearGradient id="amber-top" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe4a4"/><stop offset="1" stop-color="#f8ae4c"/></linearGradient>
  <linearGradient id="amber-front" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e78a32"/><stop offset="1" stop-color="#ba4d25"/></linearGradient>
  <linearGradient id="amber-side" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a94f26"/><stop offset="1" stop-color="#7d3023"/></linearGradient>
  <filter id="soft-shadow" x="-30%" y="-40%" width="180%" height="200%"><feGaussianBlur stdDeviation="19"/></filter>
  <filter id="contact-shadow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2"/></filter>
  <filter id="paper" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" stitchTiles="stitch" seed="31" result="fibers"/><feColorMatrix in="fibers" type="saturate" values="0" result="pigment"/><feComposite in="SourceGraphic" in2="pigment" operator="arithmetic" k1="0" k2="1" k3=".28" k4="-.14" result="print"/><feComposite in="print" in2="SourceGraphic" operator="in"/></filter>
</defs>
<g filter="url(#paper)">
<rect width="1600" height="900" fill="url(#ground)"/>
<rect width="1600" height="900" fill="url(#light)"/>
<g>${floor.join('')}</g>
<g transform="translate(126 76) scale(.84)">
<path d="M420 536L1035 261 1460 567 845 890Z" fill="#0b1e69" opacity=".36" filter="url(#soft-shadow)"/>
<path d="M514 623L1008 407 1398 630 906 849Z" fill="#0a1954" opacity=".18"/>
<g>${stone(-352, -245, 760, 590, 20, -31)}</g>
<g filter="url(#contact-shadow)">${contactShadows}</g>
<g>${architecture}</g>
${stone(-60, -111, 88, 45, 68, 282, true)}
</g>
<g fill="#e9efff" opacity=".68" font-family="Arial,Helvetica,sans-serif" font-size="18" font-weight="700"><text x="90" y="100" letter-spacing="2">M4A</text><text x="1510" y="100" text-anchor="end" font-size="14" font-weight="400" letter-spacing="1.8">SOLOW / GROWTH STUDIES</text></g>
</g>
<g>${flecks}</g>
</svg>`;

const destination = new URL('../public/images/courses/solow.svg', import.meta.url);
await writeFile(destination, svg, 'utf8');
console.log('Wrote original M4A Solow artwork (1600 × 900).');

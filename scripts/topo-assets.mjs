// Generates the topographic contour textures used as brand backgrounds.
// Run: node scripts/topo-assets.mjs   (outputs public/brand/topo-*.svg)
import { writeFile } from "node:fs/promises";

const W = 1200, H = 800;

function rng(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function contours(seed, peaks) {
  const rand = rng(seed);
  const out = [];
  for (const p of peaks) {
    const phases = Array.from({ length: 4 }, () => rand() * Math.PI * 2);
    const amps = [0.16, 0.09, 0.05, 0.03].map((a) => a * (0.7 + rand() * 0.6));
    const freqs = [2, 3, 5, 7];
    for (let ring = 1; ring <= p.rings; ring++) {
      const steps = 72;
      let d = "";
      for (let i = 0; i <= steps; i++) {
        const th = (i / steps) * Math.PI * 2;
        let k = 1;
        for (let j = 0; j < 4; j++) k += amps[j] * Math.sin(freqs[j] * th + phases[j] + ring * 0.11);
        const r = ring * p.spacing * k;
        const x = p.cx * W + r * Math.cos(th);
        const y = p.cy * H + r * Math.sin(th) * 0.82;
        d += `${i ? "L" : "M"}${Math.round(x)} ${Math.round(y)}`;
      }
      out.push(d + "Z");
    }
  }
  return out;
}

const presets = {
  a: [7, [{ cx: 0.78, cy: 0.3, rings: 14, spacing: 34 }, { cx: 0.12, cy: 0.95, rings: 9, spacing: 38 }]],
  b: [11, [{ cx: 0.25, cy: 0.25, rings: 12, spacing: 36 }, { cx: 0.9, cy: 0.9, rings: 10, spacing: 40 }]],
  c: [23, [{ cx: 0.55, cy: 0.55, rings: 16, spacing: 32 }]],
};

for (const [name, [seed, peaks]] of Object.entries(presets)) {
  const d = contours(seed, peaks).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><path d="${d}" fill="none" stroke="#fff" stroke-width="1.5"/></svg>`;
  await writeFile(`public/brand/topo-${name}.svg`, svg);
  console.log(`topo-${name}.svg`, (svg.length / 1024).toFixed(1), "KB");
}

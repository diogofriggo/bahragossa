// the pictures of edificio trovador, see trovador.py.
import { canvasMap } from "./surfaces.js";

const noise = (i) => { const v = Math.sin(i * 78.3) * 43758.5; return v - Math.floor(v); };
const fill = (c, color, x, y, w, h) => { c.fillStyle = color; c.fillRect(x, y, w, h); };
const speck = (c, w, h, count, tones) => { for (let i = 0; i < count; i++) fill(c, tones[i % tones.length], noise(i) * w, noise(i + 0.4) * h, 1 + noise(i + 0.7) * 2, 1 + noise(i + 0.2) * 2); };
const glass = (c, x, y, w, h, top = "#5b86b4", low = "#1d3f73") => {
  const g = c.createLinearGradient(x, y, x, y + h); g.addColorStop(0, top); g.addColorStop(1, low); c.fillStyle = g; c.fillRect(x, y, w, h);
};
// a stretch of the ground floor: 6.1 m wide, 4.6 m high, 80 dots a metre. y counts up from the street.
const bay = (draw) => canvasMap(488, 368, (c, w, h) => {
  fill(c, "#a3a09a", 0, 0, w, h); speck(c, w, h, 2600, ["#8d8a84", "#b7b4ad", "#96938d"]);
  const rect = (color, x, y, a, b) => fill(c, color, x * 80, h - (y + b) * 80, a * 80, b * 80);
  for (const y of [1.15, 3.75]) rect("#85827c", 0, y, 6.1, 0.02);
  for (const x of [0, 1.03, 5.07]) rect("#85827c", x, 0, 0.02, 4.6);
  draw(rect, (x, y, a, b) => glass(c, x * 80, h - (y + b) * 80, a * 80, b * 80, "#6f8a88", "#33474a"));
});

export function trovador(material) {
  // two rows of slabs, each 1.88 m wide and just under a metre high. polished, so it takes the light of the sky.
  material.trovStone = { map: canvasMap(512, 266, (c, w, h) => {
    fill(c, "#dac5a8", 0, 0, w, h);
    for (let i = 0; i < 4; i++) fill(c, noise(i + 3) > 0.5 ? "#e4d1b630" : "#ccb69930", (i % 2) * 256, i < 2 ? 0 : 133, 256, 133);
    speck(c, w, h, 5000, ["#c6af93", "#eadbc4", "#b9a288", "#e0cdb2"]);
    fill(c, "#8f8074", 0, 132, w, 2); fill(c, "#a3948799", 0, 0, 1.5, h); fill(c, "#a3948799", 256, 0, 1.5, h);
  }), roughness: 0.42 };
  // four panes of 1.25 m, some with their blinds down.
  material.trovGlass = { map: canvasMap(512, 154, (c, w, h) => {
    for (let k = 0; k < 4; k++) {
      glass(c, k * 128, 0, 128, h, "#4d6c8f", "#1d3350");
      if (k === 1) for (let x = 8; x < 120; x += 9) fill(c, "#9fb6cc38", k * 128 + x, 0, 4, h);
      if (k === 3) fill(c, "#9fb6cc30", k * 128, 0, 128, 62);
    }
    for (let k = 0; k < 4; k++) fill(c, "#9aa3a8", k * 128, 0, 6, h);
    fill(c, "#868f94", 0, 0, w, 6); fill(c, "#868f94", 0, h - 6, w, 6);
  }), roughness: 0.12, metalness: 0.45, envMapIntensity: 1.2 };
  material.trovWindows = { map: bay((rect, pane) => {
    rect("#6e6c67", 1.05, 1.15, 4.0, 2.6);
    pane(1.15, 1.2, 3.8, 2.4); rect("#cdd3c455", 1.15, 1.2, 3.8, 1.9);
    for (const x of [1.1, 2.35, 3.65, 4.92]) rect("#54585a", x, 1.2, 0.07, 2.4);
    rect("#54585a", 1.1, 3.0, 3.85, 0.06);
  }), roughness: 0.5 };
  material.trovGate = { map: bay((rect, pane) => {
    rect("#6e6c67", 0.55, 1.15, 1.2, 2.2); pane(0.65, 1.2, 1.0, 2.05);
    rect("#4a4643", 2.5, 0, 3.3, 3.75);
    rect("#2b2523", 2.6, 0, 1.6, 3.6); for (let x = 2.62; x < 4.15; x += 0.1) rect("#51433d", x, 0.05, 0.045, 3.5); rect("#1b1716", 3.38, 0, 0.04, 3.6);
    pane(4.3, 0.1, 1.45, 3.5); rect("#54585a", 4.98, 0.1, 0.06, 3.5); rect("#54585a", 4.3, 2.3, 1.45, 0.06);
  }), roughness: 0.5 };
  material.trovCafe = { map: bay((rect, pane) => {
    pane(0.5, 0.1, 5.1, 3.4); rect("#e8c98a44", 0.5, 1.8, 5.1, 1.2);
    for (const x of [0.45, 1.7, 2.95, 4.2, 5.55]) rect("#33383a", x, 0, 0.08, 3.5);
    rect("#33383a", 0.45, 2.5, 5.15, 0.07); rect("#b8202a", 0.45, 3.5, 5.18, 0.4);
  }), roughness: 0.35 };
  material.trovDoors = { map: canvasMap(440, 368, (c, w, h) => {
    fill(c, "#3a2a28", 0, 0, w, h); glass(c, 60, 110, 320, 258, "#5c6b6c", "#1f2a2d"); fill(c, "#e9c98a55", 60, 110, 320, 60);
    for (const x of [56, 136, 216, 296, 376]) fill(c, "#a9adac", x, 106, 6, 262);
    fill(c, "#a9adac", 56, 104, 326, 6); fill(c, "#a9adac", 56, 172, 326, 5);
    for (const x of [206, 230]) fill(c, "#e2e4e2", x, 250, 4, 50);
  }), roughness: 0.35 };
  material.trovTeal = { map: canvasMap(256, 128, (c, w, h) => { glass(c, 0, 0, w, h, "#6fa3a6", "#4b8288"); fill(c, "#39595d", 0, 0, 4, h); fill(c, "#8fb5b6", 0, 0, w, 3); }), roughness: 0.2, metalness: 0.2 };
  material.trovGrey = { map: canvasMap(256, 256, (c, w, h) => { fill(c, "#a3a09a", 0, 0, w, h); speck(c, w, h, 2200, ["#8d8a84", "#b7b4ad", "#96938d"]); }), roughness: 0.6 };
  material.trovTiles = { map: canvasMap(256, 256, (c, w, h) => { fill(c, "#cfc1b1", 0, 0, w, h); speck(c, w, h, 900, ["#c3b4a4", "#dacdbe"]); for (let k = 0; k < 256; k += 43) { fill(c, "#b5a696", k, 0, 1, h); fill(c, "#b5a696", 0, k, w, 1); } }), roughness: 0.9 };
  material.trovSolar = { map: canvasMap(256, 256, (c, w, h) => { fill(c, "#1b2436", 0, 0, w, h); for (let k = 0; k < 256; k += 32) { fill(c, "#2f3b52", k, 0, 1, h); fill(c, "#2f3b52", 0, k, w, 1); } for (const k of [0, 128]) fill(c, "#aab1b8", k, 0, 4, h); fill(c, "#aab1b8", 0, 0, w, 4); }), roughness: 0.25, metalness: 0.3 };
  material.trovCooler = { map: canvasMap(128, 128, (c, w, h) => { fill(c, "#b9bcba", 0, 0, w, h); c.fillStyle = "#33383a"; c.beginPath(); c.arc(64, 64, 48, 0, 7); c.fill(); c.strokeStyle = "#7c8280"; c.lineWidth = 3; for (const r of [16, 32]) { c.beginPath(); c.arc(64, 64, r, 0, 7); c.stroke(); } }), roughness: 0.6 };
  Object.assign(material, {
    trovCap: { color: 0xd3bfa3, roughness: 0.6 }, trovFrame: { color: 0x7d8589, roughness: 0.5 }, trovSoffit: { color: 0x3b2c30, roughness: 0.6 },
    trovRed: { color: 0x5a1a22, roughness: 0.35 }, trovSign: { color: 0xc01f2b, roughness: 0.4 }, trovPale: { color: 0xc9cbc8, roughness: 0.8 },
    trovMembrane: { color: 0xb4b9ba, roughness: 0.9 }, trovDark: { color: 0x1a1d20, roughness: 0.9 }, trovSteel: { color: 0xa7adb0, roughness: 0.4, metalness: 0.5 },
    trovGlobe: { color: 0xe9e4d2, roughness: 0.2 },
  });
}

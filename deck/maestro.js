// the pictures of the sports centre alberto maestro, see maestro.py.
import { canvasMap } from "./surfaces.js";

const noise = (i) => { const v = Math.sin(i * 91.7) * 43758.5; return v - Math.floor(v); };
// a wall: 8 m wide, 24 m high, 32 dots a metre. y counts metres up from the street.
const tall = (draw) => canvasMap(256, 768, (c) => draw((color, x, y, w, h) => { c.fillStyle = color; c.fillRect(x * 32, 768 - (y + h) * 32, w * 32, h * 32); }));

// pale stone in broad courses with a groove between them.
function stone(rect, low, high) {
  rect("#c3b8a2", 0, low, 8, high - low);
  for (let i = 0; i < 90; i++) rect(noise(i) > 0.5 ? "#cbc1ac55" : "#b5aa9455", noise(i + 0.3) * 8, low + noise(i + 0.6) * (high - low - 0.4), 0.3 + noise(i + 0.2), 0.12);
  for (let y = Math.ceil(low); y < high; y++) rect("#9f947f", 0, y, 8, 0.07);
}
function metal(rect, low, high) {
  rect("#b3bac0", 0, low, 8, high - low);
  for (let y = low; y < high - 0.1; y += 0.25) { rect("#8f979e", 0, y, 8, 0.07); rect("#c9cfd3", 0, y + 0.15, 8, 0.05); }
}
function glass(rect, low, high, wide = 2, step = 1.1) {
  rect("#5d7787", 0, low, 8, high - low);
  for (let x = 0; x < 8; x += wide) for (let y = low; y < high - 0.05; y += step) if (noise(x * 7 + y * 3) > 0.45) rect(noise(x + y) > 0.6 ? "#86a3b2" : "#4a6170", x, y, wide, Math.min(step, high - y));
  for (let x = 0; x < 8; x += wide) rect("#e6e9e9", x, low, 0.1, high - low);
  for (let y = low; y < high; y += step) rect("#e6e9e9", 0, y, 8, 0.09);
}

export function maestro(material) {
  const wall = (draw, more) => ({ map: tall(draw), roughness: 0.8, ...more });
  // towards the avenue: windows low in the stone, a band of white louvres, windows, and glass below the edge of the roof.
  material.maeEast = wall((rect) => {
    stone(rect, 0, 11.3);
    rect("#4d565a", 0, 2.4, 8, 0.8); for (let x = 0; x < 8; x += 1.6) rect("#cfc8b8", x, 2.4, 0.12, 0.8);
    rect("#dcdfdf", 0, 4.4, 8, 2.3); for (let y = 4.5; y < 6.6; y += 0.16) rect("#9da4a7", 0, y, 8, 0.06);
    for (const x of [2, 6]) rect("#c5cacb", x, 4.4, 0.08, 2.3);
    glass(rect, 8.2, 9.6, 1.6, 0.7);
    glass(rect, 11.3, 14.6, 2, 1.1);
    rect("#e4e7e8", 0, 14.6, 8, 9.4);
  });
  material.maeEnd = wall((rect) => { stone(rect, 0, 10.6); metal(rect, 10.6, 24); });
  material.maeLow = wall((rect) => { stone(rect, 0, 24); glass(rect, 1, 2.9, 2, 1.9); });
  material.maeFront = wall((rect) => { stone(rect, 0, 24); glass(rect, 0.2, 2.9, 1.6, 1.35); glass(rect, 5.6, 7, 2, 1.4); rect("#e0e2e0", 0, 10.6, 8, 0.7); });
  // concrete with a tall window.
  material.maeTower = wall((rect) => {
    rect("#a9a9a4", 0, 0, 8, 24); for (let y = 0; y < 24; y += 2.7) rect("#93938e", 0, y, 8, 0.05);
    const pane = (x) => { rect("#5d7787", x, 0.3, 2.4, 13); for (let y = 0.3; y < 13.3; y += 1.3) { if (noise(x + y) > 0.5) rect("#86a3b2", x, y, 1.2, 1.3); rect("#e6e9e9", x, y, 2.4, 0.09); } for (const d of [0, 1.2, 2.3]) rect("#e6e9e9", x + d, 0.3, 0.09, 13); };
    pane(0.8); pane(4.8);
  });
  material.maeCourt = wall((rect) => { rect("#bdb9ae", 0, 0, 8, 24); for (let y = 0; y < 9; y += 1.5) rect("#a39f94", 0, y, 8, 0.05); metal(rect, 9, 24); });
  material.maeStone = { map: canvasMap(128, 128, (c, w, h) => {
    c.fillStyle = "#c3b8a2"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { c.fillStyle = noise(i) > 0.5 ? "#cbc1ac66" : "#b5aa9466"; c.fillRect(noise(i + 0.3) * w, noise(i + 0.6) * h, 12, 4); }
    c.fillStyle = "#9f947f"; for (let y = 0; y < h; y += 32) c.fillRect(0, y, w, 2);
  }), roughness: 0.85 };
  // ribs half a metre apart, four metres a picture.
  material.maeRoof = { map: canvasMap(256, 64, (c, w, h) => {
    c.fillStyle = "#bcc1c5"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) { c.fillStyle = "#8f969b"; c.fillRect(x, 0, 3, h); c.fillStyle = "#d5d9dc"; c.fillRect(x + 3, 0, 3, h); }
  }), roughness: 0.45, metalness: 0.25 };
  material.maeRound = { map: canvasMap(256, 256, (c) => {
    c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fillStyle = "#8d8471"; c.fill();
    c.beginPath(); c.arc(128, 128, 112, 0, 7); c.save(); c.clip();
    c.fillStyle = "#7f929d"; c.fillRect(0, 0, 256, 256);
    c.fillStyle = "#c3cacd"; for (let x = 6; x < 256; x += 20) c.fillRect(x, 0, 6, 256);
    c.fillStyle = "#39464d"; for (const x of [70, 108, 146]) c.fillRect(x, 96, 24, 56);
    c.restore();
  }), alphaTest: 0.5, roughness: 0.5 };
  material.maeName = { map: canvasMap(1024, 128, (c, w, h) => {
    c.fillStyle = "#4b4a46"; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "600 40px Futura, 'Century Gothic', Arial, sans-serif"; c.fillText("CENTRO DEPORTIVO MUNICIPAL", w / 2, 30, w - 20);
    c.font = "700 72px Futura, 'Century Gothic', Arial, sans-serif"; c.fillText("ALBERTO MAESTRO", w / 2, 88, w - 20);
  }), alphaTest: 0.4, roughness: 0.6 };
  // one metre of wire.
  material.maeMesh = { map: canvasMap(128, 128, (c, w, h) => {
    c.strokeStyle = "#93a097"; c.lineWidth = 2.4;
    for (let i = -w; i < w * 2; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.moveTo(i, 0); c.lineTo(i - h, h); c.stroke(); }
  }), alphaTest: 0.3, roughness: 0.6 };
  material.maePane = { color: 0x9fc0c4, transparent: true, opacity: 0.28, depthWrite: false, roughness: 0.1 };
  const plain = { maeBlue: 0x6f9bc4, maeNavy: 0x47709f, maeDeep: 0x34479a, maeRed: 0xa1443a, maeGreen: 0x76897a, maeTurf: 0x7f8c78 };
  for (const [key, color] of Object.entries(plain)) material[key] = { color, roughness: 0.92 };
  // worn asphalt.
  material.maeLot = { map: canvasMap(256, 256, (c, w, h) => {
    c.fillStyle = "#74757a"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1500; i++) { c.fillStyle = noise(i) > 0.5 ? "#80818666" : "#68696e66"; c.fillRect(noise(i + 0.3) * w, noise(i + 0.6) * h, 3, 3); }
  }), roughness: 0.95 };
  material.maeShade = { color: 0xa9d3d8, roughness: 0.8 };
  const water = (base, light) => ({ map: canvasMap(256, 256, (c, w, h) => {
    c.fillStyle = base; c.fillRect(0, 0, w, h); c.strokeStyle = light; c.lineWidth = 2;
    for (let i = 0; i < 70; i++) { const x = noise(i) * w, y = noise(i + 0.5) * h; c.beginPath(); c.arc(x, y, 8 + noise(i + 0.2) * 14, i, i + 1.6); c.stroke(); }
  }), roughness: 0.08, metalness: 0.1, envMapIntensity: 1.1 });
  material.maeWater = water("#5cb9d6", "#8fd6e8aa");
  material.maePale = water("#a3d3ec", "#cdeaf6aa");
}

// the pictures of paseo de la independencia, see independencia.py: windows, balconies, and the shop fronts cut out of street photos.
import { canvasMap } from "./surfaces.js";
import { paseo } from "./paseo.js";
import { pilar } from "./pilar.js";
import { streets } from "./streets.js";

const noise = (i) => { const v = Math.sin(i * 127.1) * 43758.5; return v - Math.floor(v); };
const rect = (c, ink, x, y, w, h) => { c.fillStyle = ink; c.fillRect(x, y, w, h); };
const glass = (c, x, y, w, h, top = "#5d6f7a", low = "#171c20") => {
  const g = c.createLinearGradient(x, y, x + w * 0.6, y + h); g.addColorStop(0, top); g.addColorStop(0.55, low); g.addColorStop(1, "#2b3338");
  c.fillStyle = g; c.fillRect(x, y, w, h);
};

// the places are CELLS in independencia.py.
const windows = () => canvasMap(2048, 1024, (c) => {
  rect(c, "#d8ccb0", 0, 0, 2048, 1024);
  // a tall door to a balcony, with brown folding shutters. the lower half of the blind is up.
  rect(c, "#2a1a15", 0, 0, 256, 512); glass(c, 62, 14, 132, 498); rect(c, "#8a8377", 62, 14, 132, 150);
  for (let y = 18; y < 160; y += 9) rect(c, "#6f695f", 62, y, 132, 2);
  for (const x of [4, 200]) { rect(c, "#4a2c24", x, 8, 52, 504); for (let y = 20; y < 500; y += 8) rect(c, "#33201a", x + 6, y, 40, 3); rect(c, "#5a382e", x + 24, 8, 3, 504); }
  rect(c, "#2a1a15", 124, 14, 8, 498); rect(c, "#2a1a15", 62, 164, 132, 7);
  // white joinery
  const sash = (x, y, w, h, n, bars) => {
    rect(c, "#eeece4", x, y, w, h);
    const wide = (w - 10) / n;
    for (let k = 0; k < n; k++) for (let j = 0; j < bars.length - 1; j++) glass(c, x + 9 + k * wide, y + 8 + bars[j] * (h - 12), wide - 9, (bars[j + 1] - bars[j]) * (h - 12) - 8, "#93a5ad", "#38454c");
  };
  sash(256, 0, 256, 512, 2, [0, 0.24, 0.5, 0.76]); rect(c, "#eeece4", 270, 392, 228, 112); for (const x of [282, 392]) { rect(c, "#d5d2c6", x, 404, 96, 90); rect(c, "#f6f4ee", x + 8, 412, 80, 74); }
  sash(512, 0, 384, 512, 4, [0, 0.26, 0.74]); rect(c, "#f2f0e8", 512, 384, 384, 128); for (let x = 524; x < 890; x += 22) rect(c, "#cfcbbe", x, 398, 9, 100);
  // small windows
  rect(c, "#3b3430", 896, 0, 256, 256); rect(c, "#a59f92", 910, 12, 228, 96); for (let y = 16; y < 104; y += 9) rect(c, "#87817a", 910, y, 228, 2); glass(c, 910, 110, 110, 134); glass(c, 1028, 110, 110, 134);
  rect(c, "#3a2a22", 896, 256, 256, 256); glass(c, 912, 270, 102, 230, "#6b7a80"); glass(c, 1034, 270, 102, 230, "#6b7a80");
  rect(c, "#26292c", 1152, 0, 128, 512); for (let k = 0; k < 4; k++) glass(c, 1162, 8 + k * 126, 108, 116, "#46525a");
  // brown brick house: a window under a stone lintel, a loggia in the shade
  rect(c, "#c4b495", 1280, 0, 256, 512); rect(c, "#352923", 1306, 66, 204, 420); rect(c, "#8f8678", 1316, 76, 184, 130); for (let y = 80; y < 204; y += 9) rect(c, "#777064", 1316, y, 184, 2); glass(c, 1316, 210, 88, 268); glass(c, 1412, 210, 88, 268);
  rect(c, "#c4b495", 1536, 0, 256, 512); c.fillStyle = "#1b1613"; c.beginPath(); c.moveTo(1560, 512); c.lineTo(1560, 130); c.arc(1664, 130, 104, Math.PI, 0); c.lineTo(1768, 512); c.fill(); glass(c, 1600, 200, 128, 312, "#3d474c", "#121517");
  rect(c, "#6a6458", 1792, 0, 256, 512); for (let y = 10; y < 512; y += 14) rect(c, "#554f45", 1792, y, 256, 4);
  // ten metres of dark curtain wall, one storey
  rect(c, "#39444c", 0, 512, 1024, 340);
  for (let k = 0; k < 9; k++) { const x = k * 113.8 + 5; glass(c, x, 520, 103, 232, noise(k) > 0.6 ? "#a9bcc4" : "#7890a0", noise(k + 4) > 0.5 ? "#33424d" : "#4d5f6b"); if (noise(k + 9) > 0.45) rect(c, "#c9cdc855", x, 520, 103, 60 + noise(k) * 120); rect(c, "#4b5862", x, 760, 103, 84); }
  // balustrade
  rect(c, "#e4dbc4", 1024, 512, 512, 128);
  for (let x = 1030; x < 1530; x += 26) { rect(c, "#6d6656", x + 14, 530, 10, 92); rect(c, "#f2ead6", x + 2, 530, 7, 92); }
  // garlands round an arch
  rect(c, "#e3dccb", 1024, 640, 512, 256); c.strokeStyle = "#b9ae97"; c.lineWidth = 16; c.beginPath(); c.arc(1280, 900, 190, Math.PI, 0); c.stroke(); c.strokeStyle = "#f7f2e6"; c.lineWidth = 7; c.beginPath(); c.arc(1280, 896, 206, Math.PI, 0); c.stroke();
  for (let i = 0; i < 90; i++) { c.fillStyle = i % 2 ? "#b3a78f" : "#faf5e9"; c.beginPath(); c.arc(1034 + noise(i) * 492, 650 + noise(i + 31) * 90, 5 + noise(i + 7) * 7, 0, 7); c.fill(); }
  // the windows over the shops, and the attic
  rect(c, "#8b7f69", 1536, 512, 512, 256); for (let k = 0; k < 4; k++) glass(c, 1546 + k * 125, 524, 113, 232, "#8a9290", "#2c3334");
  rect(c, "#ece8de", 1536, 768, 256, 256); glass(c, 1562, 790, 96, 220); glass(c, 1670, 790, 96, 220);
});

// a square of balcony rail: thin bars, a scroll at the foot.
const rail = () => canvasMap(256, 256, (c, w) => {
  c.clearRect(0, 0, 256, 256); c.fillStyle = c.strokeStyle = "#15140f";
  c.fillRect(0, 2, w, 12); c.fillRect(0, 60, w, 6); c.fillRect(0, 238, w, 10);
  for (let x = 8; x < w; x += 32) c.fillRect(x, 2, 7, 246);
  c.lineWidth = 6; for (let x = 0; x < w; x += 64) { c.beginPath(); c.arc(x + 43, 200, 17, 0, 7); c.stroke(); c.beginPath(); c.arc(x + 43, 37, 13, 0, 7); c.stroke(); }
});

const blocks = (stone, joint, high) => canvasMap(256, 256, (c) => {
  rect(c, joint, 0, 0, 256, 256);
  for (let r = 0; r * high < 256; r++) for (let k = -1; k < 3; k++) rect(c, stone[(r * 5 + k * 3 + 9) % stone.length], k * 128 + (r % 2) * 64 + 1, r * high + 1, 126, high - 2);
  for (let i = 0; i < 700; i++) rect(c, noise(i) > 0.5 ? "#ffffff0d" : "#0000000d", noise(i + 0.4) * 256, noise(i + 0.7) * 256, 5, 3);
});
const bricks = (inks, joint) => canvasMap(512, 512, (c) => {
  rect(c, joint, 0, 0, 512, 512);
  for (let r = 0; r < 32; r++) for (let k = -1; k < 9; k++) rect(c, inks[Math.floor(noise(r * 17 + ((k + 9) % 8)) * inks.length)], k * 64 + (r % 2) * 32 + 1, r * 16 + 1, 62, 14);
});

export function independencia(material) {
  material.inWindow = { map: windows(), roughness: 0.45, metalness: 0.05 };
  material.inRail = { map: rail(), alphaTest: 0.4, side: 2, roughness: 0.6 };
  const photo = canvasMap(2048, 2048, (c) => rect(c, "#8f8574", 0, 0, 2048, 2048)), sheet = photo.image, image = new Image();
  image.onload = () => { sheet.getContext("2d").drawImage(image, 0, 0); photo.image = sheet; photo.needsUpdate = true; };
  image.src = new URL("independencia.webp", import.meta.url).href;
  // the photos were taken in the shade of the porch, and shops have light of their own.
  material.inPhoto = { map: photo, emissiveMap: photo, emissive: 0xffffff, emissiveIntensity: 0.25, roughness: 0.5 };
  material.inStone = { map: blocks(["#c8bca3", "#c1b49a", "#cfc4ac", "#c5b99f"], "#a0947c", 64), roughness: 0.9 };
  material.inPlinth = { map: blocks(["#a39c8e", "#9b9486", "#aaa395"], "#857e71", 128), roughness: 0.9 };
  material.inAshlar = { map: blocks(["#d3c9b2", "#cec3ab", "#d8cfb9"], "#aca188", 51.2), roughness: 0.9 };
  material.inYellow = { map: bricks(["#c3b48a", "#bcac82", "#cabc94"], "#cdc3a4"), roughness: 0.95 };
  material.inBrick = { map: bricks(["#8f4c3e", "#854538", "#985647"], "#a07c6e"), roughness: 0.95 };
  material.inBrown = { map: bricks(["#96664f", "#8b5d48", "#a07059"], "#a58e7c"), roughness: 0.95 };
  const plain = { inCream: 0xd6cdb8, inWhite: 0xd9d4c8, inPink: 0xb07c70, inPale: 0xcdb9b2, inCeiling: 0xe2dccd, inWood: 0x3d2a20, inBlack: 0x17181a, inSlate: 0x46525b, inTile: 0x9a5a40, inRoof: 0x9d968a };
  for (const [name, color] of Object.entries(plain)) material[name] = { color, roughness: 0.88 };
  material.inMetal = { color: 0xb9cbd0, roughness: 0.45, metalness: 0.3 };
  material.inSteel = { color: 0xa9adaf, roughness: 0.45, metalness: 0.5 };
  material.inGlow = { color: 0xf4e3bd, emissive: 0xffd79a, emissiveIntensity: 0.6, roughness: 0.5 };
  paseo(material, blocks, bricks);
  streets(material, blocks, bricks);
  pilar(material);
}

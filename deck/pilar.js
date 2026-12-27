// what the basílica del pilar is made of, see pilar.py: brick of three tones, glazed tiles in rhombs, scales of lead, photos of its sculpture.
import { canvasMap } from "./surfaces.js";
import { noise, box, dot } from "./paseo.js";

// flat bricks as in aragón: 32 cm long, 4 cm high, wide joints. four metres to a picture.
const bricks = (inks, joint) => canvasMap(1024, 1024, (c) => {
  box(c, joint, 0, 0, 1024, 1024);
  for (let r = 0; r < 64; r++) for (let k = -1; k < 13; k++) {
    box(c, inks[Math.floor(noise(r * 13 + ((k + 12) % 12) * 1.7) * inks.length)], k * 85.33 + (r % 2) * 42.7 + 1.5, r * 16 + 1.5, 82, 13);
  }
  for (let i = 0; i < 260; i++) box(c, noise(i) > 0.5 ? "#ffffff09" : "#0000000a", noise(i + 0.4) * 1024, noise(i + 0.7) * 1024, 60 + noise(i + 0.2) * 90, 14);
});
const ashlar = (inks, joint) => canvasMap(512, 512, (c) => {
  box(c, joint, 0, 0, 512, 512);
  for (let r = 0; r < 8; r++) for (let k = -1; k < 5; k++) box(c, inks[Math.floor(noise(r * 7 + ((k + 4) % 4) * 3.1) * inks.length)], k * 128 + (r % 2) * 64 + 0.8, r * 64 + 0.8, 126.4, 62.4);
  for (let i = 0; i < 900; i++) box(c, noise(i) > 0.5 ? "#ffffff0c" : "#00000010", noise(i + 0.4) * 512, noise(i + 0.7) * 512, 3 + noise(i + 0.1) * 6, 2);
});
// one face of an octagonal dome: rhombs around its middle, rings of blue, white, yellow and green, and a hem of white and green.
const rhombs = () => canvasMap(1024, 1024, (c) => {
  const B = "#24489a", W = "#ece9dc", Y = "#dba423", G = "#1f6a3c", n = 32, rows = 32, s = 1024 / n, inks = [B, B, W, Y, Y, G, W, B, Y, W, B, B, Y, W, G, W, B, Y, W, B];
  for (let r = 0; r < rows; r++) for (let k = 0; k < n; k++) {
    const x = Math.abs(k - n / 2 + 0.5), y = Math.abs(r - 14.5);
    let ink = inks[Math.min(inks.length - 1, Math.floor(x * 0.86 + y * 0.72))];
    if (r > 29) ink = r === 31 ? G : W;
    box(c, ink, k * s, r * s, s, s);
    const shade = c.createLinearGradient(k * s, 0, (k + 1) * s, 0);
    shade.addColorStop(0, "#00000080"); shade.addColorStop(0.35, "#ffffff30"); shade.addColorStop(0.6, "#ffffff10"); shade.addColorStop(1, "#00000080");
    box(c, shade, k * s, r * s, s, s); box(c, "#00000055", k * s, (r + 1) * s - 3, s, 3);
  }
});
// rows of white, blue, yellow and green tiles along a small roof.
const stripes = () => canvasMap(256, 256, (c) => {
  const inks = ["#1f6a3c", "#ece9dc", "#24489a", "#ece9dc", "#dba423", "#ece9dc", "#1f6a3c", "#ece9dc"];
  for (let r = 0; r < 8; r++) for (let k = 0; k < 16; k++) { box(c, inks[(r + (k % 4 < 2 ? 0 : 1)) % 8], k * 16, r * 32, 16, 32); box(c, "#00000060", k * 16, r * 32, 3, 32); box(c, "#ffffff40", k * 16 + 6, r * 32, 4, 32); box(c, "#00000040", k * 16, r * 32 + 29, 16, 3); }
});
const scales = () => canvasMap(512, 512, (c) => {
  box(c, "#5f5c57", 0, 0, 512, 512);
  for (let r = 0; r < 17; r++) for (let k = -1; k < 17; k++) {
    const x = k * 32 + (r % 2) * 16 + 16, y = r * 32 - 14;
    c.beginPath(); c.arc(x, y, 15.4, 0, 7); c.fillStyle = "#3c3a37"; c.fill();
    c.beginPath(); c.arc(x, y - 2.5, 14.4, 0, 7); c.fillStyle = ["#8a857c", "#7f7a72", "#958f84", "#77736d", "#8b8172"][Math.floor(noise(r * 19 + ((k + 16) % 16)) * 5)]; c.fill();
  }
});
const clay = () => canvasMap(512, 512, (c) => {
  for (let k = 0; k < 16; k++) for (let r = 0; r < 10; r++) {
    box(c, ["#a98f6d", "#9f8460", "#b39a78", "#957a58", "#ab8a64"][Math.floor(noise(k * 11 + r) * 5)], k * 32, r * 51.2, 32, 51.2);
    box(c, "#5b4732", k * 32, r * 51.2, 9, 51.2); box(c, "#ffffff22", k * 32 + 16, r * 51.2, 7, 51.2); box(c, "#0000003a", k * 32, r * 51.2 + 47, 32, 4);
  }
});
const lead = () => canvasMap(256, 256, (c) => {
  box(c, "#8b939a", 0, 0, 256, 256);
  for (let i = 0; i < 160; i++) box(c, noise(i) > 0.5 ? "#ffffff16" : "#2a323a18", noise(i + 0.4) * 256, noise(i + 0.7) * 256, 10, 40);
  for (let k = 0; k < 4; k++) { box(c, "#4d555c", k * 64, 0, 3, 256); box(c, "#c3cad0", k * 64 + 3, 0, 2, 256); }
});
const copper = () => canvasMap(256, 256, (c) => {
  box(c, "#2f7a62", 0, 0, 256, 256);
  for (let i = 0; i < 420; i++) box(c, ["#4d9a7f55", "#1f584955", "#6bb19444", "#23453c44"][i % 4], noise(i) * 256, noise(i + 0.5) * 256, 4 + noise(i + 0.2) * 8, 20 + noise(i + 0.9) * 60);
  for (let r = 0; r < 4; r++) box(c, "#1d4c40", 0, r * 64, 256, 3);
});
const clock = () => canvasMap(256, 256, (c) => {
  box(c, "#cbbd9f", 0, 0, 256, 256); dot(c, "#8d7c60", 128, 128, 126); dot(c, "#f1eee4", 128, 128, 116); dot(c, "#d9d5c8", 128, 128, 78); dot(c, "#f4f2ea", 128, 128, 75);
  c.fillStyle = "#1c1c1e"; c.font = "700 25px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle";
  "XII I II III IIII V VI VII VIII IX X XI".split(" ").forEach((t, k) => { c.save(); c.translate(128, 128); c.rotate((k * Math.PI) / 6); c.fillText(t, 0, -95); c.restore(); });
  for (const [turn, long, wide] of [[0.35, 58, 9], [2.1, 88, 6]]) { c.save(); c.translate(128, 128); c.rotate(turn); box(c, "#1c1c1e", -wide / 2, -long, wide, long + 14); c.restore(); }
});
// leaded glass, a metre to a picture.
const panes = (ink, bar) => canvasMap(128, 128, (c) => { for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { box(c, ink[Math.floor(noise(r * 5 + k) * ink.length)], k * 32, r * 32, 32, 32); } for (let k = 0; k < 4; k++) { box(c, bar, k * 32, 0, 2, 128); box(c, bar, 0, k * 32, 128, 2); } });
const carved = () => canvasMap(256, 256, (c) => {
  box(c, "#3a2a1c", 0, 0, 256, 256);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { box(c, "#1f150d", k * 64 + 5, r * 64 + 5, 54, 54); box(c, "#4f3a27", k * 64 + 9, r * 64 + 9, 46, 46); box(c, "#2c1f14", k * 64 + 16, r * 64 + 16, 32, 32); dot(c, "#5f4830", k * 64 + 32, r * 64 + 32, 11); }
});

// slabs of granite in three sizes, six metres to a picture.
const slabs = (inks, joint) => canvasMap(1024, 1024, (c) => {
  box(c, joint, 0, 0, 1024, 1024);
  for (let r = 0; r < 10; r++) for (let k = -1; k < 5; k++) box(c, inks[Math.floor(noise(r * 9 + ((k + 5) % 5) * 2.3) * inks.length)], k * 204.8 + (r % 2) * 102.4 + 1, r * 102.4 + 1, 203, 100.4);
  for (let i = 0; i < 5000; i++) box(c, noise(i) > 0.5 ? "#ffffff14" : "#00000014", noise(i + 0.4) * 1024, noise(i + 0.7) * 1024, 2, 2);
});
const slate = () => canvasMap(256, 512, (c) => { box(c, "#23261f", 0, 0, 256, 512); for (let r = 0; r < 6; r++) box(c, ["#3b4034", "#363b30", "#41463a"][r % 3], 0, r * 85.3 + 2, 256, 82); for (let i = 0; i < 700; i++) box(c, noise(i) > 0.5 ? "#6a705a22" : "#14161222", noise(i + 0.4) * 256, noise(i + 0.7) * 512, 14, 3); });
// two stars of eight points in a field of rhombs, a frame of black around them.
const stars = () => canvasMap(512, 512, (c) => {
  const R = "#a86455", W = "#d5d2ca", K = "#3c4043", n = 8, s = 512 / n, tri = (a, b, d, e, f, g, ink) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.lineTo(f, g); c.closePath(); c.fillStyle = ink; c.fill(); };
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) { const x = k * s, y = r * s; box(c, (r + k) % 2 ? R : W, x, y, s, s); tri(x, y, x + s, y, x + ((r + k) % 2 ? s : 0), y + s, (r + k) % 2 ? W : R); }
  for (const t of [0, Math.PI / 4]) { c.save(); c.translate(256, 256); c.rotate(t); box(c, K, -78, -78, 156, 156); c.restore(); }
  c.strokeStyle = K; c.lineWidth = 26; c.strokeRect(0, 0, 512, 512);
});

export function pilar(material) {
  const photo = canvasMap(2048, 2048, (c) => c.clearRect(0, 0, 2048, 2048)), sheet = photo.image, image = new Image();
  image.onload = () => { sheet.getContext("2d").drawImage(image, 0, 0); photo.image = sheet; photo.needsUpdate = true; };
  image.src = new URL("pilar.webp", import.meta.url).href;
  material.elPhoto = { map: photo, alphaTest: 0.5, roughness: 0.9 };
  material.elBrick = { map: bricks(["#b39c7c", "#aa9372", "#bca689", "#a38c6d", "#b59f82"], "#c6b599"), roughness: 0.95 };
  material.elRose = { map: bricks(["#b8977e", "#ad8b73", "#c2a48b", "#b39078"], "#d0b9a0"), roughness: 0.95 };
  material.elField = { map: bricks(["#bba688", "#b39e80", "#c2ae91", "#af997b"], "#cbbb9e"), roughness: 0.95 };
  material.elBrown = { map: bricks(["#86654a", "#7a5a41", "#927054", "#6f523b", "#8c6b50"], "#a08a6d"), roughness: 0.95 };
  material.elStone = { map: ashlar(["#b7a686", "#b3a181", "#bbaa8b", "#b5a484"], "#9f8f72"), roughness: 0.9 };
  material.elPlain = { color: 0xb9a88a, roughness: 0.9 };
  material.elDim = { color: 0x5d4c38, roughness: 1 };
  material.elDark = { color: 0x14110e, roughness: 1 };
  material.elTile = { map: rhombs(), roughness: 0.55 };
  material.elStripe = { map: stripes(), roughness: 0.55 };
  material.elGreen = { color: 0x1f5f3a, roughness: 0.3 };
  material.elScale = { map: scales(), roughness: 0.7, metalness: 0.15 };
  material.elLead = { map: lead(), roughness: 0.5, metalness: 0.35 };
  material.elIron = { color: 0x3d3a38, roughness: 0.55, metalness: 0.4 };
  material.elCopper = { map: copper(), roughness: 0.55, metalness: 0.2 };
  material.elGold = { color: 0xd8a02c, roughness: 0.25, metalness: 0.8 };
  material.elClay = { map: clay(), roughness: 0.9 };
  material.elClock = { map: clock(), roughness: 0.6 };
  material.elGlass = { map: panes(["#4d5f6b", "#566975", "#435560", "#60737e"], "#2a2d2f"), roughness: 0.25, metalness: 0.25 };
  material.elSlab = { map: slabs(["#8b8983", "#85837d", "#918f89", "#888680"], "#696862"), roughness: 0.8 };
  material.elBand = { map: slabs(["#6f554d", "#694f48", "#765b53"], "#54423c"), roughness: 0.8 };
  material.elEdge = { color: 0x55565a, roughness: 0.8 };
  material.elStars = { map: stars(), roughness: 0.45 };
  material.elSlate = { map: slate(), roughness: 0.6 };
  material.elCream = { color: 0xd4cbbb, roughness: 0.85 };
  material.elStoneWhite = { map: ashlar(["#cfc8b8", "#c8c1b0", "#d5cebf"], "#aaa392"), roughness: 0.8 };
  material.elConcrete = { color: 0xa8a59b, roughness: 0.9 };
  material.elYellow = { map: bricks(["#d9c491", "#d5bf8b", "#ddc998"], "#c4ac74"), roughness: 0.9 };
  material.elCopperDull = { color: 0x5a6a62, roughness: 0.6, metalness: 0.2 };
  material.elLonja = { map: bricks(["#a88b69", "#9d8160", "#b19573", "#947857"], "#bba888"), roughness: 0.95 };
  material.elLift = { map: panes(["#7fa89c", "#8ab3a6", "#759d92", "#93bbae"], "#39423f"), roughness: 0.2, metalness: 0.25 };
  material.elWood = { map: carved(), roughness: 0.75 };
}

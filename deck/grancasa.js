// the pictures of gran casa and of the lower floors of the world trade center, see grancasa.py.
import { canvasMap } from "./surfaces.js";

const noise = (i) => { const v = Math.sin(i * 127.1) * 43758.5; return v - Math.floor(v); };

function word(c, text, x, y, wide, font, size, color) {
  c.font = font.replace("%", size); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = color;
  c.save(); c.translate(x, y); c.scale(Math.min(1, wide / c.measureText(text).width), 1); c.fillText(text, 0, 0); c.restore();
}

// figures with eyes in strong colours and black lines on white tiles, in the manner of the mural above the south entrance.
function mural(c, x, y, w, h) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = "#f1efe8"; c.fillRect(x, y, w, h);
  c.fillStyle = "#d3d1c9"; for (let i = 0; i < w; i += 27) c.fillRect(x + i, y, 1, h); for (let i = 0; i < h; i += 27) c.fillRect(x, y + i, w, 1);
  const inks = ["#a8202c", "#6d4684", "#3b98b4", "#e08a2a", "#e6cf3f"];
  c.lineJoin = "round"; c.strokeStyle = "#17120f";
  for (let i = 0; i < 40; i++) {
    const cx = x + ((i % 10) + 0.2 + noise(i) * 0.7) * w / 10, cy = y + (Math.floor(i / 10) + 0.2 + noise(i + 90) * 0.7) * h / 4, turn = noise(i + 40) * 6.28, r = 72 + noise(i + 7) * 62;
    c.save(); c.translate(cx, cy); c.rotate(turn);
    c.beginPath(); c.moveTo(-r, -r * 0.2); c.lineTo(-r * 0.2, -r * 0.42); c.lineTo(r, -r * 0.12); c.lineTo(r * 0.35, r * 0.2); c.lineTo(r * 0.2, r * 0.75); c.lineTo(-r * 0.15, r * 0.25); c.closePath();
    c.fillStyle = inks[i % 5]; c.fill(); c.lineWidth = 4; c.stroke();
    for (const e of [-0.35, 0.2]) { c.beginPath(); c.arc(r * e, -r * 0.08, r * 0.16, 0, 7); c.fillStyle = i % 5 === 4 ? "#f1efe8" : "#e6cf3f"; c.fill(); c.lineWidth = 3; c.stroke(); c.beginPath(); c.arc(r * e, -r * 0.08, r * 0.06, 0, 7); c.fillStyle = "#17120f"; c.fill(); }
    c.restore();
  }
  c.restore();
}

// clear where nothing is drawn. the places are CELLS in grancasa.py.
const signs = () => canvasMap(2048, 2048, (c, w, h) => {
  c.clearRect(0, 0, w, h);
  const sans = "700 %px 'Helvetica Neue', Arial, sans-serif", thin = "400 %px 'Helvetica Neue', Arial, sans-serif";
  [["CORTEFIEL", "#eceeed", "#555b5f", thin], ["NEWYORKER", "#eceeed", "#c02a2e", "italic 800 %px Arial, sans-serif"], ["MANGO", "#eceeed", "#4a4d50", thin], ["DEICHMANN", "#15989c", "#ffffff", sans],
    ["Bershka", "#eceeed", "#3b3e41", thin], ["PULL&BEAR", "#eceeed", "#3b3e41", sans], ["ZARA", "#eceeed", "#26282a", "400 %px Didot, 'Times New Roman', serif"]].forEach(([text, back, ink, font], i) => {
    c.fillStyle = back; c.fillRect(i * 256, 0, 256, 256);
    if (i === 3) { word(c, "D", 896, 112, 200, sans, 170, ink); word(c, text, 896, 222, 200, font, 34, ink); } else word(c, text, i * 256 + 128, 128, 200, font, i === 6 ? 88 : 54, ink);
  });
  // the logo: the name below a long stroke.
  word(c, "Gran Casa", 512, 420, 900, "600 %px 'Trebuchet MS', 'Gill Sans', Arial, sans-serif", 172, "#2a2e31");
  c.fillStyle = "#2a2e31"; c.beginPath(); c.moveTo(230, 316); c.quadraticCurveTo(520, 232, 860, 322); c.quadraticCurveTo(560, 282, 230, 316); c.fill();
  word(c, "HIPERCOR", 1536, 384, 980, "800 %px Arial, sans-serif", 200, "#f4f3ee");
  word(c, "El Corte Inglés", 190, 660, 340, "italic 600 %px Georgia, serif", 56, "#3a3a36"); word(c, "OUTLET", 700, 640, 620, "800 %px Arial, sans-serif", 190, "#3a3a36");
  word(c, "Media", 1270, 640, 440, "italic 900 %px Arial, sans-serif", 160, "#d8232a"); word(c, "Markt", 1810, 640, 420, "italic 900 %px Arial, sans-serif", 160, "#d8232a");
  c.strokeStyle = "#d8232a"; c.lineWidth = 10; for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(1545, 640, 10 + k * 9, k, k + 4.4); c.stroke(); }
  word(c, "DECATHLON", 512, 896, 980, "italic 900 %px Arial, sans-serif", 170, "#f2f5f8");
  // the dental clinic.
  c.fillStyle = "#1c4c94"; c.fillRect(1024, 768, 1024, 256); c.fillStyle = "#1f9fd6"; c.beginPath(); c.roundRect(1200, 780, 670, 232, 100); c.fill();
  word(c, "Clínica Dental Adeslas", 1535, 896, 580, sans, 92, "#ffffff");
  mural(c, 0, 1024, 1536, 512);
  c.fillStyle = "#e2581f"; c.fillRect(1536, 1024, 512, 512); word(c, "VIVA", 1792, 1240, 400, sans, 170, "#ffffff"); word(c, "GYM", 1792, 1370, 240, sans, 84, "#ffffff");
  // the doors of the mall: light behind dark frames.
  c.fillStyle = "#23272a"; c.fillRect(0, 1536, 1024, 512);
  const lit = c.createLinearGradient(0, 1580, 0, 2040); lit.addColorStop(0, "#4d5a62"); lit.addColorStop(0.45, "#a58f6c"); lit.addColorStop(1, "#5d5347");
  for (let k = 0; k < 10; k++) { c.fillStyle = lit; c.fillRect(k * 102 + 8, 1700, 88, 340); c.fillStyle = "#4b6473"; c.fillRect(k * 102 + 8, 1556, 88, 124); }
  [["#2b9ec0", 3], ["#d2417f", 4], ["#c83b41", 6], ["#2e9a63", 8]].forEach(([ink, k]) => { c.fillStyle = ink; c.fillRect(k * 102 + 16, 1720, 72, 290); c.fillStyle = "#f3ead9"; c.fillRect(k * 102 + 32, 1840, 40, 110); });
  // the shop for beds.
  c.fillStyle = "#e9ebea"; c.fillRect(1024, 1536, 1024, 512); word(c, "COLCHONES", 1660, 1592, 600, sans, 74, "#5d6469");
  for (let k = 0; k < 5; k++) { c.fillStyle = "#3a4a4c"; c.fillRect(1040 + k * 202, 1660, 186, 372); c.fillStyle = "#62797a"; c.fillRect(1040 + k * 202, 1660, 186, 90); c.fillStyle = "#dfe3df"; c.fillRect(1062 + k * 202, 1930, 140, 62); if (k !== 3) { c.fillStyle = "#4f9e35"; c.fillRect(1084 + k * 202, 1790, 96, 60); } }
});

export function grancasa(material) {
  // tiles of clay, 1.2 m by 0.6 m.
  material.gcClay = { map: canvasMap(512, 512, (c, w, h) => {
    for (let r = 0; r < 8; r++) for (let k = 0; k < 4; k++) {
      c.fillStyle = ["#cbb48e", "#cfb893", "#c7b089", "#cdb690"][Math.floor(noise(r * 4 + k) * 4)]; c.fillRect(k * 128, r * 64, 128, 64);
    }
    c.fillStyle = "#a38c69"; for (let r = 0; r < 8; r++) c.fillRect(0, r * 64, w, 2); for (let k = 0; k < 4; k++) c.fillRect(k * 128, 0, 1.5, h);
  }), roughness: 0.75 };
  // four panes by four, dark and blue.
  material.gcGlass = { map: canvasMap(512, 512, (c, w, h) => {
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) {
      const g = c.createLinearGradient(k * 128, r * 128, k * 128 + 90, r * 128 + 128), tone = noise(r * 4 + k + 3) * 12;
      g.addColorStop(0, `rgb(${62 + tone},${92 + tone},${122 + tone})`); g.addColorStop(1, `rgb(${34 + tone},${54 + tone},${80 + tone})`);
      c.fillStyle = g; c.fillRect(k * 128, r * 128, 128, 128);
    }
    c.fillStyle = "#15191d"; for (let k = 0; k <= 4; k++) { c.fillRect(k * 128 - 3, 0, 6, h); c.fillRect(0, k * 128 - 3, w, 6); }
  }), roughness: 0.1, metalness: 0.6, envMapIntensity: 1.3 };
  // dark slats with thin bright lines.
  material.gcStripe = { map: canvasMap(512, 256, (c, w, h) => {
    c.fillStyle = "#2b3238"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 64) { c.fillStyle = "#c4cbd0"; c.fillRect(0, y, w, 5); c.fillStyle = "#20262b"; c.fillRect(0, y + 34, w, 2); }
    c.fillStyle = "#1d2227"; for (let x = 0; x < w; x += 128) c.fillRect(x, 0, 2, h);
  }), roughness: 0.35, metalness: 0.4 };
  // sheets of white glass on steel buttons.
  material.gcWhite = { map: canvasMap(512, 512, (c, w, h) => {
    c.fillStyle = "#d3dad6"; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { c.fillStyle = noise(r * 4 + k + 11) > 0.5 ? "#d8dfdb" : "#ced6d2"; c.fillRect(k * 128, r * 171, 128, 171); }
    c.fillStyle = "#a9b3b0"; for (let k = 0; k < 4; k++) c.fillRect(k * 128, 0, 2, h); for (let r = 0; r < 3; r++) c.fillRect(0, r * 171, w, 2);
    c.fillStyle = "#6f7a7a"; for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) for (const [a, e] of [[12, 14], [112, 14], [12, 154], [112, 154]]) c.fillRect(k * 128 + a, r * 171 + e, 5, 5);
  }), roughness: 0.25, metalness: 0.05 };
  material.gcDark = { color: 0x34383b, roughness: 0.6, metalness: 0.2 };
  material.gcVoid = { color: 0x0c0e0f, roughness: 1 };
  material.gcOrange = { color: 0xe2581f, roughness: 0.5 };
  // the foot: smooth dark plaster, in places slats that let air through, a door.
  material.gcBase = { map: canvasMap(1024, 384, (c, w, h) => {
    c.fillStyle = "#4a4d50"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 500; i++) { c.fillStyle = noise(i) > 0.5 ? "#4f525544" : "#43464944"; c.fillRect(noise(i + 0.3) * w, noise(i + 0.6) * h, 40, 14); }
    c.fillStyle = "#2a2d2f"; c.fillRect(420, 40, 560, 130); c.fillStyle = "#565a5d"; for (let y = 48; y < 166; y += 18) c.fillRect(420, y, 560, 8);
    c.fillStyle = "#3a3d40"; c.fillRect(150, 150, 96, 234); c.strokeStyle = "#2a2d2f"; c.lineWidth = 3; c.strokeRect(150, 150, 96, 234);
  }), roughness: 0.8 };
  // six metres of dark windows, two rows of them.
  material.gcOffice = { map: canvasMap(512, 512, (c, w, h) => {
    c.fillStyle = "#8f8a7e"; c.fillRect(0, 0, w, h);
    for (const [y, tall] of [[20, 190], [270, 190]]) for (let k = 0; k < 4; k++) {
      const g = c.createLinearGradient(0, y, 60, y + tall); g.addColorStop(0, "#5a7086"); g.addColorStop(1, "#222d38");
      c.fillStyle = "#2a2f33"; c.fillRect(k * 128, y - 6, 128, tall + 12); c.fillStyle = g; c.fillRect(k * 128 + 5, y, 118, tall);
    }
  }), roughness: 0.3, metalness: 0.3 };
  // six metres of shop window from floor to ceiling.
  material.gcShop = { map: canvasMap(512, 320, (c, w, h) => {
    c.fillStyle = "#262b2e"; c.fillRect(0, 0, w, h);
    for (let k = 0; k < 4; k++) {
      const g = c.createLinearGradient(0, 0, 90, h); g.addColorStop(0, "#5f8086"); g.addColorStop(0.6, "#2d3f45"); g.addColorStop(1, "#46504c");
      c.fillStyle = g; c.fillRect(k * 128 + 5, 60, 118, h - 68); c.fillStyle = "#3f555e"; c.fillRect(k * 128 + 5, 8, 118, 44);
    }
    c.fillStyle = "#b9bdbb"; c.fillRect(300, 180, 4, 60);
  }), roughness: 0.2, metalness: 0.25 };
  material.gcSigns = { map: signs(), roughness: 0.5, alphaTest: 0.45 };
}

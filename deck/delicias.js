// the pictures of delicias station and its surroundings, see delicias.py. drawn after photos, none of them is a photo.
import { canvasMap } from "./surfaces.js";

const noise = (i) => { const v = Math.sin(i * 78.3) * 43758.5; return v - Math.floor(v); };
const fill = (c, color, x, y, w, h) => { c.fillStyle = color; c.fillRect(x, y, w, h); };
const speck = (c, w, h, count, tones) => { for (let i = 0; i < count; i++) fill(c, tones[i % tones.length], noise(i) * w, noise(i + 0.4) * h, 1 + noise(i + 0.7) * 3, 1 + noise(i + 0.2) * 2); };
const glass = (c, x, y, w, h, top, low) => { const g = c.createLinearGradient(x, y, x, y + h); g.addColorStop(0, top); g.addColorStop(1, low); c.fillStyle = g; c.fillRect(x, y, w, h); };
const face = "'Helvetica Neue', Helvetica, Arial, sans-serif";

// pale concrete, cast between boards, with the round marks of the ties.
const concrete = (c, w, h, metre, courses = 1.2) => {
  fill(c, "#cdc4b2", 0, 0, w, h);
  for (let y = 0, i = 0; y < h; y += courses * metre, i++) fill(c, noise(i + 5) > 0.5 ? "#d8cfbd40" : "#bdb39f38", 0, y, w, courses * metre);
  speck(c, w, h, w * h / 60, ["#c2b8a4", "#d9d1c0", "#b9ae9a", "#d1c8b5"]);
  for (let y = 0; y < h; y += courses * metre) {
    fill(c, "#a89e8b", 0, y, w, 1.5);
    for (let x = 0.6 * metre; x < w; x += 1.2 * metre) fill(c, "#93897799", x, y + courses * metre / 2, 3, 3);
  }
  for (let x = 0; x < w; x += 2.4 * metre) fill(c, "#b3a99680", x, 0, 1.2, h);
};
// letters alone, without a board.
const letters = (text, w, h, font, ink, more) => ({ map: canvasMap(w, h, (c) => {
  c.clearRect(0, 0, w, h); c.fillStyle = ink; c.font = font; c.textBaseline = "middle"; c.textAlign = "center";
  if (more) more(c); else { const wide = c.measureText(text).width, k = Math.min(1, (w - 20) / wide); c.save(); c.translate(w / 2, h / 2); c.scale(k, 1); c.fillText(text, 0, 0); c.restore(); }
}), alphaTest: 0.45, roughness: 0.5, metalness: 0.2 });
const spread = (text, w, h, font, ink) => letters("", w, h, font, ink, (c) => { const n = text.length; [...text].forEach((l, i) => c.fillText(l, (i + 0.5) * w / n, h / 2)); });

export function delicias(material) {
  material.delConcrete = { map: canvasMap(512, 512, (c, w, h) => concrete(c, w, h, 107)), roughness: 0.9 };
  // a step of the east end, 22 m wide and 15.5 m high: four columns of seven slots.
  material.delSlots = { map: canvasMap(1024, 720, (c, w, h) => {
    concrete(c, w, h, 46.5);
    for (let i = 0; i < 4; i++) for (let k = 0; k < 7; k++) {
      const x = 230 + i * 172, y = 170 + k * 66;
      fill(c, "#8f8573", x - 3, y - 3, 108, 27); fill(c, "#20201f", x, y, 102, 20); fill(c, "#5b554a", x, y + 15, 102, 5);
    }
  }), roughness: 0.9 };
  // grey stone in long slats with dark gaps between them.
  material.delLouvre = { map: canvasMap(512, 512, (c, w, h) => {
    fill(c, "#6f6f68", 0, 0, w, h); speck(c, w, h, 9000, ["#5f605a", "#7f7f77", "#53544f", "#8a8a81", "#74746c"]);
    for (let i = 0; i < 13; i++) {
      const y = i * 39.4 + noise(i) * 9;
      fill(c, "#1c1e1f", 0, y, w, 8 + noise(i + 2) * 5); fill(c, "#93938a", 0, y + 14, w, 2);
      const x = noise(i + 9) * w; fill(c, "#2a2d2e", x, y - 6, 120, 6); fill(c, "#4b4c48", (x + 230) % w, y, 2, 39);
    }
  }), roughness: 0.8 };
  material.delDoors = { map: canvasMap(1024, 740, (c, w, h) => {
    fill(c, "#2b2925", 0, 0, w, h);
    for (let i = 0; i < 6; i++) { glass(c, 8 + i * 170, 120, 156, h - 130, "#7d6f52", "#2e2c29"); fill(c, "#f2d79a44", 12 + i * 170, 130, 148, 60); fill(c, "#c9b98c", 82 + i * 170, 120, 5, h - 130); }
    fill(c, "#8c8064", 0, 108, w, 10); for (const x of [360, 384]) fill(c, "#e6e2d4", x, 470, 5, 120);
    fill(c, "#57b8a033", 688, 150, 150, 330);
  }), roughness: 0.25, metalness: 0.3 };
  material.delFront = { map: canvasMap(1024, 940, (c, w, h) => {
    glass(c, 0, 0, w, h, "#3f5658", "#1d2a2d"); fill(c, "#f0e2b833", 0, 180, w, 30); fill(c, "#f0e2b828", 0, 330, w, 18);
    for (let i = 0; i < 4; i++) { fill(c, "#2b3134", i * 256, 0, 14, h); fill(c, "#90a7a844", i * 256 + 40, 0, 50, h); }
    fill(c, "#2b3134", 0, 300, w, 10); fill(c, "#2b3134", 0, h - 40, w, 40); fill(c, "#8a7449", 0, h - 200, w, 60);
  }), roughness: 0.12, metalness: 0.4, envMapIntensity: 1.2 };
  // the roof: white sheets, and the raised folds with their slats over the glass.
  material.delRoof = { map: canvasMap(256, 256, (c, w, h) => { fill(c, "#e9eae6", 0, 0, w, h); speck(c, w, h, 500, ["#dfe0db", "#f1f2ee"]); for (let x = 0; x < w; x += 64) fill(c, "#d0d2cd", x, 0, 1.5, h); }), roughness: 0.55 };
  material.delShade = { map: canvasMap(256, 256, (c, w, h) => { fill(c, "#d2cdb9", 0, 0, w, h); for (let y = 0; y < h; y += 16) { fill(c, "#b9b4a2", 0, y, w, 5); fill(c, "#dedaca", 0, y + 5, w, 3); } fill(c, "#f0efe6", 0, 0, 5, h); }), roughness: 0.6 };
  material.delGlaze = { map: canvasMap(256, 256, (c, w, h) => { glass(c, 0, 0, w, h, "#7898a6", "#36505c"); for (let x = 0; x < w; x += 42) fill(c, "#e4e6e2", x, 0, 5, h); fill(c, "#e4e6e2", 0, 126, w, 5); }), roughness: 0.15, metalness: 0.35 };

  // the hotel: 5.4 m of a floor, 2.3 m high. panes with their curtains, or wide sheets of blue-green glass.
  material.delRibbon = { map: canvasMap(1024, 436, (c, w, h) => {
    fill(c, "#1e2427", 0, 0, w, h);
    for (let i = 0; i < 6; i++) {
      const x = i * 170 + 5;
      glass(c, x, 14, 160, h - 24, "#a5cdca", "#5f8f90");
      const shut = noise(i + 3); fill(c, "#d9e4dc88", x, 14, 160 * (0.35 + 0.65 * shut), h - 24);
      for (let k = 0; k < 160 * (0.35 + 0.65 * shut); k += 13) fill(c, "#7fa3a077", x + k, 14, 4, h - 24);
      fill(c, "#20282b", x + 160, 0, 10, h); if (i % 3 === 1) fill(c, "#20282b", x + 78, 0, 7, h);
    }
    fill(c, "#2a3235", 0, 0, w, 12); fill(c, "#2a3235", 0, h - 10, w, 10);
  }), roughness: 0.16, metalness: 0.25, envMapIntensity: 1.1 };
  material.delCurtain = { map: canvasMap(1024, 436, (c, w, h) => {
    for (let i = 0; i < 4; i++) { glass(c, i * 256, 0, 256, h, "#6fa9ad", "#3c7478"); fill(c, "#24585c55", i * 256 + 16, h * 0.62, 224, h * 0.38); fill(c, "#263033", i * 256, 0, 8, h); }
    fill(c, "#263033", 0, 0, w, 10); fill(c, "#263033", 0, h * 0.6, w, 7);
  }), roughness: 0.12, metalness: 0.35, envMapIntensity: 1.2 };
  material.delShops = { map: canvasMap(1024, 625, (c, w, h) => {
    fill(c, "#2b2a2b", 0, 0, w, h); for (let x = 0; x < w; x += 64) fill(c, "#383738", x, 0, 2, h);
    for (const [x, wide] of [[30, 290], [340, 290], [690, 300]]) { glass(c, x, 240, wide, 300, "#7fb3ae", "#3a5c5c"); fill(c, "#cfe9de55", x + 10, 380, wide - 20, 90); for (let k = 0; k <= wide; k += wide / 3) fill(c, "#17191a", x + k, 240, 6, 300); }
    fill(c, "#ffe9b055", 690, 250, 300, 40);
  }), roughness: 0.35, metalness: 0.15 };
  material.delSlate = { map: canvasMap(256, 256, (c, w, h) => { fill(c, "#35312f", 0, 0, w, h); speck(c, w, h, 1500, ["#2c2927", "#403b38", "#26231f"]); for (let y = 0; y < h; y += 32) fill(c, "#1e1b1a", 0, y, w, 2); for (let y = 0; y < 8; y++) fill(c, "#1e1b1a", (y % 2) * 128 + 40, y * 32, 2, 32); }), roughness: 0.6 };

  // below the streets: the bays of the buses, lit from behind.
  material.delBusHall = { map: canvasMap(768, 640, (c, w, h) => {
    fill(c, "#3a3a38", 0, 0, w, h); glass(c, 0, 210, w, 340, "#dfe6d6", "#6d7c78");
    for (let x = 0; x < w; x += 96) fill(c, "#23282a", x, 200, 9, 360); fill(c, "#23282a", 0, 200, w, 12); fill(c, "#1b4f8f", 250, 120, 260, 60);
    c.fillStyle = "#fff"; c.font = `700 44px ${face}`; c.textAlign = "center"; c.fillText("DÁRSENAS", 380, 166); fill(c, "#54534f", 0, 560, w, 80);
  }), roughness: 0.5 };
  const coach = (base, band, ink, name) => ({ map: canvasMap(1024, 266, (c, w, h) => {
    fill(c, base, 0, 0, w, h); fill(c, band, 0, h * 0.62, w, h * 0.13); glass(c, 20, 26, w - 40, 112, "#39444b", "#14181b");
    for (let x = 150; x < w - 60; x += 140) fill(c, "#0c0e10", x, 26, 6, 112); fill(c, "#0c0e10", 60, 30, 74, h - 40);
    c.fillStyle = ink; c.font = `800 56px ${face}`; c.fillText(name, 420, 212);
  }), roughness: 0.3, metalness: 0.2 });
  material.delCoachBlue = coach("#1d4f9b", "#7fb0dd", "#ffffff", "alsa.es");
  material.delCoachWhite = coach("#eef0f0", "#c43b3b", "#26396b", "Agreda");
  material.delCoachGreen = coach("#e9ecea", "#2d8a5a", "#1c5a3b", "Aragón");
  material.delCoachEnd = { map: canvasMap(256, 330, (c, w, h) => { fill(c, "#dfe3e4", 0, 0, w, h); glass(c, 14, 20, w - 28, 170, "#4c5960", "#15191c"); fill(c, "#1b1d1f", 0, h - 46, w, 46); fill(c, "#fff3cc", 18, h - 84, 46, 24); fill(c, "#fff3cc", w - 64, h - 84, 46, 24); }), roughness: 0.3 };
  material.delLawn = { map: canvasMap(256, 256, (c, w, h) => { fill(c, "#41542a", 0, 0, w, h); speck(c, w, h, 5000, ["#384a22", "#4c6033", "#30401d", "#58693c"]); }), roughness: 1 };
  material.delTiles = { map: canvasMap(256, 256, (c, w, h) => {
    fill(c, "#a8a6a0", 0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) fill(c, ["#b2b0aa", "#a19f99", "#999790", "#adaba6"][(x * 3 + y * 5 + x * y) % 4], ((x + (y % 2) / 2) * 64) % 256 + 1, y * 32 + 1, 62, 30);
  }), roughness: 0.85 };
  material.delBallast = { map: canvasMap(256, 256, (c, w, h) => { fill(c, "#7d766b", 0, 0, w, h); speck(c, w, h, 9000, ["#6a645a", "#918a7e", "#5a554c", "#857b6c", "#a29b8f"]); }), roughness: 1 };
  material.delTrack = { map: canvasMap(256, 256, (c, w, h) => {
    fill(c, "#77706a", 0, 0, w, h); speck(c, w, h, 7000, ["#655f57", "#8d867c", "#57524a", "#9b948a"]);
    for (let x = 12; x < w; x += 51) { fill(c, "#a9a59b", x, 30, 20, h - 60); fill(c, "#8c887f", x, 30, 3, h - 60); }
  }), roughness: 1 };
  material.delGravel = { map: canvasMap(256, 256, (c, w, h) => { fill(c, "#a59a8a", 0, 0, w, h); speck(c, w, h, 5000, ["#978c7c", "#b3a898", "#8c8172"]); }), roughness: 1 };

  // etopia: the screen of violet lights, white sheet metal with its holes, glass.
  material.delLed = { map: canvasMap(1024, 560, (c, w, h) => {
    glass(c, 0, 0, w, h, "#a692c9", "#b79ccb");
    for (let y = 4; y < h; y += 8) for (let x = 4; x < w; x += 8) fill(c, (x + y) % 16 ? "#e7dcf4" : "#d5c6ea", x, y, 3.6, 3.6);
    for (const y of [186, 372]) fill(c, "#7a6f93", 0, y, w, 4);
    c.fillStyle = "#3b7f88"; c.font = `600 150px ${face}`; c.fillText("eTOPIA_", 60, 150);
  }), roughness: 0.4, emissive: 0x6b5a86, emissiveIntensity: 0.35 };
  material.delTeal = { map: canvasMap(256, 256, (c, w, h) => { glass(c, 0, 0, w, h, "#8fc3bd", "#6aa59f"); for (let x = 0; x < w; x += 32) fill(c, "#b7dad5", x, 0, 2, h); for (let y = 0; y < h; y += 128) fill(c, "#4f8883", 0, y, w, 4); }), roughness: 0.2, metalness: 0.2, envMapIntensity: 1.1 };
  material.delPanel = { map: canvasMap(256, 256, (c, w, h) => { fill(c, "#d5dade", 0, 0, w, h); for (let x = 0; x < w; x += 51.2) { fill(c, "#aab1b7", x, 0, 2, h); fill(c, "#e4e8ea", x + 2, 0, 3, h); } speck(c, w, h, 200, ["#cbd1d5", "#dfe3e6"]); }), roughness: 0.4, metalness: 0.35 };
  material.delGlass = { map: canvasMap(512, 256, (c, w, h) => { glass(c, 0, 0, w, h, "#4d7f86", "#1c3034"); for (let x = 0; x < w; x += 102) fill(c, "#dfe4e4", x, 0, 6, h); fill(c, "#f3e6bd33", 0, 20, w, 40); }), roughness: 0.12, metalness: 0.4 };
  const holes = (c, w, h) => { fill(c, "#dfe3e7", 0, 0, w, h); for (let x = 0; x < w; x += 9) fill(c, x % 36 ? "#cfd5da" : "#b9c0c7", x, 0, 2.5, h); };
  material.delPerf = { map: canvasMap(1024, 640, (c, w, h) => {
    holes(c, w, h);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 11; k++) if (noise(r * 11 + k) > 0.22) {
      const x = 40 + k * 88, y = 110 + r * 132;
      glass(c, x, y, 46, 84, "#5f8ba6", "#294658"); fill(c, "#e9edf0", x + 21, y, 4, 84);
    }
  }), roughness: 0.4, metalness: 0.25 };
  material.delBig = { map: canvasMap(1024, 760, (c, w, h) => {
    holes(c, w, h);
    for (let k = 0; k < 9; k++) if (k % 2) glass(c, 150 + k * 80, 50, 44, 76, "#5f8ba6", "#294658");
    glass(c, 60, 180, w - 120, 540, "#8cb6c4", "#4d7c8b"); c.strokeStyle = "#f1f3f4"; c.lineWidth = 9; c.strokeRect(60, 180, w - 120, 540);
    for (let k = 1; k < 14; k++) fill(c, "#dfe6e8", 60 + k * (w - 120) / 14, 180, 4, 540);
    for (let k = 1; k < 5; k++) fill(c, "#cfd9dc", 60, 180 + k * 108, w - 120, 7);
  }), roughness: 0.3, metalness: 0.25 };
  material.delBlack = { map: canvasMap(128, 128, (c, w, h) => { fill(c, "#24272a", 0, 0, w, h); for (let y = 0; y < h; y += 32) fill(c, "#33373a", 0, y, w, 2); }), roughness: 0.5 };
  // the incubator: frames of white in a black skin, half of them with a window.
  material.delCiem = { map: canvasMap(1024, 720, (c, w, h) => {
    fill(c, "#25282b", 0, 0, w, h); const a = w / 14, b = h / 9;
    for (let r = 0; r < 9; r++) for (let k = 0; k < 14; k++) {
      const x = k * a, y = r * b, v = noise(r * 14 + k);
      c.strokeStyle = "#c9cdcd"; c.lineWidth = 5; c.strokeRect(x + 9 + v * 6, y + 9, a - 26, b - 26);
      if (v > 0.35) glass(c, x + 16 + v * 6, y + 16, a - 40, b - 40, "#a9b9bb", "#4d5c60"); else { fill(c, "#8f9595", x + 20, y + 22, (a - 40) / 2, (b - 40) / 2); fill(c, "#8f9595", x + a / 2, y + b / 2, (a - 40) / 2, (b - 40) / 2); }
    }
  }), roughness: 0.45 };

  // the old station: whitewash, brick, green blinds.
  const white = (c, w, h) => { fill(c, "#ece8de", 0, 0, w, h); speck(c, w, h, w * h / 160, ["#e2ddd2", "#f4f1e9", "#d9d3c6"]); };
  const brick = (c, x, y, w, h) => { fill(c, "#80543f", x, y, w, h); for (let r = 0; r * 9 < h; r++) for (let k = -1; k * 26 < w; k++) { const a = Math.max(x, x + k * 26 + (r % 2) * 13), e = Math.min(x + w, x + k * 26 + (r % 2) * 13 + 24); if (e > a) fill(c, ["#8a5b47", "#774c39", "#936651", "#7e523e"][(r * 3 + k * 5 + 20) % 4], a, y + r * 9, e - a, Math.min(7, h - r * 9)); } };
  material.delWhite = { map: canvasMap(256, 256, white), roughness: 0.9 };
  material.delStone = { map: canvasMap(256, 64, (c, w, h) => brick(c, 0, 0, w, h)), roughness: 0.9 };
  material.delCamLow = { map: canvasMap(520, 330, (c, w, h) => { white(c, w, h); fill(c, "#c9c3b5", 196, 84, 132, 156); glass(c, 206, 94, 112, 136, "#46605a", "#2a3a37"); fill(c, "#c9c3b5", 258, 94, 7, 136); fill(c, "#d8d2c4", 186, 240, 152, 9); }), roughness: 0.85 };
  material.delCamHigh = { map: canvasMap(520, 280, (c, w, h) => { brick(c, 0, 0, w, h); for (const x of [46, 306]) { fill(c, "#e8e3d8", x - 8, 62, 184, 12); glass(c, x, 74, 168, 128, "#3f6b60", "#2c4c45"); for (let y = 82; y < 200; y += 12) fill(c, "#5b8a7d", x, y, 168, 2); fill(c, "#e8e3d8", x - 8, 202, 184, 12); } fill(c, "#e8e3d8", 0, 0, w, 14); }), roughness: 0.85 };
  material.delArches = { map: canvasMap(360, 440, (c, w, h) => {
    white(c, w, h); c.fillStyle = "#2f2a26"; c.beginPath(); c.moveTo(40, h); c.lineTo(40, 220); c.arc(w / 2, 220, w / 2 - 40, Math.PI, 0); c.lineTo(w - 40, h); c.fill();
    c.save(); c.clip(); brick(c, 40, 100, 70, 340); brick(c, 250, 100, 70, 340); glass(c, 112, 150, 136, 290, "#3f6b60", "#22403a"); fill(c, "#00000055", 40, 60, 280, 120); c.restore();
    fill(c, "#f6f3ec", 24, 268, 34, h - 268); fill(c, "#f6f3ec", w - 58, 268, 34, h - 268); fill(c, "#cfc8b9", 16, 258, 48, 12); fill(c, "#cfc8b9", w - 64, 258, 48, 12);
  }), roughness: 0.85 };
  material.delTower = { map: canvasMap(420, 1200, (c, w, h) => {
    brick(c, 0, 0, w, h); for (const [y, t] of [[90, 420], [620, 460]]) { fill(c, "#ece8de", 84, y, 252, t); }
    c.fillStyle = "#33413d"; c.beginPath(); c.arc(210, 260, 58, 0, 7); c.fill(); c.strokeStyle = "#9b5b41"; c.lineWidth = 14; c.stroke(); fill(c, "#2c3936", 160, 760, 100, 170);
  }), roughness: 0.88 };
  // the health centre: bands of green glass.
  const green = (a, b, line) => ({ map: canvasMap(512, 512, (c, w, h) => { glass(c, 0, 0, w, h, a, b); for (let y = 0; y < h; y += 32) { fill(c, line, 0, y, w, 3); if (noise(y) > 0.6) fill(c, "#0f4b4055", noise(y + 1) * 300, y + 3, 200, 29); } for (let x = 0; x < w; x += 128) fill(c, "#cdeee022", x, 0, 3, h); fill(c, "#0e3d3466", 0, 240, w, 60); }), roughness: 0.14, metalness: 0.35, envMapIntensity: 1.15 });
  material.delGreen = green("#3fae90", "#2b8a72", "#7fd0b8");
  material.delGreenDark = green("#2a6e60", "#1f574c", "#4d9684");
  material.delBase = { map: canvasMap(512, 320, (c, w, h) => { fill(c, "#4b4c50", 0, 0, w, h); for (let x = 0; x < w; x += 64) fill(c, "#3c3d41", x, 0, 2, h); for (let y = 0; y < h; y += 64) fill(c, "#3c3d41", 0, y, w, 2); glass(c, 70, 120, 220, 170, "#46565c", "#16191b"); }), roughness: 0.5 };

  material.delSail = { color: 0xf3f0e6, roughness: 0.85 };
  material.delBlocks = { map: canvasMap(256, 256, (c, w, h) => { fill(c, "#6f7a72", 0, 0, w, h); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) fill(c, noise(y * 16 + x) > 0.5 ? "#b8c2ae" : "#a3af9c", x * 16 + 2, y * 16 + 2, 12, 12); }), roughness: 0.25 };
  material.delSlats = { map: canvasMap(256, 256, (c, w, h) => { fill(c, "#2b2d2e", 0, 0, w, h); for (let y = 0; y < h; y += 21) fill(c, "#55524c", 0, y, w, 10); }), roughness: 0.7 };
  material.delWood = { map: canvasMap(256, 256, (c, w, h) => { fill(c, "#6b5a4a", 0, 0, w, h); for (let x = 0; x < w; x += 13) { fill(c, ["#75634f", "#5f5042", "#6f5e4d", "#806c57"][(x * 7) % 4], x, 0, 11, h); fill(c, "#3a3028", x + 11, 0, 2, h); } }), roughness: 0.9 };
  material.delSolar = { map: canvasMap(128, 128, (c, w, h) => { fill(c, "#1c2536", 0, 0, w, h); for (let k = 0; k < 128; k += 21) { fill(c, "#33415a", k, 0, 1, h); fill(c, "#33415a", 0, k, w, 1); } fill(c, "#aab1b8", 0, 0, w, 3); fill(c, "#aab1b8", 0, 0, 3, h); }), roughness: 0.25, metalness: 0.4 };
  material.delMetal = { map: canvasMap(128, 128, (c, w, h) => { fill(c, "#a9afb1", 0, 0, w, h); for (let x = 0; x < w; x += 16) fill(c, "#8f9698", x, 0, 3, h); }), roughness: 0.45, metalness: 0.4 };

  // the names. adif: a green leaf and grey letters.
  const leaf = (c, x, y, s) => { c.fillStyle = "#1d6b53"; c.beginPath(); c.moveTo(x + s * 0.42, y); c.quadraticCurveTo(x + s * 0.62, y, x + s * 0.7, y + s * 0.16); c.lineTo(x + s, y + s * 0.66); c.quadraticCurveTo(x + s * 0.98, y + s * 0.8, x + s * 0.82, y + s * 0.8); c.lineTo(x + s * 0.56, y + s * 0.8); c.lineTo(x + s * 0.72, y + s * 0.5); c.lineTo(x + s * 0.2, y + s * 0.95); c.quadraticCurveTo(x, y + s * 0.9, x + s * 0.06, y + s * 0.7); c.closePath(); c.fill(); };
  material.delAdif = letters("", 768, 480, `700 250px ${face}`, "#3a4044", (c) => { leaf(c, 20, 80, 270); c.fillStyle = "#3a4044"; c.save(); c.translate(530, 260); c.scale(0.95, 1); c.fillText("adif", 0, 0); c.restore(); });
  material.delName = letters("", 1024, 380, `700 170px ${face}`, "#4a5054", (c) => { c.textAlign = "left"; c.save(); c.scale(0.98, 1); c.fillText("ZARAGOZA", 24, 100); c.fillText("DELICIAS", 24, 282); c.restore(); });
  material.delEstacion = spread("ESTACION  ZARAGOZA  DELICIAS", 4096, 170, `600 150px ${face}`, "#6b6a66");
  material.delAutobuses = spread("ESTACIÓN CENTRAL DE AUTOBUSES", 3072, 124, `600 104px ${face}`, "#8e9698");
  material.delEuro = letters("HOTEL  EUROSTARS  ZARAGOZA ****", 2048, 190, `700 120px ${face}`, "#2c3033");
  material.delEuroPale = letters("HOTEL  EUROSTARS  ZARAGOZA ****", 2048, 190, `700 120px ${face}`, "#eef0ea");
  material.delAutobusesPale = letters("ESTACIÓN CENTRAL DE AUTOBUSES", 2048, 150, `700 100px ${face}`, "#eef0ea");
  material.delTerminal = letters("", 1024, 250, `800 130px ${face}`, "#20242b", (c) => { fill(c, "#20242b", 10, 30, 190, 190); fill(c, "#dfe3e7", 60, 80, 90, 90); c.fillStyle = "#20242b"; c.textAlign = "left"; c.fillText("LA TERMINAL", 226, 130, 780); });
  material.delCiemName = letters("CIEM  Centro de Incubación Empresarial Milla Digital", 2048, 124, `600 78px ${face}`, "#e8ecec");
  Object.assign(material, {
    delFrame: { color: 0xd9d0bb, roughness: 0.8 }, delDark: { color: 0x1d1e1f, roughness: 0.8 }, delSteel: { color: 0xeef0f0, roughness: 0.4, metalness: 0.1 },
    delGalva: { color: 0xa9b1b5, roughness: 0.4, metalness: 0.55 }, delCable: { color: 0x3c4246, roughness: 0.5, metalness: 0.4 }, delRail: { color: 0x7a5a45, roughness: 0.5, metalness: 0.5 },
    delBlue: { color: 0x2a4f9e, roughness: 0.5 }, delCoachRoof: { color: 0xdde1e2, roughness: 0.5 }, delCornice: { color: 0xe6dfd0, roughness: 0.85 },
  });
}

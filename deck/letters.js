import { canvasMap } from "./surfaces.js";

// one picture with every letter that a shop can have over its door, so 7000 names cost one material.
// shopfronts.py reads both lists below: the letters in their order, each with its width in tenths of the height,
// and the colours of the boards.
export const letters = ["ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÜÑÇ0123456789&.,'-+!/:()ºª·%", "77776677357687777776779776763777776666666666633346343444438"];
export const swatches = ["#1d2024", "#f1eee5", "#3a2a20", "#1f3b33", "#5a1d22", "#22324f", "#c8202a", "#e7762b", "#f2c230", "#2f8f4e", "#1f5fae", "#7a3b86", "#8c8f92", "#d9cdb4", "#b5553a", "#2a9aa8"];

// sixteen cells in a row: a plain and a serif face in white, both in black, then the colours.
export const shopLetters = () => canvasMap(2048, 2048, (ctx, w) => {
  const cell = w / 16, size = 92, [signs, wide] = letters;
  ctx.clearRect(0, 0, w, w);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ["#f6f4ec", "#17191c"].forEach((ink, i) => ["700 92px 'Helvetica Neue', Arial, sans-serif", "700 92px Georgia, 'Times New Roman', serif"].forEach((face, j) => {
    ctx.font = face;
    ctx.fillStyle = ink;
    [...signs].forEach((sign, k) => {
      const n = (i * 2 + j) * signs.length + k;
      ctx.save();
      ctx.beginPath();
      ctx.rect((n % 16) * cell, Math.floor(n / 16) * cell, cell, cell);
      ctx.clip();
      ctx.translate((n % 16 + 0.5) * cell, Math.floor(n / 16) * cell + 101);
      // each computer has its own fonts, and the letters stand where the city was built with these widths.
      ctx.scale((wide[k] * size) / 10 / ctx.measureText(sign).width, 1);
      ctx.fillText(sign, 0, 0);
      ctx.restore();
    });
  }));
  swatches.forEach((colour, k) => {
    ctx.fillStyle = colour;
    ctx.fillRect(k * cell, 15 * cell, cell, cell);
  });
});

// eight shop windows with their door, four in a row, each 3.6 m wide and 2.4 m high. TRADES in shopfronts.py picks one.
export const shopWindows = () => canvasMap(2048, 684, (ctx, w, h) => {
  const wide = w / 4, high = h / 2;
  let roll = 7;
  const dice = (n) => (roll = (roll * 16807) % 2147483647) % n;
  const goods = (x, y, across, rows, tones, gap = 44) => {
    for (let r = 0; r < rows; r++) {
      ctx.fillStyle = "#2b2824"; ctx.fillRect(x, y + r * gap + 30, across, 4);
      for (let a = 4; a < across - 14;) {
        const b = 8 + dice(14), t = 12 + dice(17);
        ctx.fillStyle = tones[dice(tones.length)]; ctx.fillRect(x + a, y + r * gap + 30 - t, b, t);
        a += b + 2 + dice(5);
      }
    }
  };
  // light from inside, frame, what stands there, and where the door is.
  [
    ["#5c4430", "#2a1d14", "#33261c", (x, y) => { goods(x + 20, y + 60, 200, 2, ["#6d8a4a", "#a8672c", "#d8c48a", "#7c2f24"]); ctx.fillStyle = "#3a2618"; ctx.fillRect(x + 10, y + 190, 330, 100); ctx.fillStyle = "#e9c37a"; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(x + 60 + i * 80, y + 40, 9, 0, 7); ctx.fill(); } }],
    ["#a59a80", "#4b463b", "#d8d6ce", (x, y) => { goods(x + 16, y + 40, 330, 4, ["#b5442f", "#d9a02f", "#6c8f3c", "#e6dcc0", "#c96f34", "#7a9c52"], 56); }],
    ["#8f8778", "#3d3933", "#191a1c", (x, y) => { [60, 130, 270].forEach((a, i) => { ctx.fillStyle = ["#6d2f3c", "#3a4a63", "#b9ab8c"][i]; ctx.beginPath(); ctx.moveTo(x + a - 20, y + 110); ctx.lineTo(x + a + 20, y + 110); ctx.lineTo(x + a + 27, y + 220); ctx.lineTo(x + a - 27, y + 220); ctx.fill(); ctx.fillStyle = "#2a2826"; ctx.fillRect(x + a - 2, y + 220, 4, 70); }); ctx.fillStyle = "#cfc6b2"; ctx.fillRect(x + 170, y + 230, 60, 60); }],
    ["#b9c4c0", "#69746f", "#e4e6e2", (x, y) => { goods(x + 16, y + 50, 150, 3, ["#eef2ee", "#7fae9a", "#c4d8cf", "#8fa8b8"], 60); ctx.fillStyle = "#eef3f0"; ctx.fillRect(x + 190, y + 60, 150, 170); ctx.fillStyle = "#9db8ae"; ctx.fillRect(x + 205, y + 190, 120, 12); }],
    ["#55626b", "#232a30", "#9a9d9e", (x, y) => { ctx.fillStyle = "#c9d2d6"; ctx.globalAlpha = 0.35; ctx.fillRect(x + 10, y + 150, 335, 70); ctx.globalAlpha = 1; }],
    ["#7a6a52", "#332b22", "#4a4038", (x, y) => { goods(x + 16, y + 34, 330, 4, ["#8a3b32", "#38536e", "#c9b88f", "#4f6b50", "#d5cfc0", "#7a5a38"], 58); }],
    ["#3e4142", "#1c1e1f", "#6d7072", (x, y) => { ctx.fillStyle = "#77797a"; for (let k = 0; k < 9; k++) ctx.fillRect(x + 8, y + 12 + k * 11, 340, 8); ctx.fillStyle = "#2c3438"; ctx.fillRect(x + 90, y + 200, 200, 70); }],
    ["#39434a", "#15191c", "#2a2c2e", () => {}],
  ].forEach(([lit, dim, frame, fill], i) => {
    const x = (i % 4) * wide, y = Math.floor(i / 4) * high;
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, wide, high); ctx.clip();
    const back = ctx.createLinearGradient(0, y, 0, y + high);
    back.addColorStop(0, lit); back.addColorStop(1, dim);
    ctx.fillStyle = back; ctx.fillRect(x, y, wide, high);
    fill(x, y);
    // the street in the glass.
    const shine = ctx.createLinearGradient(x, y, x + wide, y + high);
    [[0, 0.3], [0.3, 0.08], [0.45, 0.24], [0.6, 0.05], [1, 0.2]].forEach(([at, a]) => shine.addColorStop(at, `rgba(176,196,208,${a})`));
    ctx.fillStyle = shine; ctx.fillRect(x, y, wide, high);
    const door = x + 362;
    ctx.fillStyle = "rgba(10,12,14,.45)"; ctx.fillRect(door, y + 26, 130, high - 26);
    ctx.fillStyle = frame;
    for (const [a, b, c, d] of [[0, 0, wide, 9], [0, high - 26, 362, 26], [0, 0, 9, high], [wide - 9, 0, 9, high], [178, 0, 7, high], [354, 0, 9, high], [492, 0, 20, high], [362, 40, 132, 7], [362, high - 8, 132, 8]]) ctx.fillRect(x + a, y + b, c, d);
    ctx.fillStyle = "#c9cbca"; ctx.fillRect(door + 12, y + 165, 6, 60);
    ctx.restore();
  });
});

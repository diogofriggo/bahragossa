// the pictures of the carrefour shops, see carrefour.py.
import { canvasMap } from "./surfaces.js";

const blue = "#1e4f9e", red = "#e3202c", green = "#4a9b3f";

// two arrows that point away from each other, with a white c between them.
function mark(c, x, y, r) {
  const fill = (color, points) => { c.fillStyle = color; c.beginPath(); points.forEach(([a, b], i) => c[i ? "lineTo" : "moveTo"](x + a * r, y + b * r)); c.fill(); };
  fill(red, [[-1.25, 0], [-0.42, -0.86], [-0.2, -0.86], [-0.2, 0.86], [-0.42, 0.86]]);
  fill(blue, [[1.25, 0], [0.42, -0.86], [-0.2, -0.86], [-0.2, 0.86], [0.42, 0.86]]);
  c.strokeStyle = "#ffffff"; c.lineWidth = r * 0.3;
  c.beginPath(); c.arc(x + r * 0.08, y, r * 0.52, 0.75, Math.PI * 2 - 0.75); c.stroke();
}

function word(c, text, x, y, wide, size, color) {
  c.font = `800 ${size}px "Arial Rounded MT Bold", "Trebuchet MS", Arial, sans-serif`;
  c.textBaseline = "middle"; c.textAlign = "left"; c.fillStyle = color;
  c.save(); c.translate(x, y); c.scale(Math.min(1, wide / c.measureText(text).width), 1); c.fillText(text, 0, 0); c.restore();
}

const noise = (i) => { const v = Math.sin(i * 127.1) * 43758.5; return v - Math.floor(v); };
const goods = ["#c94b3b", "#e0b23c", "#5b8f4a", "#e9e2d0", "#3f6f96", "#d9803a", "#8c5a8f", "#b8c7a0"];

// a wall of augusta: 8 m wide, 24 m high, 32 dots a metre. y counts metres up from the street.
const tall = (draw) => canvasMap(256, 768, (c) => draw((color, x, y, w, h) => { c.fillStyle = color; c.fillRect(x * 32, 768 - (y + h) * 32, w * 32, h * 32); }));
function bricks(rect, from) {
  rect("#a08063", 0, from, 8, 24 - from);
  for (let row = 0; row < (24 - from) * 4; row++) for (let k = 0; k < 16; k++) {
    const tone = noise(row * 31 + k);
    rect(tone > 0.75 ? "#ab8b6c" : tone > 0.45 ? "#a28165" : tone > 0.15 ? "#98775b" : "#8b6b51", (k + (row % 2) / 2) / 2, from + row / 4 + 0.03, 0.47, 0.2);
  }
}
// the open floor of the garage behind a parapet of concrete.
function garage(rect, wall) {
  rect(wall, 0, 0, 8, 6);
  rect("#17191b", 0, 0.9, 8, 1.7);
  for (const x of [0, 4]) rect("#8d8a82", x, 0, 0.45, 2.7);
  rect("#c9c4b6", 0, 2.7, 8, 0.12);
}

export function carrefour(material) {
  material.carRed = { color: 0xb8272c, roughness: 0.55 };
  material.carBlue = { color: 0x1e4f9e, roughness: 0.5 };
  material.carGreen = { color: 0x4a9b3f, roughness: 0.5 };
  material.carCream = { color: 0xb9ad90, roughness: 0.9 };
  material.carOrange = { color: 0xd9894f, roughness: 0.8 };
  // six metres of pale concrete with stains and joints.
  material.carLot = { map: canvasMap(512, 512, (c, w, h) => {
    c.fillStyle = "#a9a9a3"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { c.fillStyle = noise(i) > 0.5 ? "#b3b3ad55" : "#9a9a9455"; c.fillRect(noise(i + 0.3) * w, noise(i + 0.6) * h, 3 + noise(i + 0.9) * 9, 3 + noise(i + 0.1) * 9); }
    c.fillStyle = "#8f8f8955"; c.fillRect(0, 0, w, 2); c.fillRect(0, 0, 2, h);
  }), roughness: 0.92 };
  material.carTrolley = { map: canvasMap(128, 128, (c, w, h) => {
    c.fillStyle = "#6d7478"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#cfd5d8"; for (let x = 0; x < w; x += 16) c.fillRect(x, 0, 4, h); for (let y = 0; y < h; y += 16) c.fillRect(0, y, w, 3);
    c.fillStyle = blue; c.fillRect(0, 0, w, 14);
  }), roughness: 0.4, metalness: 0.4 };
  material.carYellow = { color: 0xd9a514, roughness: 0.6 };
  // the beam over a way in, 14 by 1.7 metres, with the sign of the shop in white.
  material.carWelcome = { map: canvasMap(1400, 170, (c, w, h) => {
    c.fillStyle = "#b8272c"; c.fillRect(0, 0, w, h);
    word(c, "Bienvenidos", 130, h / 2 + 4, 560, 100, "#f4f1ee");
    c.fillStyle = "#f4f1ee"; for (const side of [-1, 1]) { c.beginPath(); c.moveTo(1240 + side * 64, 62); c.lineTo(1240 + side * 20, 18); c.lineTo(1240 + side * 5, 18); c.lineTo(1240 + side * 5, 106); c.lineTo(1240 + side * 20, 106); c.fill(); }
    c.strokeStyle = "#b8272c"; c.lineWidth = 13; c.beginPath(); c.arc(1244, 62, 24, 0.75, Math.PI * 2 - 0.75); c.stroke();
    word(c, "Centro Comercial Actur", 1130, 138, 220, 24, "#f4f1ee");
  }), roughness: 0.55 };
  material.carNoEntry = { map: canvasMap(128, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = "#f5f5f5"; c.beginPath(); c.arc(64, 64, 63, 0, 7); c.fill();
    c.fillStyle = "#c8102e"; c.beginPath(); c.arc(64, 64, 58, 0, 7); c.fill();
    c.fillStyle = "#f5f5f5"; c.fillRect(20, 53, 88, 22);
  }), alphaTest: 0.5, roughness: 0.5 };
  // two metres of railing.
  material.carRail = { map: canvasMap(256, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.fillStyle = "#8b9194";
    c.fillRect(0, 2, w, 9); c.fillRect(0, 108, w, 7); c.fillRect(0, 0, 10, h);
    for (let x = 22; x < w; x += 18) c.fillRect(x, 6, 6, 104);
  }), alphaTest: 0.4, roughness: 0.5, metalness: 0.3 };
  // long ribs of metal that lie one above the other.
  material.carSilver = { map: canvasMap(256, 256, (c, w, h) => {
    for (let y = 0; y < h; y += 32) {
      const g = c.createLinearGradient(0, y, 0, y + 32);
      g.addColorStop(0, "#d3d6d6"); g.addColorStop(0.55, "#b7bbbc"); g.addColorStop(0.9, "#9a9fa1"); g.addColorStop(1, "#7f8587");
      c.fillStyle = g; c.fillRect(0, y, w, 32);
    }
    c.fillStyle = "#8f9597"; c.fillRect(0, 0, 2, h);
  }), roughness: 0.42, metalness: 0.35 };
  material.carStone = { map: canvasMap(384, 232, (c, w, h) => {
    for (let k = 0; k < 6; k++) for (let r = 0; r < 4; r++) {
      const v = 58 + noise(k * 7 + r) * 14 | 0;
      c.fillStyle = `rgb(${v},${v + 2},${v + 5})`; c.fillRect(k * 64 + 1, r * 58 + 1, 62, 56);
    }
  }), roughness: 0.7 };
  // 23 by 7.5 metres: tiles that grow dense towards the right.
  material.carTiles = { map: canvasMap(1472, 480, (c, w, h) => {
    c.fillStyle = "#c3c7c7"; c.fillRect(0, 0, w, h);
    const size = 40;
    for (let x = 0; x < w; x += size) for (let y = 0; y < h; y += size) {
      const i = x / size * 53 + y / size * 7 + 3, far = x / w;
      c.fillStyle = "#b9bebe"; c.fillRect(x + 1, y + 1, size - 2, size - 2);
      if (noise(i) > (far - 0.45) * 1.55) continue;
      const tone = noise(i + 900);
      c.fillStyle = tone < 0.2 + far * 0.5 ? "#a81e33" : tone < 0.9 ? "#d9bd6a" : "#e6e2d2";
      c.fillRect(x + 1, y + 1, size - 2, size - 2);
    }
  }), roughness: 0.4, metalness: 0.15 };
  material.carName = { map: canvasMap(1152, 192, (c, w, h) => {
    c.fillStyle = "#fafafa"; c.fillRect(0, 0, w, h);
    word(c, "Carrefour", 40, h / 2 + 4, 790, 172, blue); mark(c, 988, h / 2, 88);
  }), roughness: 0.5 };
  material.carLetters = { map: canvasMap(1152, 192, (c, w, h) => { c.clearRect(0, 0, w, h); word(c, "Carrefour", 20, h / 2 + 4, 800, 180, blue); mark(c, 990, h / 2, 94); }), alphaTest: 0.4, roughness: 0.5 };
  material.carExpress = { map: canvasMap(1152, 192, (c, w, h) => {
    c.fillStyle = "#fafafa"; c.fillRect(0, 0, w, h);
    mark(c, 130, h / 2, 82); word(c, "Carrefour", 260, h / 2 + 4, 500, 118, blue); word(c, "express", 786, h / 2 + 4, 340, 118, green);
  }), roughness: 0.5 };
  material.carTotem = { map: canvasMap(256, 600, (c, w, h) => {
    c.fillStyle = "#fafafa"; c.fillRect(0, 0, w, 210); mark(c, 128, 82, 58); word(c, "Carrefour", 20, 178, 216, 48, blue);
    c.fillStyle = blue; c.fillRect(0, 210, w, h - 210);
    ["SP 95", "SP 98", "DIESEL"].forEach((text, i) => {
      const y = 280 + i * 110;
      word(c, text, 16, y, 96, 30, "#ffffff"); c.fillStyle = "#101418"; c.fillRect(120, y - 36, 122, 72); word(c, ["1,449", "1,589", "1,399"][i], 128, y + 2, 106, 44, "#ffc83a");
    });
  }), roughness: 0.5 };
  material.carPump = { map: canvasMap(128, 256, (c, w, h) => {
    c.fillStyle = "#eef0f1"; c.fillRect(0, 0, w, h); c.fillStyle = blue; c.fillRect(0, 0, w, 40); mark(c, 64, 20, 15);
    c.fillStyle = "#14181b"; c.fillRect(22, 56, 84, 48); c.fillStyle = "#9fd07a"; c.fillRect(30, 64, 68, 13); c.fillRect(30, 83, 68, 13);
    ["#2c8c3c", "#e0b23c", "#1c1c1c"].forEach((color, i) => { c.fillStyle = color; c.fillRect(18 + i * 34, 126, 22, 62); });
  }), roughness: 0.5 };
  material.carShutter = { map: canvasMap(128, 128, (c, w, h) => {
    c.fillStyle = "#c9cdce"; c.fillRect(0, 0, w, h); c.fillStyle = "#a4aaac"; for (let y = 0; y < h; y += 9) c.fillRect(0, y, w, 2);
    c.fillStyle = "#4a5053"; c.fillRect(0, 0, 4, h); c.fillRect(w - 4, 0, 4, h); c.fillRect(0, 0, w, 4);
  }), roughness: 0.55 };
  material.carVault = { map: canvasMap(128, 128, (c, w, h) => {
    c.fillStyle = "#c6cbbf"; c.fillRect(0, 0, w, h); c.fillStyle = "#8a908a"; c.fillRect(0, 0, 5, h); c.fillRect(w / 2, 0, 3, h);
  }), roughness: 0.35 };
  // four cells of four metres: fruit, the sliding doors, shelves, a poster.
  material.carGlass = { map: canvasMap(2048, 384, (c, w, h) => {
    for (let k = 0; k < 4; k++) {
      const x = k * 512, light = c.createLinearGradient(0, 0, 0, h);
      light.addColorStop(0, "#f2f3ee"); light.addColorStop(0.5, "#c9ccc6"); light.addColorStop(1, "#6f7371");
      c.fillStyle = light; c.fillRect(x, 0, 512, h);
      if (k === 1) {
        c.fillStyle = "#525c63"; c.fillRect(x + 90, 60, 332, h - 60);
        c.fillStyle = "#dfe2dc"; c.fillRect(x + 104, 74, 146, h - 80); c.fillRect(x + 262, 74, 146, h - 80);
        c.fillStyle = blue; c.fillRect(x + 104, 190, 146, 14); c.fillRect(x + 262, 190, 146, 14);
        mark(c, x + 256, 32, 24);
      } else {
        for (let row = 0; row < 4; row++) {
          const y = 110 + row * 62;
          for (let i = 0; i < 26; i++) {
            const size = 20 + noise(i * 3 + row * 17 + k) * 20;
            c.fillStyle = goods[noise(i + row * 41 + k * 9) * 8 | 0]; c.fillRect(x + 22 + i * 18, y + 44 - size, 15, size);
          }
          c.fillStyle = "#6b6e6c"; c.fillRect(x + 16, y + 44, 480, 6);
        }
        if (k === 3) { c.fillStyle = "#fafafaf0"; c.fillRect(x, 60, 512, h); mark(c, x + 256, 214, 96); }
      }
      c.fillStyle = "#454d52"; c.fillRect(x, 0, 8, h); c.fillRect(x + 504, 0, 8, h); c.fillRect(x, 0, 512, 10); c.fillRect(x, h - 22, 512, 22);
    }
  }), roughness: 0.3, metalness: 0.05 };
  material.augPlinth = { map: tall((rect) => { rect("#aaa598", 0, 0, 8, 24); garage(rect, "#aaa598"); }), roughness: 0.85 };
  material.augBrick = { map: tall((rect) => {
    garage(rect, "#aaa598"); rect("#3a2c22", 0, 3.4, 8, 2.6); rect("#a08063", 0, 2.8, 1.2, 3.2); bricks(rect, 6.2); rect("#8f979b", 0, 6, 8, 0.22);
  }), roughness: 0.85 };
  material.augRed = { map: tall((rect) => {
    garage(rect, "#aaa598"); rect("#a83a30", 0, 6, 8, 2.9);
    for (const x of [1, 2.3, 5.4]) { rect("#2a2422", x, 6.5, 0.8, 2); rect("#58646a", x + 0.1, 6.6, 0.6, 1.8); }
    bricks(rect, 9.1); rect("#8f979b", 0, 8.9, 8, 0.22);
  }), roughness: 0.85 };
  material.augCream = { map: tall((rect) => {
    garage(rect, "#b0a68c"); rect("#40382c", 0, 3.3, 8, 2.4); rect("#a08063", 0, 2.8, 0.9, 3); rect("#c4b48e", 0, 5.8, 8, 18.2);
    for (let y = 5.8; y < 24; y += 1.2) rect("#a89a78", 0, y, 8, 0.05);
    for (let x = 0; x < 8; x += 2) rect("#ab9d7b", x, 5.8, 0.05, 18.2);
    for (let x = 0.2; x < 8; x += 0.4) rect("#6d624b", x, 6.3, 0.16, 0.7);
  }), roughness: 0.9 };
}

// the pictures of the mercadona supermarkets, see mercadona.py, and the seven of them outside the detailed city.
import * as T from "./three.js";
import { canvasMap } from "./surfaces.js";

const green = "#00803c", orange = "#f39a1f", panel = "#dcdfdb";

// a basket in a ring, after the round sign of the shops.
function mark(c, x, y, r) {
  const disc = (color, size) => { c.fillStyle = color; c.beginPath(); c.arc(x, y, r * size, 0, 7); c.fill(); };
  disc(green, 1); disc("#ffffff", 0.86); disc(orange, 0.78);
  c.fillStyle = c.strokeStyle = green;
  c.lineWidth = r * 0.12;
  c.beginPath(); c.moveTo(x - r * 0.52, y - r * 0.02); c.lineTo(x + r * 0.52, y - r * 0.02); c.lineTo(x + r * 0.36, y + r * 0.46); c.lineTo(x - r * 0.36, y + r * 0.46); c.fill();
  c.beginPath(); c.arc(x, y - r * 0.02, r * 0.36, Math.PI, 0); c.stroke();
}

const letters = (c, text, x, y, size, color = green) => {
  c.fillStyle = color; c.font = `800 ${size}px "Arial Black", Arial, sans-serif`; c.textBaseline = "middle"; c.fillText(text, x, y);
};

// colour noise that never repeats in a row, for shelves behind the glass.
const goods = ["#c94b3b", "#e0b23c", "#5b8f4a", "#e9e2d0", "#3f6f96", "#d9803a", "#8c5a8f", "#b8c7a0"];

export function mercadona(material) {
  material.mercaGreen = { color: 0x00803c, roughness: 0.5 };
  material.mercaPanel = { map: canvasMap(256, 256, (c, w, h) => {
    c.fillStyle = panel; c.fillRect(0, 0, w, h);
    c.fillStyle = "#c3c7c3"; for (let x = 0; x < w; x += 64) c.fillRect(x, 0, 2, h);
    c.fillStyle = "#cdd1cd"; c.fillRect(0, 0, w, 2);
  }), roughness: 0.55 };
  material.mercaName = { map: canvasMap(1024, 128, (c, w, h) => {
    c.fillStyle = "#f3f4f0"; c.fillRect(0, 0, w, h);
    mark(c, 76, h / 2, 54);
    c.textAlign = "left";
    c.font = '800 98px "Arial Black", Arial, sans-serif';
    c.save(); c.translate(156, 0); c.scale(Math.min(1, 840 / c.measureText("MERCADONA").width), 1); letters(c, "MERCADONA", 0, h / 2 + 5, 98); c.restore();
  }), roughness: 0.5 };
  material.mercaRound = { map: canvasMap(128, 128, (c, w, h) => { c.fillStyle = "#f3f4f0"; c.fillRect(0, 0, w, h); mark(c, 64, 64, 60); }), roughness: 0.5 };
  material.mercaPost = { map: canvasMap(256, 512, (c, w, h) => {
    c.fillStyle = "#26292b"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#12a150"; c.beginPath(); c.roundRect(38, 26, 180, 180, 30); c.fill();
    c.textAlign = "center"; letters(c, "P", 128, 122, 150, "#ffffff");
    mark(c, 128, 300, 68);
    c.save(); c.translate(128, 0); c.scale(0.62, 1); letters(c, "MERCADONA", 0, 430, 50, "#ffffff"); c.restore();
  }), roughness: 0.5 };
  material.solar = { map: canvasMap(128, 128, (c, w, h) => {
    c.fillStyle = "#9aa3ab"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#18243d"; for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) c.fillRect(x * 32 + 1, y * 32 + 1, 30, 30);
  }), roughness: 0.25, metalness: 0.3 };
  // four cells of four metres: fruit, the sliding doors, bread and bottles, a poster on frosted glass.
  material.mercaGlass = { map: canvasMap(2048, 384, (c, w, h) => {
    for (let k = 0; k < 4; k++) {
      const x = k * 512, light = c.createLinearGradient(0, 0, 0, h);
      light.addColorStop(0, "#f4f1e4"); light.addColorStop(0.5, "#cfcab8"); light.addColorStop(1, "#77766c");
      c.fillStyle = light; c.fillRect(x, 0, 512, h);
      if (k === 1) {
        c.fillStyle = "#5d6b6e"; c.fillRect(x + 90, 60, 332, h - 60);
        c.fillStyle = "#e6e2d0"; c.fillRect(x + 104, 74, 146, h - 80); c.fillRect(x + 262, 74, 146, h - 80);
        c.fillStyle = "#9d9a8c"; c.fillRect(x + 104, 270, 146, h - 276); c.fillRect(x + 262, 270, 146, h - 276);
        c.fillStyle = green; c.fillRect(x + 104, 190, 146, 14); c.fillRect(x + 262, 190, 146, 14);
        mark(c, x + 256, 32, 26);
      } else {
        for (let row = 0; row < 4; row++) {
          const y = 110 + row * 62;
          for (let i = 0; i < 26; i++) {
            const tall = k === 0 ? 20 + ((i * 7 + row * 3) % 5) : 30 + ((i * 11 + row * 5) % 14);
            c.fillStyle = goods[(i * 5 + row * 3 + k + (i >> 2)) % goods.length];
            c.fillRect(x + 22 + i * 18, y + 44 - tall, 15, tall);
          }
          c.fillStyle = "#6f6b60"; c.fillRect(x + 16, y + 44, 480, 6);
        }
        if (k === 3) { c.fillStyle = "#f1f2edee"; c.fillRect(x, 60, 512, h); mark(c, x + 256, 214, 110); }
        c.fillStyle = "#ffffff22"; c.beginPath(); c.moveTo(x + 60, 0); c.lineTo(x + 190, 0); c.lineTo(x + 60, h); c.lineTo(x - 0, h); c.fill();
      }
      c.fillStyle = "#4b5355"; c.fillRect(x, 0, 8, h); c.fillRect(x + 504, 0, 8, h); c.fillRect(x, 0, 512, 10); c.fillRect(x, h - 22, 512, 22);
    }
  }), roughness: 0.3, metalness: 0.05 };
  material.mercaStrip = { map: canvasMap(256, 96, (c, w, h) => {
    const sky = c.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, "#8fa8b3"); sky.addColorStop(1, "#40525b");
    c.fillStyle = sky; c.fillRect(0, 0, w, h);
    c.fillStyle = "#e9efe9"; for (let y = 22; y < h; y += 22) c.fillRect(0, y, w, 3);
    c.fillStyle = "#353d40"; c.fillRect(0, 0, 5, h); c.fillRect(w / 2, 0, 4, h);
  }), roughness: 0.2, metalness: 0.2 };
}

// metres south and west, width, depth, turn, height, a place that the entrance looks at, panels for the sun. boxes of region/world.json.gz.
const outer = {
  "avenida de los estudiantes 1": [-2191.2, -4041.2, 67.3, 43.6, 1.9455, 7.8, -2187, -3981, true],
  "calle de el limpiabotas 1": [3311.2, 5052.5, 44.7, 68.2, 2.3751, 7.8, 3306, 5000, true],
  "calle de joaquín rodrigo": [1669.3, 5916.6, 55.1, 61, 2.1948, 7.8, 1715, 5894, true],
  "ronda del ibón de plan 50": [-415.5, 5073, 41, 22, 2.88, 7.6, -424, 5110, false],
  "cuarte de huerva": [6832, 5640, 68, 33.6, 0.7029, 8, 6872, 5655, false],
  "utebo, avenida de puerto rico": [-5606.2, 9995.3, 52.1, 62.6, 0.5594, 8, -5597, 9946, true],
  "villanueva de gállego": [-12214.9, -3709.1, 103.1, 94.9, 0.9372, 9.8, -12166, -3757, true],
};
const near = 1800;

// the plain houses of the region where a hall stands now.
export const underShop = ([x, z]) => Object.values(outer).some(([a, b, wide, deep, turn]) => {
  const dx = x - a, dz = z - b, c = Math.cos(turn), s = Math.sin(turn);
  return Math.abs(dx) + Math.abs(dz) < 150 && Math.abs(dx * c + dz * s) < wide * 0.42 && Math.abs(dz * c - dx * s) < deep * 0.42;
});

function shop([x, z, wide, deep, turn, high, lookX, lookZ, sun], height, looks) {
  const parts = new Map(), c = Math.cos(turn), s = Math.sin(turn);
  const at = (a, b) => [x + a * c - b * s, z + a * s + b * c];
  const base = Math.max(...[[-1, -1], [-1, 1], [1, 1], [1, -1]].map(([i, j]) => height(...at(i * wide / 2, j * deep / 2))));
  // the side that looks at the parking lot becomes the front.
  const [dx, dz] = [lookX - x, lookZ - z], a = dx * c + dz * s, b = -dx * s + dz * c;
  const sides = [[wide, deep, 0, b], [deep, wide, 1, -a], [wide, deep, 2, -b], [deep, wide, 3, a]].map(([long, far, n, ahead]) => ({ long, far: far / 2 + 0.25, n, ahead: ahead - far / 2 }));
  // a point of a side: along it from left to right, out of it, up.
  const point = ({ far, n }, along, out, up) => {
    const t = turn + n * Math.PI / 2, q = far + out;
    return [x + along * Math.cos(t) - q * Math.sin(t), base + up, z + along * Math.sin(t) + q * Math.cos(t)];
  };
  const quad = (look, corners, uv) => {
    if (!parts.has(look)) parts.set(look, { p: [], uv: [] });
    const part = parts.get(look);
    for (const i of [0, 1, 2, 0, 2, 3]) part.p.push(...corners[i]), part.uv.push(...uv[i]);
  };
  const wall = (look, side, from, to, out, low, top, tile) => {
    const u = tile ? (to - from) / tile : 1, v = tile ? (top - low) / tile : 1;
    quad(look, [[from, low], [to, low], [to, top], [from, top]].map(([l, h]) => point(side, l, out, h)), [[0, v], [u, v], [u, 0], [0, 0]]);
  };
  const shelf = (look, side, from, to, out, up) => {
    quad(look, [[from, out], [to, out], [to, 0], [from, 0]].map(([l, o]) => point(side, l, o, up)), [[0, 0], [1, 0], [1, 1], [0, 1]]);
    quad(look, [[from, 0], [to, 0], [to, out], [from, out]].map(([l, o]) => point(side, l, o, up - 0.02)), [[0, 0], [1, 0], [1, 1], [0, 1]]);
  };
  for (const side of sides) {
    const half = side.long / 2 + 0.25;
    wall("mercaPanel", side, -half, half, 0, -12, high + 0.5, 4);
    wall("mercaGreen", side, -half, half, 0.06, high - 0.75, high - 0.35);
  }
  const top = (look, w, d, up, i = 0, j = 0) => quad(look, [[-w, d], [w, d], [w, -d], [-w, -d]].map(([p, q]) => { const [e, f] = at(i + p, j + q); return [e, base + up, f]; }), [[0, 0], [1, 0], [1, d / w], [0, d / w]]);
  top("roof", wide / 2 + 0.25, deep / 2 + 0.25, high + 0.5);
  if (sun) for (let i = -wide / 2 + 6; i < wide / 2 - 5; i += 4) for (let j = -deep / 2 + 9; j < deep / 2 - 8; j += 11) top("solar", 1.3, 5, high + 0.7, i, j);
  const front = sides.reduce((p, q) => (q.ahead > p.ahead ? q : p));
  const width = Math.min(24, front.long - 2), bays = Math.round(width / 4);
  for (let k = 0; k < bays; k++) {
    const cell = k === bays >> 1 ? 1 : [0, 2, 3][k % 3], l = -width / 2 + k * width / bays;
    quad("mercaGlass", [[l, 0.1], [l + width / bays, 0.1], [l + width / bays, 3.4], [l, 3.4]].map(([q, h]) => point(front, q, 0.1, h)), [[cell / 4, 1], [(cell + 1) / 4, 1], [(cell + 1) / 4, 0], [cell / 4, 0]]);
  }
  shelf("mercaGreen", front, -width / 2, width / 2, 2.6, 3.7);
  wall("mercaGreen", front, -width / 2, width / 2, 2.6, 3.5, 3.7);
  const name = Math.min(15, width - 1);
  wall("mercaName", front, -name / 2, name / 2, 0.12, 4.05, 4.05 + name / 8);
  for (const side of sides) if (side !== front && side.long > 16) wall("mercaName", side, -5, 5, 0.12, high - 2.2, high - 0.95);
  return [...parts].map(([look, { p, uv }]) => {
    const shape = new T.BufferGeometry();
    shape.setAttribute("position", new T.Float32BufferAttribute(p.map((v, i) => v - [x, base, z][i % 3]), 3));
    shape.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    shape.computeVertexNormals();
    const mesh = new T.Mesh(shape, looks[look]);
    mesh.position.set(x, base, z);
    mesh.receiveShadow = true;
    return mesh;
  });
}

// each stands while the player is near it.
export function outerShops({ scene, height }) {
  const shown = new Map();
  let looks;
  function drop(key) {
    for (const mesh of shown.get(key)) mesh.removeFromParent(), mesh.geometry.dispose();
    shown.delete(key);
  }
  return {
    update(p) {
      for (const [key, row] of Object.entries(outer)) {
        const away = Math.hypot(p.x - row[0], p.z - row[1]);
        if (away > near + 300 && shown.has(key)) drop(key);
        if (away > near || shown.has(key)) continue;
        if (!looks) {
          const kinds = { roof: { color: 0xc9cbc7, roughness: 0.9 } };
          mercadona(kinds);
          looks = Object.fromEntries(Object.entries(kinds).map(([k, v]) => [k, new T.MeshStandardMaterial(v)]));
        }
        const meshes = shop(row, height, looks);
        scene.add(...meshes);
        shown.set(key, meshes);
      }
    },
    dispose() {
      for (const key of [...shown.keys()]) drop(key);
      for (const look of Object.values(looks ?? {})) look.map?.dispose(), look.dispose();
    },
  };
}

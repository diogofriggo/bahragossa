// the ebro, the lower gállego and the huerva for the boats of watercraft.js. where they can go comes from boats.py. the water itself is
// drawn by land.js and by huervaWater in signs.js, so here is only how high it lies.
import { shoreline } from "./harbour.js";
import { groundLevel } from "./relief.js";
import { distance, launchAt } from "./seamanship.js";

const hulls = {
  ski: { free: true },
  // half as long as the ferry of toronto, or it would not fit between the piers.
  ferry: { free: true, radius: 2.8, keel: [-7.2, -4.8, -2.4, 0, 2.4, 4.8, 7.2], thrust: 1.8, brake: 2.6, agile: 2.2 },
};
export const names = { ski: "Jet ski", ferry: "River boat" };

export async function openRiver() {
  const response = await fetch(new URL("ebro.json", import.meta.url));
  if (!response.ok) throw Error("The map of the river did not arrive");
  const data = await response.json();
  const [step, north, east, rows, cols] = data.wide;
  // the narrow river, in short pieces. x, z and height at both ends.
  const reach = 14, pieces = new Map(), cell = (x, z) => Math.floor(x / 32) * 4096 + Math.floor(z / 32);
  for (const line of data.stream) for (let i = 1; i < line.length; i++) {
    const a = line[i - 1], b = line[i], seen = new Set();
    for (const x of [Math.min(a[0], b[0]) - reach, Math.max(a[0], b[0]) + reach]) for (const z of [Math.min(a[1], b[1]) - reach, Math.max(a[1], b[1]) + reach]) seen.add(cell(x, z));
    for (const id of seen) pieces.set(id, [...(pieces.get(id) ?? []), [a, b]]);
  }
  function wide(x, z) {
    const u = Math.min(rows - 1.001, Math.max(0, (x - north) / step)), v = Math.min(cols - 1.001, Math.max(0, (-z - east) / step));
    const r = Math.floor(u), c = Math.floor(v), a = u - r, b = v - c, at = (i, j) => data.level[(r + i) * cols + c + j] / 100;
    return a + b <= 1 ? (1 - a - b) * at(0, 0) + a * at(1, 0) + b * at(0, 1) : (a + b - 1) * at(1, 1) + (1 - a) * at(0, 1) + (1 - b) * at(1, 0);
  }
  /** how high the water is drawn at a place, counted from the street ground like everything else. */
  function level(x, z) {
    let near = reach, high = 0;
    for (const [a, b] of pieces.get(cell(x, z)) ?? []) {
      const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.min(1, Math.max(0, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1)));
      const far = Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz);
      if (far < near) [near, high] = [far, a[2] + t * (b[2] - a[2])];
    }
    if (near === reach) return wide(x, z);
    // at the mouth one water runs into the other.
    const t = Math.min(1, Math.max(0, (near - 5) / (reach - 5)));
    return high + t * (wide(x, z) - high);
  }
  const stops = (kind) => data.stops[kind].map(([name, x, z]) => ({ name, x, z, island: false }));
  function after(kind, place) {
    const all = stops(kind);
    return all[(all.findIndex(({ name }) => name === place.name) + 1) % all.length];
  }
  const shores = {};
  return {
    level,
    stops,
    stop: (kind, name) => stops(kind).find((s) => s.name === name),
    nearest: (kind, p) => stops(kind).reduce((a, b) => (distance(p, b) < distance(p, a) ? b : a)),
    ground: groundLevel,
    names,
    title: (kind) => names[kind] + " · " + (kind === "ski" ? "Ebro and Huerva" : "Ebro"),
    livery: { board: "EBRO", size: 0.5, bands: [[0.875, 0.25, 0xb5121b], [0.5, 0.5, 0xf5b700], [0.125, 0.25, 0xb5121b]] },
    shore: (kind) => (shores[kind] ??= shoreline(data[kind])),
    departure(kind, from = stops(kind)[0]) {
      const to = after(kind, from), p = launchAt(kind, from, to, hulls[kind]);
      // the next stop may lie behind a bend, so the bow points to where the water is open longest.
      const { contact } = this.shore(kind);
      let best = -Infinity;
      for (let k = 0; k < 24; k++) {
        const turn = k * Math.PI / 12, dx = Math.sin(turn), dz = -Math.cos(turn);
        let far = 0;
        while (far < 220 && !contact(from.x + dx * far, from.z + dz * far, 1)) far += 1.5;
        const score = far + 40 * Math.cos(turn - p.heading);
        if (score > best) [best, p.heading] = [score, turn];
      }
      return p;
    },
    // another place to sail to, on the way.
    choose(p) {
      p.to = after(p.kind, p.to);
      if (distance(p, p.to) < 40) p.to = after(p.kind, p.to);
    },
    chart(canvas, edges) {
      const ctx = canvas.getContext("2d"), { width: w, height: h } = canvas, scale = 0.26, all = data;
      let next = 0;
      return (p) => {
        if (p.time > 0.1 && p.time < next) return;
        next = p.time + 0.1;
        const x = (z) => w / 2 - (z - p.z) * scale, y = (s) => h / 2 + (s - p.x) * scale;
        ctx.fillStyle = "#263d4c";
        ctx.fillRect(0, 0, w, h);
        ctx.beginPath();
        for (const ring of all[p.kind]) {
          ring.forEach(([u, v], i) => (i ? ctx.lineTo(x(v), y(u)) : ctx.moveTo(x(v), y(u))));
          ctx.closePath();
        }
        ctx.fillStyle = "#0f4a63";
        ctx.strokeStyle = "#749e97";
        ctx.lineWidth = 2;
        ctx.fill("evenodd");
        ctx.stroke();
        for (const stop of stops(p.kind)) {
          ctx.beginPath();
          ctx.arc(x(stop.z), y(stop.x), stop.name === p.to.name ? 11 : 6, 0, Math.PI * 2);
          ctx.fillStyle = stop.name === p.to.name ? "#ffbd65" : "#b3d7e7";
          ctx.fill();
        }
        ctx.font = "600 34px system-ui";
        ctx.fillStyle = "#d1e3ec";
        ctx.fillText("N", w - 42, 40);
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate(p.heading);
        ctx.beginPath();
        for (const [a, b] of [[0, -22], [14, 16], [0, 8], [-14, 16]]) ctx.lineTo(a, b);
        ctx.closePath();
        ctx.fillStyle = "#83ffdd";
        ctx.strokeStyle = "#041321";
        ctx.stroke();
        ctx.fill();
        ctx.restore();
      };
    },
  };
}

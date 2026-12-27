// contact wire, cross spans, stop flags and poles share just two batches.
import * as T from "./three.js";
import { place } from "./location.js";
import { canvasMap } from "./surfaces.js";

export function overhead(lines) {
  const bars = [],
    uv = [],
    signs = [],
    seen = new Set(),
    markers = new Set(),
    spans = new Set();
  function strip(a, b, c, d) {
    for (const v of [a, b, c, c, d, a]) bars.push(...v);
  }
  function cable(a, b, w) {
    const [x, y, z] = a,
      [u, v, t] = b;
    const m = Math.hypot(x - u, z - t) || 1;
    const dx = ((z - t) * w) / m,
      dz = ((u - x) * w) / m;
    strip([x, y - w, z], [u, v - w, t], [u, v + w, t], [x, y + w, z]);
    strip([x + dx, y, z + dz], [u + dx, v, t + dz], [u - dx, v, t - dz], [x - dx, y, z - dz]);
  }
  function pole(x, z, h, r) {
    strip([x - r, 0, z], [x + r, 0, z], [x + r, h, z], [x - r, h, z]);
    strip([x, 0, z - r], [x, 0, z + r], [x, h, z + r], [x, h, z - r]);
  }
  function flag(x, z, dx, dz) {
    const a = [x + dz * 0.21, 2.03, z - dx * 0.21],
      b = [x - dz * 0.21, 2.03, z + dx * 0.21];
    const c = [b[0], 2.97, b[2]],
      d = [a[0], 2.97, a[2]];
    for (const [dir, vertices] of [
      [-1, [a, b, c, c, d, a]],
      [1, [b, a, d, d, c, b]],
    ]) {
      for (const [u, y, v] of vertices) signs.push(u + dir * dx * 0.018, y, v + dir * dz * 0.018);
      uv.push(0, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 0);
    }
  }
  for (const line of lines) {
    // the old town has no wires, the trams run on their batteries there.
    const bare = (s) => line.bare?.some(([from, to]) => s > from && s < to);
    let along = 0;
    for (let i = 1; i < line.points.length; i++) {
      const [x, z, y] = line.points[i - 1],
        [u, t, v] = line.points[i];
      along += Math.hypot(u - x, t - z);
      if (bare(along)) continue;
      const key = x + ":" + z + ":" + u + ":" + t;
      if (seen.has(key)) continue;
      seen.add(key);
      cable([x, 5.6 + y, z], [u, 5.6 + v, t], 0.019);
    }
    for (let s = 15; s < line.length; s += 37) {
      const { x, z, dx, dz, y } = line.sample(s),
        key = Math.round(x / 22) + "," + Math.round(z / 22);
      if (bare(s) || spans.has(key)) continue;
      spans.add(key);
      if (place.tram) {
        // one post between the two tracks holds both wires.
        const post = [x + dz * 1.72, 6.3, z - dx * 1.72];
        cable(post, [x, 5.6 + y, z], 0.03);
        cable(post, [x + dz * 3.44, 5.6 + y, z - dx * 3.44], 0.03);
        pole(post[0], post[2], 6.6, 0.08);
        continue;
      }
      const a = [x - dz * 12, 6.8, z + dx * 12],
        b = [x + dz * 15, 6.8, z - dx * 15],
        mid = [x, 5.6 + y, z];
      cable(a, mid, 0.013);
      cable(mid, b, 0.013);
      pole(a[0], a[2], 6.94, 0.061);
    }
    // the platforms of halts.py have signs of their own.
    for (const [at, , side, platform] of line.stops) {
      if (platform) continue;
      // mark the rear of a narrow boarding island so the pole clears the front door.
      const { x, z, dx, dz } = line.sample(at + (side < 3 ? -14.6 : 15.9)),
        u = x - dz * side,
        v = z + dx * side;
      const key = Math.round(u / 4) + "," + Math.round(v / 4);
      if (markers.has(key)) continue;
      markers.add(key);
      pole(u, v, 2.04, 0.038);
      flag(u, v, dx, dz);
    }
  }
  const paint = canvasMap(128, 288, (ctx) => {
    ctx.fillStyle = "#f6f5e7";
    ctx.fillRect(0, 0, 128, 288);
    ctx.fillStyle = "#c81329";
    ctx.fillRect(0, 0, 128, 155);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = "bold 37px Arial";
    if (place.tram) ctx.font = "bold 25px Arial";
    ctx.fillText(place.tram ? "tranvía" : "TTC", 64, 45);
    ctx.fillRect(23, 67, 82, 58);
    ctx.fillStyle = "#c81329";
    ctx.fillRect(31, 75, 66, 24);
    ctx.fillRect(42, 113, 42, 4);
    ctx.fillStyle = "#14212d";
    ctx.font = "bold 31px Arial";
    ctx.fillText(place.tram ? "L1" : "STOP", 64, 203);
    ctx.fillStyle = "#c81329";
    ctx.fillRect(12, 227, 104, 8);
    ctx.fillRect(12, 246, 76, 5);
  });
  paint.flipY = true;
  const group = new T.Object3D();
  for (const [points, options, coords] of [
    [bars, { color: 0x343943 }],
    [signs, { map: paint }, uv],
  ]) {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    if (coords) geometry.setAttribute("uv", new T.Float32BufferAttribute(coords, 2));
    const mesh = new T.Mesh(geometry, new T.MeshBasicMaterial({ ...options, side: T.DoubleSide }));
    group.add(mesh);
  }
  return group;
}

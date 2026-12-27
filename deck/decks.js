// how high the ramps, bridges and trenches of the city lie, for the cars of the others. the player has the same steps in
// the simulation, see gardiner.rs.
const stride = 10;
let data;
fetch(new URL("./decks.bin", import.meta.url))
  .then((response) => response.arrayBuffer())
  .then((bytes) => {
    const [, count, tile, north, east, rows, cols, ends] = new Int32Array(bytes, 0, 8), start = 32 + 4 * stride * count;
    data = {
      tile, north, east, rows, cols,
      steps: new Float32Array(bytes, 32, stride * count),
      offsets: new Uint32Array(bytes, start, ends),
      items: new Uint32Array(bytes, start + 4 * ends),
    };
  })
  .catch((error) => console.error("the heights of the roads did not arrive", error));

/** put a car on the road that runs its way. a car on the street has no height of its own. */
export function lift(car) {
  if (!data) return;
  const { tile, north, east, rows, cols, steps, offsets, items } = data, { x, z, dx, dz } = car;
  const i = Math.floor(x / tile) - north, j = Math.floor(z / tile) - east;
  let best = Infinity, height, pitch = 0;
  if (i >= 0 && j >= 0 && i < rows && j < cols)
    for (let n = offsets[i * cols + j]; n < offsets[i * cols + j + 1]; n++) {
      const k = items[n] * stride, a = steps[k], b = steps[k + 1], u = steps[k + 2] - a, v = steps[k + 3] - b, length = Math.hypot(u, v);
      const along = (u * dx + v * dz) / length;
      if (Math.abs(along) < 0.86) continue;
      const t = Math.max(0, Math.min(1, ((x - a) * u + (z - b) * v) / (length * length)));
      const away = Math.hypot(x - a - t * u, z - b - t * v);
      if (away > steps[k + 6] / 2 + 0.8) continue;
      const rise = steps[k + 4] + (steps[k + 5] - steps[k + 4]) * t;
      const score = away + 6 * (1 - Math.abs(along)) + (car.roadY === undefined ? 0 : Math.min(4, Math.abs(rise - car.roadY)) * 4);
      if (score < best) [best, height, pitch] = [score, rise, Math.atan(((steps[k + 5] - steps[k + 4]) / length) * Math.sign(along))];
    }
  car.roadY = height;
  car.roadPitch = pitch;
}

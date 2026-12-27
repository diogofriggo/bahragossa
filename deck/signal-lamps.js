import * as T from "./three.js";

// the flashing lamps of a car: amber copies of the pieces that flash, shown only while they are lit.
// a model may name them in one mesh, "Signal". the others flash their own headlamps and rear lamps.
const cut = new WeakMap();
const amber = new T.MeshBasicMaterial({ side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
amber.color.setRGB(3.2, 0.62, 0);

function pieces(body) {
  const own = body.getObjectByName("Signal"), at = new T.Vector3(), corners = { 1: [], [-1]: [] };
  for (const mesh of own ? [own] : ["Headlight", "Brakelight"].map((name) => body.getObjectByName(name))) {
    if (!mesh?.geometry) continue;
    mesh.updateMatrix();
    const { index, attributes: { position } } = mesh.geometry, count = index?.count ?? position.count;
    for (let i = 0; i < count; i += 3) {
      const face = [0, 1, 2].map((k) => at.fromBufferAttribute(position, index ? index.getX(i + k) : i + k).applyMatrix4(mesh.matrix).toArray());
      const x = (face[0][0] + face[1][0] + face[2][0]) / 3;
      // the left of a car is +x. a lamp in the middle belongs to neither side.
      if (Math.abs(x) > 0.3) corners[x > 0 ? -1 : 1].push(...face.flat());
    }
  }
  return Object.fromEntries(Object.entries(corners).map(([side, list]) => [side, new T.BufferGeometry().setAttribute("position", new T.Float32BufferAttribute(list, 3))]));
}

/** adds the lamps to a body and returns what lights one side: 1 right, -1 left, 0 none. */
export function signalLamps(source, body) {
  if (!cut.has(source)) cut.set(source, pieces(body));
  body.getObjectByName("Signal")?.removeFromParent();
  const lamps = [1, -1].map((side) => {
    const mesh = new T.Mesh(cut.get(source)[side], amber);
    mesh.name = "signal-lamp";
    mesh.visible = false;
    body.add(mesh);
    return [side, mesh];
  });
  return (lit) => { for (const [side, mesh] of lamps) mesh.visible = side === lit; };
}

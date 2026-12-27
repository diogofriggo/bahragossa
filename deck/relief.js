// the ground of a city with hills. everything else in the game believes that its streets are level: the cars, the walls, the
// lights, the shadows and the camera. only when a corner reaches the screen does it rise with the street ground
// below it, measured from the ground below the camera, which stands still. so whatever a city holds lies on its hills.
//
// that happens in the shaders themselves. every shader that puts a place of the world on the screen gets a few lines after its
// end: they find the place again behind its corner of the screen, look up the ground there and move the corner.
// a shader that says "level ground" stays as it is, such as the sky.
import { place } from "./location.js";
import { Frustum, Matrix4 } from "./three.js";

// so high above the street the ground begins to matter less, and up there an aircraft no longer follows it.
const low = 150, high = 450;
let map, datum = 0;
const aloft = (y) => {
  const t = Math.min(1, Math.max(0, (y - low) / (high - low)));
  return 1 - t * t * (3 - 2 * t);
};

/** how high the street ground lies at a place, and nought in a flat city. */
export function groundLevel(x, z) {
  if (!map) return 0;
  const { north, east, step, rows, cols, heights } = map;
  const u = Math.min(rows, Math.max(0, (x - north) / step)), v = Math.min(cols, Math.max(0, (-z - east) / step));
  const r = Math.min(rows - 1, Math.floor(u)), c = Math.min(cols - 1, Math.floor(v)), a = u - r, b = v - c;
  const at = (i, j) => heights[(r + i) * (cols + 1) + c + j];
  return a + b <= 1 ? (1 - a - b) * at(0, 0) + a * at(1, 0) + b * at(0, 1) : (a + b - 1) * at(1, 1) + (1 - a) * at(0, 1) + (1 - b) * at(1, 0);
}
/** how much higher a place is drawn than it lies on the level map. */
export const liftAt = (x, y, z) => groundLevel(x, z) * aloft(y);
/** how steep the ground climbs in a direction, over the length of a car. */
export const climb = (x, z, dx, dz) => map ? (groundLevel(x + 5 * dx, z + 5 * dz) - groundLevel(x - 5 * dx, z - 5 * dz)) / 10 : 0;
/** the height of the ground below a camera. */
export const level = ({ matrixWorld: { elements: e } }) => liftAt(e[12], e[13], e[14]);
// from what lies on the hills to what the camera sees, and back.
const sink = new Matrix4();
export const lowered = (by) => sink.makeTranslation(0, -by, 0);

const declare = `
#define RELIEF
// a shader that has already lifted its corner says so.
bool reliefDone = false;
layout(std140) uniform Relief { highp mat4 reliefView; highp vec4 reliefEye, reliefLens, reliefDepth, reliefGrid; };
uniform highp sampler2D reliefMap;
highp float reliefAt(highp vec2 at) {
  highp vec2 size = vec2(textureSize(reliefMap, 0).yx - 1), spot = clamp((vec2(at.x, -at.y) - reliefGrid.xy) / reliefGrid.z, vec2(0.), size);
  highp vec2 cell = min(floor(spot), size - 1.), t = spot - cell;
  ivec2 c = ivec2(cell).yx;
  highp float e = texelFetch(reliefMap, c + ivec2(1, 0), 0).r, s = texelFetch(reliefMap, c + ivec2(0, 1), 0).r;
  return t.x + t.y <= 1. ? (1. - t.x - t.y) * texelFetch(reliefMap, c, 0).r + t.x * s + t.y * e
    : (t.x + t.y - 1.) * texelFetch(reliefMap, c + 1, 0).r + (1. - t.x) * e + (1. - t.y) * s;
}
// how much higher a place of the level world is drawn.
highp float reliefLift(highp vec3 at) {
  return reliefEye.w > 0. ? reliefAt(at.xz) * (1. - smoothstep(${low}., ${high}., at.y)) - reliefDepth.y : 0.;
}
`;
const finish = `
void main() {
  levelMain();
  if (reliefDone || reliefEye.w <= 0. || gl_Position.w == 0.) return;
  highp vec4 flatly = gl_Position;
  highp vec3 seen = vec3(0., 0., -flatly.w);
  seen.xy = (flatly.xy - reliefLens.zw * seen.z) / reliefLens.xy;
  highp vec3 up = reliefView[1].xyz * reliefLift(reliefEye.xyz + seen * mat3(reliefView));
  gl_Position.xy += reliefLens.xy * up.xy + reliefLens.zw * up.z;
  gl_Position.w -= up.z;
  // the sky and the far land hold their place behind everything.
  if (flatly.z > .999998 * flatly.w) gl_Position.z = flatly.z / flatly.w * gl_Position.w;
  else gl_Position.z += reliefDepth.x * up.z;
}
`;
const entry = /void\s+main\s*\(\s*(void)?\s*\)/;
function raise(source) {
  if (!/projectionMatrix\s*\*/.test(source) || source.includes("level ground") || !source.startsWith("#version 300 es")) return source;
  return source.replace(entry, declare + "void levelMain()") + finish;
}

/** teach a renderer the hills, before it has built its first shader. */
export function layRelief(renderer) {
  if (!place.relief) return;
  const gl = renderer.getContext(), kinds = new WeakMap(), known = new WeakSet();
  // three.js fills its pictures through the very last unit, so the hills have the one before it.
  const unit = gl.getParameter(gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS) - 2, slot = gl.getParameter(gl.MAX_UNIFORM_BUFFER_BINDINGS) - 1;
  const { createShader, shaderSource, useProgram } = gl;
  gl.createShader = (kind) => {
    const shader = createShader.call(gl, kind);
    kinds.set(shader, kind);
    return shader;
  };
  gl.shaderSource = (shader, source) => shaderSource.call(gl, shader, kinds.get(shader) === gl.VERTEX_SHADER ? raise(source) : source);
  gl.useProgram = (program) => {
    useProgram.call(gl, program);
    if (!program || known.has(program)) return;
    known.add(program);
    const where = gl.getUniformLocation(program, "reliefMap");
    if (!where) return;
    gl.uniform1i(where, unit);
    gl.uniformBlockBinding(program, gl.getUniformBlockIndex(program, "Relief"), slot);
  };
  const block = new Float32Array(32), buffer = gl.createBuffer();
  gl.bindBuffer(gl.UNIFORM_BUFFER, buffer);
  gl.bufferData(gl.UNIFORM_BUFFER, block.byteLength, gl.DYNAMIC_DRAW);
  gl.bindBufferBase(gl.UNIFORM_BUFFER, slot, buffer);
  const texture = gl.createTexture();
  function fill(rows, cols, heights) {
    const before = gl.getParameter(gl.ACTIVE_TEXTURE), flip = gl.getParameter(gl.UNPACK_FLIP_Y_WEBGL), align = gl.getParameter(gl.UNPACK_ALIGNMENT);
    const mixed = gl.getParameter(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL);
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, cols, rows, 0, gl.RED, gl.FLOAT, heights);
    for (const name of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, name, gl.NEAREST);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flip);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, mixed);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, align);
    gl.activeTexture(before);
  }
  fill(2, 2, new Float32Array(4));
  fetch(new URL("./relief.bin", import.meta.url)).then((r) => r.arrayBuffer()).then((bytes) => {
    const [north, east, step, rows, cols] = new Float32Array(bytes, 0, 5), heights = new Float32Array(bytes, 32);
    fill(rows + 1, cols + 1, heights);
    map = { north, east, step, rows, cols, heights };
  }).catch((error) => console.error("the hills of the city did not arrive", error));

  function send(camera) {
    if (camera && map) {
      const p = camera.projectionMatrix.elements, { x, y, z } = at(camera);
      datum = level(camera);
      block.set(camera.matrixWorldInverse.elements);
      block.set([x, y, z, 1, p[0], p[5], p[8], p[9], p[10], datum, 0, 0, map.north, map.east, map.step, 0], 16);
    } else {
      // The buffer starts at zero. Consecutive flat passes (clouds, glow,
      // temporal filtering) all use the same disabled state.
      if (block[19] === 0) return;
      block[19] = 0;
    }
    gl.bindBuffer(gl.UNIFORM_BUFFER, buffer);
    gl.bufferSubData(gl.UNIFORM_BUFFER, 0, block);
  }
  const at = ({ matrixWorld: { elements: e } }) => ({ x: e[12], y: e[13], z: e[14] });
  // only a camera with a lens looks at the hills. the sun draws its shadows on the level world, where they are looked up too.
  const { render } = renderer, { shadowMap } = renderer, shade = shadowMap.render;
  let current = null;
  renderer.render = (scene, camera) => {
    const outer = current;
    camera.updateMatrixWorld();
    current = camera.isPerspectiveCamera ? camera : null;
    send(current);
    try {
      render.call(renderer, scene, camera);
    } finally {
      send(current = outer);
    }
  };
  shadowMap.render = (...all) => {
    if (!shadowMap.needsUpdate && !shadowMap.autoUpdate) return shade.apply(shadowMap, all);
    send(null);
    shade.apply(shadowMap, all);
    send(current);
  };
  // the choice of what is in view still thinks that all is level, so it looks a little further up and down.
  const { setFromProjectionMatrix } = Frustum.prototype, wide = new Matrix4();
  Frustum.prototype.setFromProjectionMatrix = function (matrix, ...rest) {
    return setFromProjectionMatrix.call(this, widened(wide.copy(matrix)), ...rest);
  };
}
/** the matrix of a view that is higher, in a city with hills. */
export function widened(matrix) {
  if (map) for (const k of [1, 5, 9, 13]) matrix.elements[k] *= 0.8;
  return matrix;
}

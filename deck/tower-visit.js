// the visit to a tower: a lift with glass walls, a floor with open arches, and a small glazed room above it.
// the simulation knows nothing of it. the walker waits at the door, and only the camera goes up.
// the tower itself, with its well and its arches, belongs to the city (pilar.py). this adds what is inside.
import * as T from "./three.js";
import { place } from "./location.js";
import { canvasMap } from "./surfaces.js";

const EYE = 1.65, CABIN = 0.88, FAR = 36000;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const walk = { KeyW: [1, 0], ArrowUp: [1, 0], KeyS: [-1, 0], ArrowDown: [-1, 0], KeyA: [0, 1], ArrowLeft: [0, 1], KeyD: [0, -1], ArrowRight: [0, -1] };

function board({ lines: [first, second, ...rest] }) {
  const map = canvasMap(512, 1024, (c, w, h) => {
    c.fillStyle = "#7a1f2b";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#f3ead9";
    c.fillRect(0, 330, w, h - 330);
    c.textAlign = "center";
    c.font = "700 56px Georgia,serif";
    c.fillText(first, w / 2, 130, w - 50);
    c.fillText(second, w / 2, 205, w - 50);
    c.font = "80px Georgia,serif";
    c.fillText("↑", w / 2, 300);
    c.fillStyle = "#33211c";
    rest.forEach((line, i) => {
      c.font = (i < 2 ? "600 40px" : "32px") + " Helvetica Neue,Arial,sans-serif";
      c.fillText(line, w / 2, 430 + i * 105, w - 50);
    });
  });
  map.flipY = true;
  return map;
}

// everything stands in the axes of the tower: +z is the way out to the river, and y counts from the street.
function build({ lift, arches, room }) {
  const group = new T.Group(), cabin = new T.Group(), cube = new T.BoxGeometry();
  const steel = new T.MeshStandardMaterial({ color: 0x8b9195, roughness: 0.4, metalness: 0.5 });
  const dark = new T.MeshStandardMaterial({ color: 0x34383b, roughness: 0.7 });
  const lamp = new T.MeshBasicMaterial({ color: 0xfff1d6, toneMapped: false });
  const glass = new T.MeshStandardMaterial({ color: 0xbfd8dc, roughness: 0.08, transparent: true, opacity: 0.1, depthWrite: false, side: T.DoubleSide });
  const boxes = (into, material, list) => {
    const mesh = new T.InstancedMesh(cube, material, list.length), m = new T.Matrix4();
    list.forEach(([x, y, z, w, h, d], i) => mesh.setMatrixAt(i, m.makeScale(w, h, d).setPosition(x, y, z)));
    mesh.frustumCulled = false;
    into.add(mesh);
  };
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  // the frame that the cabin runs in: four posts, and a ring every three metres that shows how fast it goes.
  const frame = corners.map(([x, z]) => [x * 0.97, lift.high / 2, z * 0.97, 0.08, lift.high, 0.08]);
  for (let y = 3; y < lift.high; y += 3) for (const s of [-1, 1]) frame.push([s * 0.97, y, 0, 0.06, 0.1, 1.9], [0, y, s * 0.97, 1.9, 0.1, 0.06]);
  boxes(group, steel, frame);
  boxes(cabin, dark, [[0, -0.05, 0, 2 * CABIN, 0.1, 2 * CABIN], [0, 2.42, 0, 2 * CABIN, 0.1, 2 * CABIN]]);
  boxes(cabin, lamp, [[-0.45, 2.36, 0, 0.12, 0.02, 1.1], [0.45, 2.36, 0, 0.12, 0.02, 1.1]]);
  boxes(cabin, steel, [
    ...corners.map(([x, z]) => [x * CABIN, 1.2, z * CABIN, 0.05, 2.4, 0.05]),
    [-CABIN + 0.07, 0.95, 0, 0.04, 0.04, 1.6], [CABIN - 0.07, 0.95, 0, 0.04, 0.04, 1.6], [0, 0.95, -CABIN + 0.07, 1.6, 0.04, 0.04],
  ]);
  boxes(cabin, glass, [[-CABIN, 1.2, 0, 0.02, 2.4, 1.7], [CABIN, 1.2, 0, 0.02, 2.4, 1.7], [0, 1.2, -CABIN, 1.7, 2.4, 0.02]]);
  const doors = [-1, 1].map((s) => {
    const door = new T.Mesh(cube, glass);
    door.scale.set(CABIN, 2.4, 0.02);
    door.position.set((s * CABIN) / 2, 1.2, CABIN);
    cabin.add(door);
    return (open) => (door.position.x = s * CABIN * (0.5 + 0.9 * open));
  });
  group.add(cabin);

  // the net in the arches, against the pigeons.
  const net = canvasMap(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.strokeStyle = "#22262899";
    c.lineWidth = 3;
    for (let i = 0; i <= 256; i += 64) {
      c.beginPath();
      c.moveTo(i, 0), c.lineTo(i, h), c.moveTo(0, i), c.lineTo(w, i);
      c.stroke();
    }
  });
  net.wrapS = net.wrapT = T.RepeatWrapping;
  net.repeat.set(6, 35);
  const mesh = new T.MeshBasicMaterial({ map: net, transparent: true, depthWrite: false, side: T.DoubleSide });
  for (let k = 0; k < 8; k++) {
    const t = (k * Math.PI) / 4, sheet = new T.Mesh(new T.PlaneGeometry(1.64, arches.to - arches.from), mesh);
    sheet.position.set(3.2 * Math.sin(t), (arches.from + arches.to) / 2, 3.2 * Math.cos(t));
    sheet.rotation.y = t;
    group.add(sheet);
  }
  // the glass of the round room, with a rail to lean on.
  const pane = new T.Mesh(new T.CylinderGeometry(1.45, 1.45, 4, 32, 1, true), glass);
  pane.position.y = room.high + 2;
  const rail = new T.Mesh(new T.TorusGeometry(1.36, 0.03, 8, 40).rotateX(Math.PI / 2), steel);
  rail.position.y = room.high + 1;
  group.add(pane, rail);
  return { group, cabin, doors: (open) => doors.forEach((move) => move(open)) };
}

export function createTowerVisit(view, scene, camera, { signal, focus, schedule, rig }) {
  const site = place.lookout, { at, out, door, lift, room } = site;
  const world = view.parentNode, turn = Math.atan2(out[0], out[1]);
  const sign = new T.Mesh(new T.PlaneGeometry(1.1, 2.2), new T.MeshStandardMaterial({ map: board(site), roughness: 0.6 }));
  const plate = new T.Mesh(new T.BoxGeometry(1.2, 2.4, 0.08), new T.MeshStandardMaterial({ color: 0x3a3532, roughness: 0.7 }));
  plate.position.set(0, -0.1, -0.05);
  sign.add(plate);
  sign.position.set(site.board[0], 1.3, site.board[1]);
  sign.rotation.y = turn;
  scene.add(sign);

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = new URL("places.css", import.meta.url).href;
  const dock = document.createElement("div");
  dock.className = "places";
  dock.hidden = true;
  dock.innerHTML = `
    <button type="button" class="place-back"><kbd>Esc</kbd> <span></span></button>
    <button type="button" class="place-go"><kbd>Enter</kbd> <span></span></button>`;
  const shade = document.createElement("div");
  shade.style.cssText = "position:absolute;inset:0;background:#0b0a09;opacity:0;pointer-events:none";
  view.append(css, shade, dock);
  const [back, go] = dock.children;
  let inside, stage = "", clock = 0, near = false, from = null, before = null;
  // where the visitor stands, in the axes of the tower, and where they look.
  let x = 0, z = 0, yaw = 0, pitch = 0;
  const held = new Set(), touches = new Map();

  function prompt(onward, away) {
    dock.hidden = !onward && !away;
    for (const [button, text] of [[go, onward], [back, away]]) {
      button.hidden = !text;
      const label = button.querySelector("span");
      if (text && label.textContent !== text) label.textContent = text;
    }
  }
  function enter(next) {
    stage = next;
    clock = 0;
    if (next === "out") z = 0.1;
    schedule();
  }
  function begin(pose) {
    inside ??= build(site);
    inside.group.position.set(at[0], 0, at[1]);
    inside.group.rotation.y = turn;
    scene.add(inside.group);
    from = { x: pose.x, z: pose.z };
    before = { far: camera.far, near: camera.near, fov: camera.fov };
    camera.far = FAR;
    camera.near = 0.1;
    held.clear();
    x = z = 0;
    // start with the eyes to the river. the camera looks along its own -z.
    yaw = Math.PI;
    pitch = -0.05;
    enter("up");
  }
  function end() {
    if (!stage) return;
    stage = "";
    held.clear();
    touches.clear();
    scene.remove(inside.group);
    shade.style.opacity = 0;
    Object.assign(camera, before);
    camera.updateProjectionMatrix();
    rig.reset();
    prompt();
    focus();
    schedule();
  }
  let last = null;
  const onward = () => {
    if (!stage) near && last && begin(last);
    else if (stage === "up") enter("out");
    else if (stage === "floor") enter("climb");
    else if (stage === "top") enter("descend");
    else if (stage === "down") end();
    focus();
  };
  const away = () => {
    if (stage === "floor") enter("in");
    else if (stage === "top") enter("descend");
    else if (stage === "up" || stage === "down") end();
    focus();
  };
  go.onclick = onward;
  back.onclick = away;

  const busy = () => document.querySelector("dialog[open]") || !view.querySelector(".time-panel").hidden;
  window.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || !world.contains(e.target) || busy()) return;
    if (!stage) {
      if (e.code !== "Enter" || e.repeat || dock.hidden || e.target.closest("button")) return;
      e.preventDefault();
      e.stopPropagation();
      return onward();
    }
    // the time of the day may still change up there. the rest would reach the walker at the door.
    if (e.code === "KeyN" || e.code === "Tab" || (e.target.closest("button") && ["Enter", "Space"].includes(e.code))) return;
    e.preventDefault();
    e.stopPropagation();
    if (walk[e.code]) held.add(e.code);
    else if (e.repeat) return;
    else if (e.code === "Enter") onward();
    else if (e.key === "Escape") away();
    schedule();
  }, { signal, capture: true });
  window.addEventListener("keyup", (e) => held.delete(e.code), { signal, capture: true });
  window.addEventListener("blur", () => held.clear(), { signal });

  // the mouse looks around without a click, as in the street. a finger drags.
  const picture = (e) => stage && !busy() && (e.target === world || e.target === view || e.target.matches?.("canvas[data-surface]"));
  const look = (dx, dy) => {
    yaw -= dx * 0.004;
    pitch = clamp(pitch - dy * 0.004, -1.35, 1.2);
    schedule();
  };
  window.addEventListener("pointerdown", (e) => {
    if (!picture(e)) return;
    e.stopPropagation();
    if (e.pointerType !== "mouse") touches.set(e.pointerId, [e.clientX, e.clientY]);
    focus();
  }, { signal, capture: true });
  window.addEventListener("pointermove", (e) => {
    if (!picture(e)) return;
    e.stopPropagation();
    if (e.pointerType === "mouse") return look(e.movementX, e.movementY);
    const old = touches.get(e.pointerId);
    if (!old) return;
    // a dragged view follows the finger.
    look(old[0] - e.clientX, old[1] - e.clientY);
    touches.set(e.pointerId, [e.clientX, e.clientY]);
  }, { signal, capture: true });
  for (const kind of ["pointerup", "pointercancel"]) window.addEventListener(kind, (e) => touches.delete(e.pointerId), { signal, capture: true });

  // steps on a floor: a ring around the lift, or the little round room.
  function stroll(dt, least, most) {
    let ahead = 0, round = 0;
    for (const code of held) {
      ahead += walk[code][0];
      round += walk[code][1];
    }
    yaw += clamp(round, -1, 1) * 1.7 * dt;
    const step = clamp(ahead, -1, 1) * 1.3 * dt;
    x -= Math.sin(yaw) * step;
    z -= Math.cos(yaw) * step;
    const away = Math.hypot(x, z) || 1e-6, keep = clamp(away, least, most) / away;
    x *= keep;
    z *= keep;
  }

  /** move the visit on by dt seconds. true while the camera is in the tower. */
  function update(pose, dt, disabled) {
    last = pose;
    if (stage && (disabled || !pose.walking || Math.hypot(pose.x - from.x, pose.z - from.z) > 4)) end();
    if (!stage) {
      near = !disabled && pose.walking && !pose.room && Math.abs(pose.speed) < 4 && Math.hypot(pose.x - door[0], pose.z - door[1]) < 8;
      prompt(near && "Lift up the tower");
      return false;
    }
    clock += dt;
    let floor = lift.high, open = 1, dim = 0, cabin = lift.high;
    if (stage === "up" || stage === "down") {
      const t = Math.min(1, clock / lift.seconds), way = smooth(t);
      floor = cabin = lift.high * (stage === "up" ? way : 1 - way);
      open = 0;
      stroll(dt, 0, 0.35);
      dim = stage === "up" ? 1 - clock * 2 : (clock - lift.seconds + 0.5) * 2;
      prompt(stage === "up" ? "Skip the ride" : "Skip to the street", stage === "up" && "Street");
      if (t === 1) {
        if (stage === "down") {
          end();
          return false;
        }
        enter("out");
      }
    } else if (stage === "out" || stage === "in") {
      // through the doors, and back.
      const t = Math.min(1, clock / 2.2), way = stage === "out" ? smooth(clamp(t * 1.6 - 0.6, 0, 1)) : 1 - smooth(Math.min(1, t * 1.6));
      open = stage === "out" ? Math.min(1, t * 2.5) : Math.min(1, (1 - t) * 2.5);
      x = 0;
      z = 0.1 + 2.2 * way;
      prompt();
      if (t === 1) enter(stage === "out" ? "floor" : "down");
    } else if (stage === "floor") {
      stroll(dt, 1.55, 2.4);
      prompt("Stairs to the glass viewpoint", "Lift down");
    } else if (stage === "climb" || stage === "descend") {
      // two flights of stairs, in the dark.
      const t = clock / 1.8, higher = (stage === "climb") === t > 0.5;
      if (higher && Math.hypot(x, z) > 1) x = 0, z = 0.8;
      if (!higher && Math.hypot(x, z) < 1.55) x = 0, z = 2.3;
      if (higher) floor = room.high;
      dim = 1.6 - Math.abs(t - 0.5) * 3.2;
      prompt();
      if (t >= 1) enter(stage === "climb" ? "top" : "floor");
    } else {
      floor = room.high;
      stroll(dt, 0, 1);
      prompt("Stairs down");
    }
    shade.style.opacity = clamp(dim, 0, 1);
    inside.cabin.position.y = cabin;
    inside.doors(open);
    const s = Math.sin(turn), c = Math.cos(turn);
    camera.position.set(at[0] + x * c + z * s, floor + EYE, at[1] - x * s + z * c);
    camera.rotation.set(pitch, yaw + turn, 0, "YXZ");
    camera.fov = 68 + 10 * clamp(1.2 - camera.aspect, 0, 1);
    camera.updateProjectionMatrix();
    return true;
  }
  return {
    update,
    get active() {
      return Boolean(stage);
    },
    dispose() {
      dock.remove();
      shade.remove();
      css.remove();
    },
  };
}

import { createHarbour } from "./harbour.js";
import { harbourWater } from "./harbour-water.js";
import { createLanding } from "./island-landing.js";
import { createWatercraftModel } from "./watercraft-models.js";
import { createWake } from "./wake.js";
import { advance, clamp, departure, distance, floats } from "./seamanship.js";
import { helmControls } from "./watercraft-hud.js";

const lake = { level: () => -1.22, ground: () => 0 };
const damp = (a, b, rate, dt) => b + (a - b) * Math.exp(-rate * dt);

function marineCamera(camera, view, p, model, { level, ground }, contact) {
  const ferry = p.kind === "ferry";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const label = view.querySelector(".camera span");
  const river = ground !== lake.ground, size = model.scale.x;
  let mode, yaw, pitch, rear, follow, room = 99;
  function set(next) {
    mode = next;
    rear = false;
    yaw = 0;
    follow = p.heading;
    pitch = ferry ? -0.23 : -0.16;
    view.dataset.camera = next;
    label.textContent = { chase: "Chase", helm: "Helm", side: "Side", free: "Free look" }[mode];
  }
  set("chase");
  camera.near = ferry ? 0.38 : 0.12;
  camera.far = 7200;
  return {
    reset: () => set("chase"),
    cycle: () => set(({ chase: "helm", helm: "side" })[mode] || "chase"),
    rearView(held) { rear = held; },
    drag(dx, dy) {
      if (mode !== "free") set("free");
      yaw += dx * 0.006;
      pitch = clamp(pitch - dy * 0.004, -1.18, -0.04);
    },
    update(dt, rough) {
      const waterline = level(p.x, p.z);
      // a river falls, and the hills under the city tilt whatever is drawn on them. the hull lies along its water.
      let fore = 0, aside = 0;
      if (river) {
        const s = Math.sin(p.heading), c = Math.cos(p.heading), long = ferry ? 7 : 1.4, wide = ferry ? 2.4 : 0.6;
        fore = Math.atan((level(p.x + s * long, p.z - c * long) - level(p.x - s * long, p.z + c * long)) / 2 / long);
        aside = Math.atan((level(p.x + c * wide, p.z + s * wide) - level(p.x - c * wide, p.z - s * wide)) / 2 / wide);
      }
      const helm = mode === "helm" && !rear;
      const side = mode === "side" && !rear;
      const portrait = clamp((1.1 - camera.aspect) * 1.5, 0, 1);
      const chop = (rough ? 1.6 : 1) * (reduced.matches ? 0.22 : 1);
      const phase = p.time * 1.56 + p.x * 0.28 + p.z * 0.19;
      const bob = Math.sin(phase) * 0.034 + Math.sin(phase * 1.57) * 0.013;
      const roll = Math.sin(phase * 0.76) * 0.024 * chop - p.steer * p.pace * 0.35;
      const trim = (ferry ? 0 : 0.075 * p.throttle - 0.024 * p.pace) + Math.cos(phase) * 0.018 * chop;
      model.position.set(p.x, waterline + bob * chop + (ferry ? 0 : 0.08 * p.pace), p.z);
      model.rotation.set((ferry ? trim * 0.19 : trim) + fore, -p.heading, (ferry ? roll * 0.065 : roll) + aside, "YXZ");
      if (model.userData.rider) model.userData.rider.visible = !helm;
      if (helm) {
        camera.position.set(...model.userData.helm);
        model.localToWorld(camera.position);
        camera.rotation.set(-0.16 + model.rotation.x * 0.55, -p.heading, reduced.matches ? 0 : model.rotation.z * 0.31, "YXZ");
        camera.fov = 63 + portrait * 18;
      } else {
        follow = damp(follow, p.heading, ferry ? 5 : 8, dt);
        const offset = rear ? Math.PI : side ? 1.15 : yaw;
        const angle = follow + offset;
        let range = (ferry ? 61 + (side ? 21 : 2) * portrait : 6.3 + p.pace * 0.84 + portrait * 0.55) * size;
        if (river) {
          // the camera stays over the water, or it would look out of the bank.
          let free = 1;
          while (free < range && !contact(p.x - Math.sin(angle) * free, p.z + Math.cos(angle) * free, 0.5)) free += 0.5;
          room = free < room ? free : damp(room, free, 2, dt);
          range = Math.max(ferry ? 13 : 2.6, Math.min(range, room));
        }
        const tilt = side ? -0.095 : pitch;
        const height = (ferry ? 3.8 * size : 0.8) + range * Math.tan(-tilt + (side ? 0.04 : 0.098));
        const x = p.x - Math.sin(angle) * range, z = p.z + Math.cos(angle) * range;
        camera.position.set(x, waterline + height + ground(p.x, p.z) - ground(x, z), z);
        camera.rotation.set(tilt, -angle, 0, "YXZ");
        camera.fov = (ferry ? 49 : 54 + 7 * p.pace) + portrait * (side ? 36 : 21);
      }
      camera.updateProjectionMatrix();
    },
  };
}

// a single active session owns everything added to the shared city and webgl context.
export function embark(kind, controls) {
  const { world, view, scene, camera, renderer, picture, airfield, lighting, weather, conditions,
    city, held, warmup, trees, parking, sound, focus, river, start } = controls;
  // a river is drawn already, and has no landing of its own.
  const { contact, edges } = river ? river.shore(kind) : createHarbour();
  const depart = (from) => (river ? river.departure(kind, from) : departure(kind, from));
  const pose = depart(start?.at ? river?.nearest(kind, start.at) : river?.stop(kind, start?.stop));
  if (start?.at) {
    // the boat before this one was here.
    const { x, z, heading, to } = start.at, here = { ...pose, x, z, heading };
    if (floats(here, edges, contact)) Object.assign(pose, { x, z, heading });
    const aim = river?.stop(kind, to.name);
    if (aim && distance(pose, aim) > 40) pose.to = aim;
  }
  const livery = kind === "ferry" ? river?.livery : undefined;
  const model = createWatercraftModel(kind, livery);
  const water = river ? null : harbourWater(scene, renderer, city);
  const wake = createWake(kind, river?.level, livery?.size);
  const landing = river ? null : createLanding();
  const assets = [model, water, landing, wake].filter(Boolean);
  const previous = { far: camera.far, near: camera.near, fov: camera.fov };
  const rig = marineCamera(camera, view, pose, model, river ?? lake, contact);
  function cycle() {
    rig.cycle();
    focus();
  }
  function reset(from) {
    hud.clear();
    Object.assign(pose, depart(from));
    wake.userData.reset();
    rig.reset();
    focus();
  }
  const hud = helmControls(controls, pose, edges, reset, cycle);
  world.dataset.watercraft = kind;
  scene.add(...assets);
  return {
    name: river ? river.title(kind) : kind === "ski" ? "Jet ski · Toronto Harbour" : "William Inglis · Toronto Harbour",
    names: controls.names,
    pose, key: hud.key, pad: hud.pad, drag: rig.drag, rearView: rig.rearView, camera: cycle,
    draw(dt, hour, driver, broken) {
      advance(pose, hud.read(), dt, contact);
      rig.update(dt, conditions.kind !== "clear");
      const eye = { ...driver, x: pose.x, z: pose.z, y: camera.position.y, sky: conditions.kind, walking: true };
      airfield(eye, dt, hour);
      const darkness = lighting.update(eye, hour, null, broken);
      model.userData.animate?.(pose.steer, pose.pace, pose.time, darkness);
      weather.update(camera, dt, conditions.kind, null, eye, conditions.wind);
      controls.around?.(eye, dt, hour);
      city.follow({ ...eye, open: true });
      trees.follow(camera, dt, conditions);
      parking.follow(camera);
      landing?.userData.animate(pose.time, darkness);
      wake.userData.update(pose, dt, darkness);
      hud.update();
      sound.update(pose);
      if (held()) return;
      water?.userData.update(pose.time, conditions.kind, camera.position, hour);
      if (warmup.ready()) picture.draw(scene, camera);
    },
    dispose() {
      delete world.dataset.watercraft;
      delete view.dataset.camera;
      hud.dispose();
      airfield(null, 0);
      Object.assign(camera, previous);
      camera.updateProjectionMatrix();
      for (const asset of assets) {
        asset.removeFromParent();
        asset.userData.dispose();
      }
    },
  };
}

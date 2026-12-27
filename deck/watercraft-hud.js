import { icon } from "./quick-menu.js";
import { bearing, clamp, distance } from "./seamanship.js";

function label(el, text) {
  if (el.textContent !== text) el.textContent = text;
}

function chart(canvas, edges) {
  const ctx = canvas.getContext("2d");
  const x = z => (-z - 160) * 0.15;
  const y = x => (x + 548) * 0.15;
  let next = 0;
  return (p) => {
    if (p.time > 0.1 && p.time < next) return;
    next = p.time + 0.1;
    ctx.fillStyle = "#263d4c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    for (const [u, v] of edges) ctx.lineTo(x(v), y(u));
    ctx.closePath();
    ctx.fillStyle = "#0a283b";
    ctx.strokeStyle = "#749e97";
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x(p.from.z), y(p.from.x));
    ctx.lineTo(x(p.to.z), y(p.to.x));
    ctx.setLineDash([9, 9]);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#b3d7e7";
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = "600 34px system-ui";
    ctx.fillStyle = "#d1e3ec";
    ctx.fillText("Toronto", 116, 42);
    ctx.fillText("Centre Island", 55, 415);
    ctx.fillText("N", 406, 37);
    ctx.beginPath();
    ctx.arc(x(p.to.z), y(p.to.x), 10, 0, Math.PI * 2);
    ctx.fillStyle = "#ffbd65";
    ctx.fill();
    ctx.save();
    ctx.translate(x(p.z), y(p.x));
    ctx.rotate(p.heading);
    ctx.beginPath();
    ctx.moveTo(24, 0);
    ctx.lineTo(-14, -14);
    ctx.lineTo(-7, 0);
    ctx.lineTo(-14, 14);
    ctx.closePath();
    ctx.fillStyle = "#83ffdd";
    ctx.strokeStyle = "#041321";
    ctx.stroke();
    ctx.fill();
    ctx.restore();
  };
}

const movement = new Set(["KeyW", "KeyS", "KeyA", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"]);

export function helmControls({ view, world, focus, clock, sound, pause, leave, canLand, river, names, change }, p, edges, reset, camera) {
  const events = new AbortController();
  const { signal } = events;
  const root = document.createElement("section");
  root.className = "helm";
  root.setAttribute("aria-label", "Harbour controls");
  root.innerHTML = `
    <div class="helm-actions">
      <button class="ashore" title="Return to street (U)"><svg viewBox="0 0 24 24"><path d="M21 12H3m8-8-8 8 8 8"/></svg>Street</button>
      <button class="relaunch-boat" aria-label="Reset at dock" title="Reset at dock (X)"><svg viewBox="0 0 24 24"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg></button>
      <div class="boat-choice" role="group" aria-label="Choose a boat"></div>
    </div>
    <div class="pilotage">
      <svg viewBox="0 0 32 32"><path d="M16 3 27 27 16 22 5 27Z"/></svg>
      <div><strong></strong><small></small></div>
    </div>
    <div class="harbour-chart"><canvas width="458" height="430" aria-label="Inner Harbour chart"></canvas></div>
    <div class="boat-pace"><div><b></b> km/h</div>
      <button class="cruise" title="Hold forward power (R)" aria-pressed="false">Cruise</button>
    </div>
    <div class="helm-guide"><b data-keys="W S">W S</b> Power <b data-keys="A D">A D</b> Steer <b data-keys="Space">Space</b> Stop <b data-keys="C">C</b> Camera</div>
    <div class="berth" hidden>
      <strong role="status"></strong>
      <div><button class="disembark"></button><button class="roundtrip">Sail back</button></div>
    </div>
    <button class="boat-stop">Stop</button>
    <button aria-label="Throttle and steer" class="boat-stick"><span>Steer</span></button>`;
  view.append(root);
  const find = selector => root.querySelector(selector);
  const stick = find(".boat-stick"), knob = stick.firstElementChild, stop = find(".boat-stop");
  const back = find(".ashore"), cruise = find(".cruise"), pace = find(".boat-pace b");
  const arrow = find(".pilotage svg"), target = find(".pilotage strong"), note = find(".pilotage small");
  const berth = find(".berth"), walk = find(".disembark");
  // both boats stay in sight, like the two aircraft of a flight.
  for (const [kind, code] of [["ski", "Y"], ["ferry", "P"]]) {
    const button = document.createElement("button");
    button.dataset.boat = kind;
    button.title = names[kind] + " (" + code + ")";
    button.ariaPressed = String(kind === p.kind);
    button.innerHTML = icon(kind) + "<span></span>";
    button.lastChild.textContent = names[kind];
    button.onclick = () => change(kind);
    find(".boat-choice").append(button);
  }
  const plot = (river?.chart ?? chart)(find("canvas"), edges);
  if (river) {
    find(".roundtrip").textContent = "Sail on";
    find("canvas").setAttribute("aria-label", "Chart of the river");
    // a click on the place ahead chooses the next one.
    const ahead = find(".pilotage");
    ahead.title = "Choose another place";
    ahead.style.cssText = "pointer-events: auto; cursor: pointer";
    ahead.onclick = () => {
      river.choose(p);
      focus();
    };
  }
  const pressed = new Set();
  let id, stopId, tx = 0, ty = 0, px = 0, py = 0, brake = false;
  const onIsland = () => p.to.island && canLand;
  const analog = (v) => Math.sign(v) * clamp((Math.abs(v) - 0.12) / 0.81, 0, 1);
  function release() {
    id = undefined;
    tx = ty = 0;
    knob.style.transform = "";
  }
  function clear() {
    release();
    stopId = undefined;
    px = py = 0;
    brake = false;
    pressed.clear();
    p.cruise = false;
  }
  function move(e) {
    if (e.pointerId !== id) return;
    const rect = stick.getBoundingClientRect();
    const x = (e.clientX - rect.x) / rect.width * 2 - 1;
    const y = (e.clientY - rect.y) / rect.height * 2 - 1;
    tx = analog(x);
    ty = -analog(y);
    const r = rect.width * 0.29 / Math.max(1, Math.hypot(x, y));
    knob.style.transform = `translate(${x*r}px,${y*r}px)`;
  }
  stick.onpointerdown = e => {
    if (id != null) return;
    id = e.pointerId;
    stick.setPointerCapture(id);
    move(e);
  };
  stick.onpointermove = move;
  stick.onlostpointercapture = e => { if (e.pointerId === id) release(); };
  stop.onpointerdown = e => {
    stopId = e.pointerId;
    stop.setPointerCapture(stopId);
  };
  stop.onlostpointercapture = e => { if (e.pointerId === stopId) stopId = undefined; };
  back.onclick = () => leave(false);
  walk.onclick = () => leave(onIsland());
  find(".roundtrip").onclick = () => reset(p.to);
  find(".relaunch-boat").onclick = () => reset(p.from);
  cruise.onclick = () => {
    p.cruise = !p.cruise;
    focus();
  };
  cruise.onpointerdown = e => {
    if (e.pointerType === "touch" && !e.isPrimary) {
      e.preventDefault();
      cruise.click();
    }
  };
  window.addEventListener("blur", clear, { signal });
  document.addEventListener("visibilitychange", clear, { signal });
  window.addEventListener("keyup", e => pressed.delete(e.code), { signal });
  function key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (e.code !== "Escape" && e.target.matches("input, select")) return;
    if (e.code === "Space" && e.target.closest("button")) return;
    if (movement.has(e.code)) {
      e.preventDefault();
      if (!e.repeat) {
        clock.close();
        sound.activate(p);
        pressed.add(e.code);
      }
      return;
    }
    if (e.repeat) return;
    if (e.code === "KeyU") back.click();
    if (e.code === "KeyX") reset(p.from);
    if (e.code === "KeyY" || e.code === "KeyP") return change(e.code === "KeyY" ? "ski" : "ferry");
    if (e.code === "KeyN") clock.next();
    if (e.code === "KeyC") camera();
    if (e.code === "KeyR" && !p.docked) cruise.click();
    if (e.code === "KeyE" && p.docked) {
      e.preventDefault();
      e.stopPropagation();
      walk.click();
    }
    if (e.code === "Escape") {
      e.preventDefault();
      if (!view.querySelector(".time-panel").hidden) clock.close();
      else if (world.hasAttribute("data-clean")) world.removeAttribute("data-clean");
      else pause();
    }
  }
  const held = (a, b) => +(pressed.has(a) || pressed.has(b));
  return {
    key, clear,
    pad(x, y, stop) { px = x; py = y; brake = stop; },
    read() {
      return {
        x: tx || px || held("KeyD", "ArrowRight") - held("KeyA", "ArrowLeft"),
        y: ty || py || held("KeyW", "ArrowUp") - held("KeyS", "ArrowDown"),
        brake: brake || stopId != null || pressed.has("Space"),
      };
    },
    update() {
      const range = distance(p, p.to);
      const remaining = range < 1000 ? Math.round(range) + " m" : (range / 1000).toFixed(2) + " km";
      const name = names[p.kind];
      label(pace, (p.speed < -0.14 ? "R " : "") + Math.round(Math.abs(p.speed) * 3.6));
      if (cruise.ariaPressed !== String(p.cruise)) cruise.ariaPressed = String(p.cruise);
      label(target, p.to.name);
      label(note, p.contact > 0 ? river ? "Aground · Reverse out" : "Shallows · Reverse out" : p.docked ? "Docked" :
        (range < 100 ? "Approach" : name) + " · " + remaining);
      arrow.style.transform = "rotate(" + (bearing(p, p.to) - p.heading) + "rad)";
      if (berth.hidden === p.docked) {
        berth.hidden = !p.docked;
        root.toggleAttribute("data-docked", p.docked);
        if (p.docked) {
          label(find(".berth strong"), "Arrived at " + p.to.name);
          label(walk, onIsland() ? "Step ashore" : "Return to street");
          sound.beep(true);
        }
      }
      plot(p);
    },
    dispose() {
      events.abort();
      root.remove();
    },
  };
}

// the player chooses the keys. everything else in the game keeps reading the codes it was written for:
// a chosen key is turned into the code of its action at the window, before anybody else hears it.
// the choices swap two keys, so no action is ever left without one.
import { place } from "./location.js";

const storage = place.key + ":keys:1" + (place.keySet ?? ""), usual = place.keys ?? {};
const modifiers = /^(Control|Alt|Meta|OS|AltGraph)/;
// what a keyboard sends for a key that only counts as a letter when it is tapped comes and goes at once.
const TAP = 28;

const names = {
  Space: "Space", ShiftLeft: "Shift", ShiftRight: "Shift", Comma: ",", Period: ".", Slash: "/", Equal: "=", Minus: "-",
  BracketLeft: "[", BracketRight: "]", Semicolon: ";", Quote: "'", Backquote: "`", Backslash: "\\", IntlBackslash: "\\",
  ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→", Enter: "Enter", Backspace: "Backspace", Tab: "Tab",
};
const tokens = Object.fromEntries(Object.entries(names).filter(([code]) => code !== "ShiftRight" && code !== "IntlBackslash").map(([code, name]) => [name, code]));

/** the code that a hint such as "W", "Shift" or "[" stands for, or nothing for Esc and Drag. */
export const codeOf = (token) => (/^[A-Z]$/.test(token) ? "Key" + token : /^\d$/.test(token) ? "Digit" + token : tokens[token]);
const nameOf = (code) => names[code] ?? code.replace(/^(Key|Digit)/, "").replace(/^Numpad/, "Num ");

// from the code of the action to the key that does it, and back.
let chosen = new Map(), actions = new Map(), labels = {};

// keys that the game got after a player saved a choice join it, where they do not touch it.
function later({ keys, known = [] }) {
  const more = {};
  for (const first of Object.keys(usual)) {
    const ring = [first];
    while (usual[ring.at(-1)] !== first && ring.length < 99) ring.push(usual[ring.at(-1)]);
    if (ring.every((code) => !(code in keys) && !known.includes(code))) more[first] = usual[first];
  }
  return more;
}
function restore(saved) {
  chosen = new Map(Object.entries(saved?.keys ? { ...later(saved), ...saved.keys } : usual).filter((pair) => pair.every((code) => typeof code === "string")));
  labels = { ...saved?.labels };
  // a damaged list would leave an action without a key.
  if (new Set(chosen.values()).size !== chosen.size || [...chosen.values()].some((code) => !chosen.has(code))) chosen = new Map(Object.entries(usual));
  actions = new Map([...chosen].map(([action, key]) => [key, action]));
}
try {
  restore(JSON.parse(localStorage.getItem(storage)));
} catch {
  restore();
}
function keep() {
  try {
    if (changed()) localStorage.setItem(storage, JSON.stringify({ keys: Object.fromEntries(chosen), labels, known: Object.keys(usual) }));
    else localStorage.removeItem(storage);
  } catch {}
}

/** whether the player chose other keys than the city begins with. */
export const changed = () => chosen.size !== Object.keys(usual).length || [...chosen].some(([action, key]) => usual[action] !== key);
export const label = (token) => {
  const code = codeOf(token), key = code && chosen.get(code);
  return key ? labels[key] ?? nameOf(key) : token;
};

export function reset() {
  restore();
  keep();
  relabel();
}

function bind(action, key, name) {
  const before = chosen.get(action) ?? action, other = actions.get(key) ?? key;
  if (before === key) return;
  for (const [a, k] of [[action, key], [other, before]]) {
    chosen.set(a, k);
    actions.set(k, a);
  }
  for (const [a, k] of [...chosen]) if (a === k) {
    chosen.delete(a);
    actions.delete(k);
  }
  if (name) labels[key] = name;
  keep();
  relabel();
}

// the hints all over the game show the chosen keys.
function relabel(root = document) {
  for (const hint of root.querySelectorAll("kbd")) {
    const token = (hint.dataset.key ??= hint.textContent.trim()), name = label(token);
    if (hint.textContent !== name) hint.textContent = name;
  }
  // a help bar names several keys at once, such as "W S".
  for (const hint of root.querySelectorAll("[data-keys]")) {
    const names = hint.dataset.keys.split(" ").map(label).join(" ");
    if (hint.textContent !== names) hint.textContent = names;
  }
}
new MutationObserver((changes) => {
  if (!chosen.size) return;
  for (const { addedNodes } of changes) for (const node of addedNodes) if (node.nodeType === 1) relabel(node);
}).observe(document.documentElement, { childList: true, subtree: true });

// the letter that the game would have got with the key it was written for.
const written = (code, shift) => {
  const name = { Space: " ", ShiftLeft: "Shift", ShiftRight: "Shift" }[code] ?? (code.startsWith("Arrow") ? code : nameOf(code));
  return name.length === 1 && !shift ? name.toLowerCase() : name;
};
const typing = (target) => target?.closest?.("dialog, input, textarea, select, [contenteditable]");
const down = new Map();
let asking = null, pressed = null, modified = -Infinity;

function hear(event) {
  // the game taps keys by itself too, and it means the codes it was written for.
  if (!event.isTrusted) return;
  if (event.type === "keydown" && (event.ctrlKey || event.metaKey)) modified = performance.now();
  if (asking) return ask(event);
  let action = down.get(event.code);
  if (event.type === "keyup") down.delete(event.code);
  else if (!action && !event.ctrlKey && !event.metaKey && !event.altKey && !typing(event.target)) {
    action = actions.get(event.code);
    if (action) down.set(event.code, action);
  }
  if (!action) return;
  event.stopImmediatePropagation();
  const { ctrlKey, altKey, metaKey, repeat, shiftKey } = event;
  const shift = event.code.startsWith("Shift") ? action.startsWith("Shift") && event.type === "keydown" : shiftKey;
  const stopped = !(event.target ?? document.body).dispatchEvent(new KeyboardEvent(event.type, {
    code: action, key: written(action, shift), shiftKey: shift, ctrlKey, altKey, metaKey, repeat, bubbles: true, cancelable: true, composed: true,
  }));
  if (stopped || !ctrlKey) event.preventDefault();
}
for (const type of ["keydown", "keyup"]) window.addEventListener(type, hear, true);
window.addEventListener("blur", () => down.clear());

// a keyboard that sends ctrl while a letter is held turns steering and gas together into "close the tab".
// a window opened with --app lets the page keep these. a tab at least asks before it goes.
window.addEventListener("keydown", (event) => {
  if (event.isTrusted && event.ctrlKey && !event.altKey && /^Key[WNT]$/.test(event.code) && !typing(event.target)) event.preventDefault();
}, true);
window.addEventListener("beforeunload", (event) => {
  if (performance.now() - modified < 1500) event.preventDefault();
});

function ask(event) {
  event.preventDefault();
  event.stopImmediatePropagation();
  const { hold, done, say, action } = asking;
  if (event.type === "keydown") {
    if (event.repeat) return;
    if (event.code === "Escape") return finish();
    if (modifiers.test(event.code) || modifiers.test(event.key)) {
      pressed = null;
      const sent = event.key === "Meta" || event.key === "OS" ? "Super" : event.key === "Control" ? "Ctrl" : "Alt";
      return say(`Held down, that key sends ${sent}, which the browser and the desktop use for shortcuts. Try another one.`);
    }
    pressed = { code: event.code, at: event.timeStamp, name: event.key.length === 1 && event.key !== " " ? event.key.toUpperCase() : "" };
    return;
  }
  if (event.code !== pressed?.code) return;
  const { code, at, name } = pressed;
  pressed = null;
  if (hold && event.timeStamp - at < TAP) return say("Your keyboard only sends that key as a short tap, so it can't be held. Try another one, or hold it to see what it sends.");
  bind(action, code, name);
  finish();
  function finish() {
    asking = pressed = null;
    done();
  }
}

/** wait for a key for this action. hold: the action needs a key that stays down. */
export function choose(action, { hold, done, say }) {
  asking?.done();
  pressed = null;
  asking = { action, hold, done, say };
}
export function cancelChoice() {
  const open = asking;
  asking = pressed = null;
  open?.done();
}
export const choosing = () => !!asking;

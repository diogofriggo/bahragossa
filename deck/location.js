import * as courses from "./courses.js";
import { lift } from "./decks.js";
import { outerShops, underShop } from "./mercadona.js";
import { citySigns } from "./signs.js";

// the game on the computer of its maker. everybody else gets it from a site, with the usual w, a, s and d and without spotify.
const mine = ["127.0.0.1", "localhost"].includes(globalThis.location?.hostname);
// ?keys=local gives any other address the keys of home, with choices of their own in the browser. spotify stays away.
const home = mine || new URLSearchParams(globalThis.location?.search ?? "").get("keys") === "local";

export const place = {
  ...courses,
  // the big shops outside the detailed city.
  highways: outerShops,
  customBuilding: underShop,
  // the cafés of campus.py (CAFES): x, z, the way out, width, height. no balcony of the house sticks through them.
  fronts: [
    [1064.3, -136.5, -0.5063, -0.8624, 7, 4.4], [353.11, 964.2, -0.7373, 0.6756, 6.1, 4.4], [523.44, 457.68, -0.9155, -0.4023, 5, 4.4],
    [-742.77, 26.22, -0.9715, -0.2369, 7, 4.4], [272.19, 104.38, 0.9124, 0.4093, 6.5, 4.4], [-409.84, 397.59, 0.8448, 0.535, 5, 4.4],
    // two of the carrefour express, see carrefour.py.
    [-882.5, -645, -0.874, 0.486, 10.2, 4.2], [-2576.2, 26.5, 0.385, -0.923, 9.4, 4.2],
  ],
  title: "Bahragossa",
  city: "Zaragoza",
  plate: "E",
  prefixes: ["BBC", "FGH", "HJK", "JLM", "KPR", "LST", "MVW", "NXZ"],
  slogan: "ESPAÑA",
  district: "Zaragoza",
  key: "zaragoza-drive",
  // the keys to begin with, from the code of an action to the key that does it. it must swap keys around, never drop one.
  // at home: h gas, l reverse, w left, g right. the actions of h, l and g moved to a, s and d.
  keys: { ...(home && { KeyW: "KeyH", KeyS: "KeyL", KeyA: "KeyW", KeyD: "KeyG", KeyH: "KeyA", KeyL: "KeyS", KeyG: "KeyD" }),
    // b and j are the turn signals. what they did before is on 8 and 9.
    Digit8: "KeyB", Digit9: "KeyJ", KeyB: "Digit8", KeyJ: "Digit9" },
  keySet: home && !mine ? ":local" : "",
  // the little server that reaches the spotify of this computer, see tools/music.mjs.
  music: mine ? "http://127.0.0.1:8826" : "",
  // the plates with the names of the streets are dark blue.
  signColor: 0x1b3a6b,
  latitude: 41.6525,
  longitude: -0.8765,
  timeZone: "Europe/Madrid",
  utcOffset: 1,
  startHour: 11,
  haze: .5e-4,
  mist: 2e-4,
  clouds: .35,
  cloudHigh: 1800,
  cloudStart: [6300, 900],
  routeLabel: courses.destinationName,
  intro: [0.1, 0.05],
  tower: [-516, 147, 90],
  towerName: "Basílica del Pilar",
  // the tower of the pilar that visitors go up (pilar.py): its middle, the way out to the river, the door they enter by (the puerta
  // alta) and the board beside it. in reality the lift stops at 62 m and the glazed room is at 80 m: here it stops at the open arches.
  lookout: {
    at: [-530.58, 206.06], out: [-0.8663, -0.4996], door: [-530.2, 193.6], board: [-527.17, 188.74],
    lift: { high: 50.1, seconds: 20 }, arches: { from: 50.9, to: 60 }, room: { high: 73.1 },
    lines: ["TORRE MIRADOR", "DEL PILAR", "Ascensor · 62 m en 20 s", "Mirador · 80 m", "L–J 10:30–14:00 · 15:00–19:30", "V–D 10:00–19:30", "General 6 €"],
  },
  taxis: false,
  flight: true,
  regional: true,
  // dry steppe, pale gypsum hills, and green fields along the ebro. most roofs are tiles or gravel.
  land: {
    earth: ["straw", "grass", "stones"],
    roofs: [[172, 104, 76], [156, 92, 66], [186, 126, 96], [178, 170, 158], [150, 146, 138]],
    grass: 1.2,
    dry: 0.75,
    stony: 0.3,
    pale: [0.55, 0.5, 0.42],
    water: { chop: 0.3, surf: 0, mirror: true },
  },
  rail: false,
  // the boats on the ebro and the huerva, see deck/ebro.js and boats.py.
  river: () => import("./ebro.js").then(({ openRiver }) => openRiver()),
  // line 1 every five minutes, see tram.py.
  tram: true,
  ghosts: false,
  citySigns,
  lift,
  // its streets lie on hills, see relief.py and deck/relief.js.
  relief: true,
};

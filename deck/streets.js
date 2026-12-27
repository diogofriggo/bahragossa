// the pictures of the streets of streets.py: openings (PANES there, 8 in a row of 256 x 512) and the shop fronts, painted one by one after their
// name, their trade and the colours of their board. shops with a photo are in streets.webp, from real/streetphotos.py.
import { canvasMap } from "./surfaces.js";
import { noise, box, dot, pane, slats, arch, words, lit, shine, frame, doll, shelf, door, poster, table, shutterDown } from "./paseo.js";
import { SHOPS } from "./shoplist.js";

const glass = (c, x, y, w, h, k = 0) => { pane(c, x, y, w, h, ["#8fa3ad", "#7d929d", "#9fb0b6"][k % 3], ["#20282d", "#2b3338", "#1a2024"][k % 3]); };
// two leaves of joinery with bars, and a fanlight.
const leaves = (c, ink, y = 0, light = 90, bars = 1) => {
  box(c, ink, 0, y, 256, 512 - y); if (light) { glass(c, 18, y + 16, 104, light); glass(c, 134, y + 16, 104, light, 1); }
  const top = y + (light ? light + 30 : 16), h = (512 - top - 16) / (bars + 1);
  for (let k = 0; k <= bars; k++) for (const x of [18, 134]) glass(c, x, top + k * h, 104, h - 10, k + (x > 99 ? 1 : 0));
};
const louvres = (c, ink, line, x, w, y = 0) => { box(c, ink, x, y, w, 512 - y); for (let k = y + 14; k < 498; k += 11) box(c, line, x + 8, k, w - 16, 4); };
const curtainIn = (c, x, y, w, h) => { c.fillStyle = "#e9e4d855"; c.fillRect(x, y, w * 0.32, h); c.fillRect(x + w * 0.68, y, w * 0.32, h); };
const DRAW = {
  brown: (c) => { leaves(c, "#4a3021"); curtainIn(c, 18, 120, 104, 376); },
  white: (c) => { leaves(c, "#e6e3da"); curtainIn(c, 134, 120, 104, 376); },
  green: (c) => { box(c, "#d9d4c6", 0, 0, 256, 512); glass(c, 18, 300, 104, 196); glass(c, 134, 300, 104, 196, 1); slats(c, "#4d6e58", "#36523f", 10, 6, 236, 300, 10); },
  shutters: (c) => { leaves(c, "#cfc8b8"); louvres(c, "#5b3a28", "#40281b", 0, 66); louvres(c, "#5b3a28", "#40281b", 190, 66); },
  archbrown: (c) => arch(c, 0, 0, 256, 512, 16, "#dcd3bd", () => { leaves(c, "#4a3021", 0, 110); }),
  archwhite: (c) => arch(c, 0, 0, 256, 512, 16, "#e9e6dd", () => { leaves(c, "#dedbd2", 0, 110); }),
  archgreen: (c) => arch(c, 0, 0, 256, 512, 16, "#dcd3bd", () => { leaves(c, "#29473a", 0, 110); }),
  shopbay: (c) => { box(c, "#26282b", 0, 0, 256, 512); lit(c, 14, 60, 228, 380, "#e9dfca", "#75654d"); box(c, "#26282b", 124, 60, 8, 380); box(c, "#3b3e42", 14, 12, 228, 40); box(c, "#8d8576", 0, 450, 256, 62); for (let k = 0; k < 5; k++) box(c, ["#6b5a4a", "#9a4b3c", "#4f6672", "#c9b58b"][k % 4], 30 + k * 42, 330 + noise(k) * 40, 26, 100); },
  miradorwhite: (c) => bay(c, "#eceae2", "#d2cfc4"), miradorbrown: (c) => bay(c, "#54382a", "#3f2a1f"), miradorgrey: (c) => bay(c, "#5d6a72", "#47535a"), miradorgreen: (c) => bay(c, "#2f4a3d", "#22382e"),
  half: (c) => { leaves(c, "#dcd8cc", 0, 0, 0); slats(c, "#c9c2b0", "#a9a18d", 14, 10, 228, 220, 11); },
  closed: (c) => { box(c, "#d6d1c3", 0, 0, 256, 512); slats(c, "#bfb7a4", "#9e9683", 12, 10, 232, 492, 11); },
  sash: (c) => { leaves(c, "#f0eee7", 0, 0, 2); },
  alu: (c) => { box(c, "#b9bdbf", 0, 0, 256, 512); glass(c, 10, 14, 114, 484); glass(c, 132, 14, 114, 484, 1); slats(c, "#dcd9d0", "#bdb9ae", 10, 10, 236, 120, 12); },
  aludark: (c) => { box(c, "#2c3033", 0, 0, 256, 512); glass(c, 10, 14, 114, 484, 2); glass(c, 132, 14, 114, 484); slats(c, "#75797b", "#5c6062", 10, 10, 236, 70, 12); },
  strip: (c) => { box(c, "#33383b", 0, 0, 256, 512); for (let k = 0; k < 3; k++) glass(c, 4 + k * 84, 14, 80, 484, k); },
  small: (c) => { box(c, "#5a4436", 0, 0, 256, 512); glass(c, 20, 24, 100, 464); glass(c, 136, 24, 100, 464, 1); },
  loggia: (c) => arch(c, 0, 0, 256, 512, 26, "#c9a883", () => { box(c, "#241d18", 0, 0, 256, 512); glass(c, 40, 150, 80, 340, 2); glass(c, 136, 150, 80, 340); box(c, "#8a6a4e", 0, 420, 256, 92); for (let k = 0; k < 9; k++) box(c, "#5e4736", 8 + k * 28, 428, 14, 78); }),
  gallery: (c) => { box(c, "#6a4b36", 0, 0, 256, 512); for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) glass(c, 12 + k * 80, 14 + r * 164, 72, 152, r + k); },
  roller: (c) => { slats(c, "#8f9294", "#73767a", 0, 0, 256, 512, 16); box(c, "#5f6265", 0, 0, 256, 34); },
  portal: (c) => { arch(c, 0, 0, 256, 512, 14, "#bfb196", () => { box(c, "#3b271b", 0, 0, 256, 512); glass(c, 24, 20, 208, 100); for (let k = 0; k < 7; k++) box(c, "#1b1512", 30 + k * 32, 20, 4, 100); for (const x of [22, 134]) { frame(c, "#5a3d2b", x, 136, 100, 170, 8); glass(c, x + 14, 150, 72, 142); for (let k = 0; k < 4; k++) box(c, "#1b1512", x + 20 + k * 18, 150, 4, 142); frame(c, "#5a3d2b", x, 324, 100, 170, 8); } dot(c, "#c9a24c", 122, 320, 6); }); },
  gate: (c) => { box(c, "#7c7466", 0, 0, 256, 512); box(c, "#2b2e31", 14, 14, 228, 498); glass(c, 26, 26, 204, 70); for (const x of [26, 132]) glass(c, x, 108, 98, 392, 1); box(c, "#c5c8ca", 118, 250, 6, 90); for (let k = 0; k < 10; k++) box(c, "#d5c39a", 236, 180 + k * 9, 10, 5); },
  garage: (c) => { box(c, "#5a5d60", 0, 0, 256, 512); for (let k = 0; k < 12; k++) box(c, "#6f7376", 6, 8 + k * 42, 244, 34); dot(c, "#c8202c", 128, 170, 40); box(c, "#1f3f94", 96, 142, 0, 0); dot(c, "#2447a5", 128, 170, 32); words(c, "VADO", 128, 240, 34, "#fff"); },
  curtain: (c) => { for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { pane(c, k * 86, r * 128, 84, 125, noise(r * 5 + k) > 0.5 ? "#a3b6bf" : "#8299a5", "#566d79"); } },
  louvre: (c) => { box(c, "#6e6a62", 0, 0, 256, 512); slats(c, "#7e7a71", "#5b574f", 14, 14, 228, 484, 18); },
  terrace: (c) => { box(c, "#2a2826", 0, 0, 256, 512); glass(c, 30, 60, 90, 440, 1); glass(c, 130, 60, 90, 440); box(c, "#00000055", 0, 0, 256, 120); },
  oldwood: (c) => { box(c, "#5c3d29", 0, 0, 256, 512); for (const x of [12, 134]) for (let k = 0; k < 3; k++) { frame(c, "#422a1c", x, 14 + k * 166, 110, 152, 7); } },
  mezz: (c) => { box(c, "#33291f", 0, 0, 256, 512); glass(c, 12, 14, 110, 484); glass(c, 134, 14, 110, 484, 1); box(c, "#1d1a17", 0, 380, 256, 6); for (let k = 0; k < 13; k++) box(c, "#1d1a17", 6 + k * 20, 380, 5, 132); },
  archmezz: (c) => arch(c, 0, 0, 256, 512, 20, "#d8cdb4", () => { box(c, "#33291f", 0, 0, 256, 512); glass(c, 20, 20, 102, 480); glass(c, 134, 20, 102, 480, 1); box(c, "#33291f", 20, 150, 216, 12); for (let k = 0; k < 12; k++) box(c, "#17181a", 22 + k * 19, 330, 5, 182); box(c, "#17181a", 14, 326, 228, 8); }),
  brickhole: (c) => { box(c, "#8f5a43", 0, 0, 256, 512); for (let r = 0; r < 12; r++) for (let k = 0; k < 6; k++) box(c, "#3a241b", 8 + k * 42 + (r % 2) * 14, 10 + r * 42, 18, 26); },
};
function bay(c, ink, dark) { box(c, ink, 0, 0, 256, 512); for (let k = 0; k < 3; k++) { glass(c, 10 + k * 82, 12, 72, 92, k); glass(c, 10 + k * 82, 116, 72, 250, k + 1); frame(c, dark, 10 + k * 82, 384, 72, 112, 7); } }
const NAMES = "brown white green shutters archbrown archwhite archgreen shopbay miradorwhite miradorbrown miradorgrey miradorgreen half closed sash alu aludark strip small loggia gallery roller portal gate garage curtain louvre terrace oldwood mezz archmezz brickhole".split(" ");
const panes = () => canvasMap(2048, 2048, (c) => { c.clearRect(0, 0, 2048, 2048); NAMES.forEach((name, k) => { c.save(); c.translate(k % 8 * 256, Math.floor(k / 8) * 512); c.beginPath(); c.rect(0, 0, 256, 512); c.clip(); DRAW[name](c); c.restore(); }); });

// ---- shops, on 120 x 74 units
const sans = "'Helvetica Neue', Arial, sans-serif", serif = "Georgia, 'Times New Roman', serif", script = "'Brush Script MT', 'Segoe Script', 'Comic Sans MS', cursive", slab = "Rockwell, 'Courier New', serif", tight = "'Arial Narrow', 'Liberation Sans Narrow', sans-serif";
// the boards that everybody knows: ground, letters, face, weight, second colour
const BRANDS = {
  "Druni": ["#111214", "#fff", sans, "300"], "Misako": ["#1b1b1d", "#fff", sans, "600"], "Skechers": ["#0b3a82", "#fff", sans, "800"], "Miniso": ["#e60012", "#fff", sans, "800"], "Rosa Clará": ["#efe9df", "#6b5a48", serif, "400"],
  "Alain Afflelou": ["#d71920", "#fff", sans, "700"], "Bijou Brigitte": ["#7a1f35", "#f8ead0", serif, "500"], "Popeyes": ["#f26522", "#fff", slab, "800"], "Punt Roma": ["#1a1a1a", "#fff", serif, "400"], "Kukuxumusu": ["#ffd400", "#111", script, "800"], "smöoy": ["#f28dbb", "#fff", sans, "800"],
  "Laboral kutxa": ["#fff", "#00806e", sans, "700"], "La Tagliatella": ["#4e1d18", "#f3dba0", serif, "600"], "Pronovias": ["#f4f1ea", "#222", serif, "400"], "Emporio Armani": ["#0c0c0d", "#fff", sans, "500"], "Pampling": ["#fff", "#e4002b", sans, "800"], "ONCE": ["#00963f", "#fff", sans, "800"],
  "Banco de España": ["#b7ab93", "#4c4334", serif, "600"], "Movistar": ["#019df4", "#fff", sans, "700"], "McDonald's": ["#27482f", "#ffc72c", sans, "800"], "Carl's Jr.": ["#d5202a", "#ffd200", sans, "800"], "Panishop": ["#3b2a20", "#f2dcb0", sans, "600"], "Bankinter": ["#ff6b00", "#fff", sans, "700"],
  "Banco Sabadell": ["#006dff", "#fff", sans, "700"], "Federópticos": ["#0a4b8f", "#fff", sans, "700"], "Asisa": ["#fff", "#0069b4", sans, "800"], "B the travel brand": ["#1a1a1a", "#fff", sans, "300"], "Taste of America": ["#1b2f6b", "#fff", slab, "800"], "Ocaso": ["#fff", "#c8102e", sans, "800"], "ING": ["#ff6200", "#fff", sans, "800"],
  "Abanca": ["#5b8fd0", "#fff", sans, "700"], "Banco de Valencia": ["#fff", "#b0162b", serif, "600"], "Juguettos": ["#e4002b", "#ffe100", script, "800"], "Caixabank": ["#0a0a0a", "#fff", sans, "500"], "Cajamar": ["#fff", "#00a4a6", sans, "700"], "Visionlab": ["#e2001a", "#fff", sans, "800"], "Multiópticas Cadarso": ["#f7f7f4", "#e3000f", sans, "700"],
  "Vitaldent": ["#0095d6", "#fff", sans, "700"], "Ibercaja": ["#0b6fb8", "#fff", sans, "700"], "Nautalia": ["#00a0df", "#fff", sans, "700"], "Re-Read": ["#ffdf00", "#111", sans, "800"], "Eroski City": ["#e30613", "#fff", sans, "800"], "Eroski": ["#e30613", "#fff", sans, "800"], "Ibis Styles Zaragoza Centro": ["#fff", "#6fb43f", sans, "700"], "Mapfre": ["#d81e05", "#fff", sans, "800"],
  "VivaGym": ["#e2007a", "#fff", sans, "800"], "Mercadona": ["#fff", "#00874b", sans, "700"], "Verdecora": ["#5f8f2d", "#fff", sans, "600"], "Carglass": ["#e30613", "#ffe600", sans, "800"], "Cepsa": ["#d5202a", "#fff", sans, "800"], "Moeve": ["#002e5d", "#7ee0c3", sans, "700"], "Simply Market": ["#e2001a", "#fff", sans, "800"], "BBVA": ["#0a2d5c", "#fff", sans, "700"],
  "Primaprix": ["#ffe500", "#e2001a", sans, "800"], "Granier": ["#2a1d17", "#e9c98f", serif, "600"], "Levaduramadre": ["#efe6d6", "#3d2b1f", sans, "500"], "Le Petit Croissant": ["#22342f", "#f0dcb0", script, "600"], "Occident": ["#fff", "#e5005b", sans, "700"], "Unicaja Banco": ["#00573f", "#fff", sans, "700"], "Vorwerk": ["#fff", "#009a44", sans, "700"], "Liu Jo": ["#fff", "#111", sans, "400"],
  "Superdry": ["#1c1c1c", "#ff6a13", sans, "800"], "Banco Santander": ["#ec0000", "#fff", sans, "700"], "La Mafia se sienta a la mesa": ["#1a1a1a", "#d8b36a", serif, "600"], "Casa del Libro": ["#00754a", "#fff", serif, "600"], "Opticalia": ["#e6007e", "#fff", sans, "800"], "Goiko": ["#141414", "#fff", slab, "800"], "Ribs": ["#8c1d18", "#fff", slab, "800"], "Sqrups": ["#ffd500", "#d5202a", sans, "800"],
  "Retabet": ["#0c7a3d", "#fff", sans, "800"], "Carrefour Viajes": ["#fff", "#1e5bc6", sans, "700"], "Papa John's Pizza": ["#006341", "#fff", slab, "800"], "Clínica Baviera": ["#fff", "#e4002b", sans, "600"], "Martín Martín": ["#d9a441", "#4d1f14", serif, "700"], "El Rincón": ["#7b1e22", "#f6e3b4", serif, "700"], "Fantoba": ["#e9dfc8", "#7a4b22", serif, "700"], "Gran Café Zaragoza": ["#2f231b", "#d2a94e", serif, "700"],
  "Desigual": ["#fff", "#111", sans, "800"], "Clínicas DH": ["#fff", "#4b9cd3", sans, "700"], "Pastelería Tolosana": ["#5b1f28", "#f2dcb0", serif, "600"], "Sephora": ["#0b0b0c", "#fff", sans, "500"], "Taco Bell": ["#702082", "#fff", sans, "800"], "Tiger": ["#fff", "#111", sans, "800"], "KFC": ["#e4002b", "#fff", sans, "800"], "MAC": ["#0a0a0a", "#fff", sans, "800"], "Paraíso": ["#1f4d3a", "#f0ddb0", serif, "600"],
  "Hotel Boston": ["#23262b", "#e6e6e2", sans, "500"], "Hotel Oriente": ["#2c2622", "#d9b86c", serif, "600"], "Reino de Aragón": ["#30343a", "#e6e2d8", sans, "500"], "Teatro Principal": ["#c4b18d", "#5c4227", serif, "600"], "Frutos Secos El Rincón": ["#8c2a20", "#f5e3b8", serif, "700"],
};
// a trade: colours to choose from [ground, letters], and what stands in its window
const T = {
  clothes: [[["#f3f1ec", "#1b1b1d"], ["#17181a", "#f4f2ec"], ["#dfd3c3", "#3a2a22"], ["#8d9a94", "#fff"], ["#e8dcd8", "#7a2f3f"], ["#2f3b4a", "#efe9dc"]], "dolls"],
  shoes: [[["#efeae2", "#1c1c1e"], ["#6e2230", "#f5e9d6"], ["#26313b", "#fff"], ["#d9c7a8", "#40291c"]], "shoes"], bags: [[["#efe8dc", "#2a1f1a"], ["#30241f", "#e8d3a8"]], "bags"],
  pharmacy: [[["#f4f5f2", "#1c7a3c"], ["#0f7a43", "#fff"], ["#e6ece6", "#2a5b40"]], "pharmacy"], bank: [[["#0b4f8a", "#fff"], ["#e4e6e8", "#1c3f6b"]], "bank"], estate: [[["#fff", "#c0262d"], ["#17324d", "#fff"], ["#f2f2ee", "#2b6e63"], ["#e97e1e", "#fff"]], "adverts"],
  cafe: [[["#5a3b21", "#f0ddb8"], ["#1f3a33", "#f1e4c4"], ["#7a2b22", "#f5e3c0"], ["#2b2521", "#e0b45c"], ["#d9c7a3", "#4b2f1c"], ["#34506a", "#fff"]], "cafe"], food: [[["#8c1d18", "#ffe9bf"], ["#1b1a18", "#e8b84a"], ["#33513a", "#f3e6c4"], ["#c8702a", "#fff3dc"], ["#223a5e", "#f6e6c2"], ["#e9dcc0", "#6b2a1c"]], "tables"],
  bakery: [[["#e8d2a4", "#6b3b1c"], ["#5b2f1c", "#f7dfae"], ["#f4ede0", "#8b5a2b"], ["#3d5147", "#f6e6c2"]], "breads"], ice: [[["#f7d6e2", "#a62a5b"], ["#bfe4ea", "#1b5e75"], ["#fbf3dc", "#d8483a"]], "ice"], sweets: [[["#7b1e22", "#f6e3b4"], ["#3a2119", "#eacb8c"]], "jars"], grocer: [[["#2f7a3a", "#fff"], ["#f5c63c", "#2a5b22"], ["#fff", "#3f8a34"]], "fruit"],
  market: [[["#c8202c", "#fff"], ["#1c7a3c", "#fff"]], "aisles"], hair: [[["#1a1a1c", "#e9e4da"], ["#f1e6ea", "#8b3a62"], ["#7f9aa3", "#fff"], ["#d9cfc2", "#2a2624"], ["#5c3d6b", "#f6e9f5"]], "mirrors"], beauty: [[["#f6e6ea", "#b03a60"], ["#dfe9e2", "#3b6a55"], ["#fff", "#8e6bb0"]], "bottles"], optics: [[["#fff", "#1f5f86"], ["#27313a", "#fff"], ["#d8e3e8", "#22252a"]], "glasses"],
  jewel: [[["#1c1a1e", "#d9b86c"], ["#3a1420", "#f1dcb0"], ["#e9e2d4", "#5b4630"], ["#16302c", "#e5cf9a"]], "jewels"], dentist: [[["#fff", "#1c86b8"], ["#1f9aa3", "#fff"], ["#e6f0f3", "#2c5a78"]], "clinic"], home: [[["#efe9dd", "#4b3b2a"], ["#39424a", "#fff"], ["#b7552f", "#fff"], ["#dfe3dc", "#3a4b3a"]], "furniture"], books: [[["#274a3c", "#f2ead2"], ["#8c2a20", "#fbeed2"], ["#ece4d2", "#2a3b55"]], "books"],
  gift: [[["#f0b323", "#3a1c10"], ["#c43a2f", "#fff"], ["#2f6f8f", "#fff"], ["#f3ece0", "#a3322a"], ["#5c3b77", "#ffe9a8"]], "gifts"], tech: [[["#1b1f26", "#5fd0ff"], ["#e8eaec", "#d0312d"], ["#2368b0", "#fff"]], "screens"], travel: [[["#e4007c", "#fff"], ["#0f5ea8", "#fff"], ["#f7a600", "#1c2d4a"]], "travel"], flower: [[["#3f5a3a", "#f3ecd8"], ["#e9efe2", "#7a3a5c"], ["#6b7f4a", "#fff"]], "flowers"],
  lottery: [[["#0b5ea8", "#ffd400"], ["#ffd400", "#0b3e7a"]], "lottery"], hotel: [[["#2a2d31", "#e9e2d0"], ["#4b2a20", "#e8c988"]], "lobby"], pub: [[["#14110f", "#d9a63a"], ["#1c2b24", "#e6c878"], ["#3a0f14", "#f0d6a8"], ["#22202c", "#ff7ac0"]], "bar"], work: [[["#e9e6de", "#2b3a4a"], ["#d8a42a", "#1c1c1c"], ["#3b5b7a", "#fff"]], "tools"], cloth: [[["#e5d8c4", "#5a2f2a"], ["#33485a", "#fff"]], "rolls"], wash: [[["#1c9ad6", "#fff"], ["#f2f4f6", "#1b5fa0"]], "washers"],
};
const KIND = {};
for (const [t, list] of Object.entries({
  clothes: "clothes fashion_and_apparel_store tailor second_hand_store department_store sporting_goods_store baby_goods", shoes: "shoes", bags: "bag fashion_accessories", pharmacy: "pharmacy pharmacy_and_drug_store", bank: "bank bank_or_credit_union insurance", estate: "estate_agent driving_school language_school",
  cafe: "cafe coffee_shop casual_eatery", food: "restaurant fast_food", bakery: "bakery pastry", ice: "ice_cream", sweets: "confectionery chocolate deli tobacco", grocer: "greengrocer food_and_beverage_store seafood", market: "supermarket convenience grocery variety_store butcher", hair: "hairdresser personal_or_beauty_service", beauty: "beauty perfumery massage personal_care_and_beauty_store",
  optics: "optician vision_or_eye_care_clinic hearing_aids", jewel: "jewelry antiques", dentist: "dentist clinic veterinary", home: "hardware_home_and_garden_store furniture interior_decoration bathroom_furnishing kitchen bed houseware vacuum_cleaner art art_gallery frame", books: "books stationery copyshop books_music_and_video_store photo printer_ink arts_crafts_and_hobby_store", gift: "gift party toys toys_and_games_store animal_and_pet_store",
  tech: "computer electronics electronics_store mobile_phone mobile_phone_accessories", travel: "travel_agency travel_agent", flower: "florist flowers_and_gifts_store funeral_directors", lottery: "lottery gambling", hotel: "hotel mall fitness_centre", pub: "bar pub nightclub", work: "hardware car_repair motorcycle plumber locksmith bicycle fuel", cloth: "fabric curtain", wash: "laundry dry_cleaning",
})) for (const k of list.split(" ")) KIND[k] = t;
const INK = ["#b8432f", "#2f5b8c", "#e0a83a", "#3f7a55", "#efe6d2", "#7a4a80", "#26282c", "#d98ba0", "#8b5a33", "#6fb0bd"];
// what lies in a window x, y, w, h. r gives the dice of the shop.
// glass on the shelves of a bar: a body with a neck.
const bottles = (c, x, y, w, rows, step, inks, high) => { for (let r = 0; r < rows; r++) { const low = y + r * step + high; box(c, "#caa46a", x, low, w, 0.5); for (let k = 0; k * 2.3 < w - 2; k++) { const t = high * (0.7 + 0.3 * noise(k * 3 + r * 11)), ink = inks[Math.floor(noise(k + r * 17) * inks.length)], at = x + 0.4 + k * 2.3; box(c, ink, at, low - t * 0.6, 1.3, t * 0.6); box(c, ink, at + 0.42, low - t, 0.46, t * 0.45); } } };
const INSIDE = {
  dolls: (c, x, y, w, h, r) => { const n = Math.max(1, Math.round(w / 12)); for (let k = 0; k < n; k++) doll(c, x + (k + 0.5) * w / n, y + h * 0.22 + r(k) * 3, h * 0.72, INK[Math.floor(r(k + 9) * 10)], INK[Math.floor(r(k + 19) * 10)]); if (r(3) > 0.5) poster(c, x + 1, y + 2, w * 0.4, h * 0.3, INK[Math.floor(r(5) * 10)], "#fff", [["REBAJAS"], ["-50%"], ["nueva", "colección"]][Math.floor(r(6) * 3)]); },
  shoes: (c, x, y, w, h, r) => { for (let k = 0; k < 4; k++) { box(c, "#ffffffa0", x + 1, y + h * (0.3 + k * 0.18), w - 2, 0.6); for (let i = 0; i * 5 < w - 5; i++) { const a = x + 2 + i * 5, b = y + h * (0.3 + k * 0.18), q = INK[Math.floor(r(k * 7 + i) * 10)]; box(c, q, a, b - 1.2, 3.8, 1.2); box(c, q, a, b - 2.6, 1.6, 2); } } },
  bags: (c, x, y, w, h, r) => { for (let k = 0; k * 9 < w - 7; k++) for (let j = 0; j < 3; j++) { const a = x + 2 + k * 9, b = y + h * (0.28 + j * 0.25); c.strokeStyle = "#3a2a20"; c.lineWidth = 0.6; c.beginPath(); c.arc(a + 3, b, 2.2, Math.PI, 0); c.stroke(); box(c, INK[Math.floor(r(k * 3 + j) * 10)], a, b, 6, 5); } },
  pharmacy: (c, x, y, w, h, r) => { shelf(c, x + 1, y + h * 0.18, w - 2, 5, h * 0.16, ["#fff", "#8fc9a8", "#f0c9b0", "#9fc3e0", "#e9e3a8"], h * 0.12, 2); if (r(2) > 0.4) poster(c, x + w * 0.2, y + h * 0.3, w * 0.55, h * 0.5, ["#e7f3ea", "#fbe3d6", "#dbeaf6"][Math.floor(r(4) * 3)], "#1c7a3c", [["solares"], ["dermo", "cosmética"], ["cuida", "tu piel"]][Math.floor(r(7) * 3)]); },
  bank: (c, x, y, w, h, r, b) => { pane(c, x, y, w, h, "#c4d2dc", "#5b7386"); poster(c, x + w * 0.12, y + h * 0.25, w * 0.72, h * 0.55, b[0] === "#fff" ? b[1] : b[0], b[0] === "#fff" ? "#fff" : b[1], [["Hipoteca", "fija"], ["Cuenta", "online"], ["Tu plan"], ["Seguros"]][Math.floor(r(3) * 4)]); },
  adverts: (c, x, y, w, h, r) => { pane(c, x, y, w, h, "#dfe6ea", "#8a98a2"); for (let j = 0; j < 4; j++) for (let k = 0; k * 8 < w - 7; k++) { const a = x + 2 + k * 8, b = y + 4 + j * h * 0.22; box(c, "#fdfdfb", a, b, 6.4, h * 0.17); box(c, ["#8fb0c8", "#c9a37c", "#9fb58a", "#c9c2b4"][Math.floor(r(j * 5 + k) * 4)], a + 0.6, b + 0.6, 5.2, h * 0.08); } },
  cafe: (c, x, y, w, h, r) => { box(c, "#4a3222", x, y + h * 0.72, w, h * 0.28); bottles(c, x + 1, y + h * 0.16, w - 2, 2, h * 0.2, ["#5d7b4c", "#c98b4c", "#5c2a1e", "#e9d9b0"], h * 0.14); for (let k = 0; k * 13 < w - 6; k++) { box(c, "#1c1511", x + 6 + k * 13, y, 0.4, h * 0.14); dot(c, "#ffe2a0", x + 6 + k * 13, y + h * 0.17, 1.6); } if (w > 24) table(c, x + w * 0.6, "#3b2a20"); },
  tables: (c, x, y, w, h, r) => { box(c, "#6a4a32", x, y + h * 0.82, w, h * 0.18); for (let k = 0; k * 17 < w - 10; k++) table(c, x + 9 + k * 17, INK[Math.floor(r(1) * 3) + 6]); for (let k = 0; k * 11 < w - 4; k++) { box(c, "#1a120c", x + 5 + k * 11, y, 0.4, 7); dot(c, ["#ffd98a", "#ffb35c", "#fff1c8"][Math.floor(r(2) * 3)], x + 5 + k * 11, y + 8, 1.9); } if (r(4) > 0.5) poster(c, x + w * 0.05, y + h * 0.35, Math.min(16, w * 0.45), h * 0.36, "#f7efdc", "#6b2a1c", [["MENÚ", "DEL DÍA", "15 €"], ["TAPAS"], ["CARTA"]][Math.floor(r(5) * 3)]); },
  breads: (c, x, y, w, h, r) => { shelf(c, x + 1, y + h * 0.2, w - 2, 2, h * 0.2, ["#c98a45", "#a9682e", "#e2b36b", "#8a5226"], h * 0.12, 5); box(c, "#f4e9d2", x, y + h * 0.62, w, h * 0.38); for (let k = 0; k * 6 < w - 5; k++) { c.fillStyle = ["#d49a52", "#e8c07a", "#b87333", "#7a3f22"][Math.floor(r(k) * 4)]; c.beginPath(); c.ellipse(x + 4 + k * 6, y + h * 0.6, 2.4, 1.5, 0, 0, 7); c.fill(); } },
  ice: (c, x, y, w, h, r) => { box(c, "#fff", x, y + h * 0.6, w, h * 0.4); for (let k = 0; k * 7 < w - 6; k++) { box(c, ["#f2d6a0", "#8c4a2c", "#f3b8c2", "#bcd49a", "#fff6e4", "#d8483a", "#8fcfe0"][Math.floor(r(k) * 7)], x + 2 + k * 7, y + h * 0.5, 6, h * 0.12); } words(c, "helados", x + w / 2, y + h * 0.8, h * 0.12, "#d8483a", "700", script, w - 4); for (let k = 0; k < 3; k++) { const a = x + w * (0.25 + k * 0.25); dot(c, INK[k * 3 % 10], a, y + h * 0.22, 3); c.fillStyle = "#c98b4c"; c.beginPath(); c.moveTo(a - 2.6, y + h * 0.26); c.lineTo(a + 2.6, y + h * 0.26); c.lineTo(a, y + h * 0.42); c.fill(); } },
  jars: (c, x, y, w, h, r) => { shelf(c, x + 1, y + h * 0.16, w - 2, 4, h * 0.2, ["#d98b3c", "#8a4d22", "#e8dcb8", "#b83a2c", "#6f8f4a", "#f0c878"], h * 0.14, 3.4); },
  fruit: (c, x, y, w, h, r) => { for (let j = 0; j < 4; j++) { box(c, "#7d5a36", x + 1, y + h * (0.38 + j * 0.15), w - 2, h * 0.13); for (let k = 0; k * 3.2 < w - 4; k++) dot(c, ["#e2572b", "#f2b632", "#7fae3c", "#c4262e", "#f07c2a", "#5b3a6b"][Math.floor(r(j * 4 + Math.floor(k / 4)) * 6)], x + 3 + k * 3.2, y + h * (0.38 + j * 0.15), 1.7); } },
  aisles: (c, x, y, w, h, r) => { pane(c, x, y, w, h, "#e7ecec", "#aab4b2"); shelf(c, x + 1, y + h * 0.3, w - 2, 4, h * 0.17, INK, h * 0.12, 2.2); if (r(1) > 0.3) poster(c, x + w * 0.1, y + 2, w * 0.7, h * 0.22, "#ffe14d", "#c8202c", [["OFERTA"], ["2ª unidad -50%"], ["FRESCO"]][Math.floor(r(2) * 3)]); },
  mirrors: (c, x, y, w, h, r) => { for (let k = 0; k * 14 < w - 9; k++) { const a = x + 3 + k * 14; frame(c, "#fff", a, y + h * 0.16, 8, h * 0.38, 0.7); pane(c, a + 0.7, y + h * 0.16 + 0.7, 6.6, h * 0.38 - 1.4, "#dfe9ee", "#9fb0b8"); box(c, "#26282c", a + 1, y + h * 0.66, 6, h * 0.12); box(c, "#8d9093", a + 3.6, y + h * 0.78, 0.8, h * 0.16); } if (r(8) > 0.5) poster(c, x + w * 0.55, y + 3, w * 0.4, h * 0.6, INK[Math.floor(r(9) * 10)], "#fff", [["CORTE"], ["COLOR"], ["TATTOO"]][Math.floor(r(10) * 2)]); },
  bottles: (c, x, y, w, h, r) => { shelf(c, x + 1, y + h * 0.2, w - 2, 4, h * 0.19, ["#e98a9e", "#c9a24c", "#f2dce4", "#8e6bb0", "#c9cfd2", "#30222c"], h * 0.13, 2.4); },
  glasses: (c, x, y, w, h, r) => { for (let j = 0; j < 5; j++) for (let k = 0; k * 8 < w - 6; k++) { const a = x + 3 + k * 8, b = y + h * (0.2 + j * 0.15); c.strokeStyle = ["#22252a", "#8b5a33", "#b8242e", "#365a7a"][Math.floor(r(j * 6 + k) * 4)]; c.lineWidth = 0.7; c.strokeRect(a, b, 2.2, 1.6); c.strokeRect(a + 3, b, 2.2, 1.6); } },
  jewels: (c, x, y, w, h, r) => { box(c, "#3a2f3a", x, y + h * 0.66, w, h * 0.34); for (let k = 0; k * 6 < w - 5; k++) { box(c, "#f0eadc", x + 2 + k * 6, y + h * (0.5 + r(k) * 0.08), 4, h * 0.18); c.strokeStyle = k % 2 ? "#d9a934" : "#d8d8dc"; c.lineWidth = 0.7; c.beginPath(); c.arc(x + 4 + k * 6, y + h * 0.58, 1.3, 0, 7); c.stroke(); } },
  clinic: (c, x, y, w, h, r, b) => { pane(c, x, y, w, h, "#dcecf2", "#8fb0bf"); box(c, "#ffffffb0", x, y + h * 0.42, w, h * 0.3); words(c, ["sonríe", "tu clínica", "cita previa"][Math.floor(r(2) * 3)], x + w / 2, y + h * 0.57, h * 0.11, b[0] === "#fff" ? b[1] : b[0], "600", sans, w - 3); },
  furniture: (c, x, y, w, h, r) => { const q = INK[Math.floor(r(2) * 10)]; box(c, q, x + w * 0.1, y + h * 0.62, w * 0.62, h * 0.2); box(c, q, x + w * 0.1, y + h * 0.48, w * 0.62, h * 0.12); box(c, "#4a3222", x + w * 0.1, y + h * 0.82, 1, h * 0.1); box(c, "#4a3222", x + w * 0.7, y + h * 0.82, 1, h * 0.1); box(c, "#3b3a38", x + w * 0.86, y + h * 0.3, 0.6, h * 0.62); c.fillStyle = "#ffe7b0"; c.beginPath(); c.moveTo(x + w * 0.8, y + h * 0.32); c.lineTo(x + w * 0.94, y + h * 0.32); c.lineTo(x + w * 0.91, y + h * 0.17); c.lineTo(x + w * 0.83, y + h * 0.17); c.fill(); frame(c, "#4a3222", x + w * 0.2, y + h * 0.12, w * 0.36, h * 0.24, 0.9); },
  books: (c, x, y, w, h, r) => { shelf(c, x + 1, y + h * 0.14, w - 2, 5, h * 0.17, ["#b8302c", "#2f5b8c", "#f0c23c", "#f6f2e4", "#4c8a5a", "#7a4a80"], h * 0.13, 1.4); },
  gifts: (c, x, y, w, h, r) => { shelf(c, x + 1, y + h * 0.16, w - 2, 4, h * 0.2, INK, h * 0.14, 4); for (let k = 0; k * 10 < w - 6; k++) { box(c, INK[Math.floor(r(k + 3) * 10)], x + 3 + k * 10, y + 1, 5, h * 0.12); } },
  screens: (c, x, y, w, h, r) => { for (let j = 0; j < 2; j++) for (let k = 0; k * 13 < w - 10; k++) { const a = x + 2 + k * 13, b = y + h * (0.22 + j * 0.34); box(c, "#101215", a, b, 11, h * 0.24); box(c, ["#3a8fd6", "#e4572e", "#57b894", "#8e6bb0"][Math.floor(r(j * 4 + k) * 4)], a + 0.7, b + 0.7, 9.6, h * 0.24 - 1.4); } box(c, "#d0d3d5", x + 1, y + h * 0.84, w - 2, 1); },
  travel: (c, x, y, w, h, r) => { for (let k = 0; k * 15 < w - 10; k++) { const a = x + 2 + k * 15; box(c, ["#5bb8e0", "#f2a65a", "#5fa87a"][k % 3], a, y + h * 0.14, 13, h * 0.6); box(c, "#f3dfb0", a, y + h * 0.5, 13, h * 0.24); dot(c, "#fff3b0", a + 9.5, y + h * 0.26, 1.8); words(c, ["CARIBE", "ROMA", "PARÍS", "TOKIO", "CRUCEROS"][Math.floor(r(k) * 5)], a + 6.5, y + h * 0.63, h * 0.08, "#16324d", "800", sans, 12); } },
  flowers: (c, x, y, w, h, r) => { for (let j = 0; j < 3; j++) for (let k = 0; k * 6 < w - 4; k++) { const a = x + 3 + k * 6 + (j % 2) * 2, b = y + h * (0.42 + j * 0.2); box(c, "#8f6a4a", a - 1.4, b + 3, 2.8, 4); for (let q = 0; q < 6; q++) dot(c, q % 2 ? "#3f7a3a" : ["#e05a7a", "#f4c542", "#ffffff", "#a45bb0", "#e8743a"][Math.floor(r(j * 5 + k) * 5)], a + (noise(q + k) - 0.5) * 5, b + (noise(q + j + 9) - 0.5) * 6, 1.3); } },
  lottery: (c, x, y, w, h, r) => { pane(c, x, y, w, h, "#dce9f3", "#7f9db6"); for (let j = 0; j < 4; j++) for (let k = 0; k * 6 < w - 5; k++) box(c, ["#f3e7b0", "#cfe6cf", "#f0c9c9", "#cfdcf0"][Math.floor(r(j * 3 + k) * 4)], x + 2 + k * 6, y + h * (0.16 + j * 0.16), 5, h * 0.12); },
  lobby: (c, x, y, w, h, r) => { box(c, "#7a6248", x, y + h * 0.8, w, h * 0.2); box(c, "#4a3526", x + w * 0.15, y + h * 0.56, w * 0.45, h * 0.28); for (let k = 0; k < 3; k++) dot(c, "#ffe6ae", x + w * (0.2 + k * 0.28), y + h * 0.2, 2.2); },
  bar: (c, x, y, w, h, r) => { box(c, "#1b1310", x, y, w, h); bottles(c, x + 2, y + h * 0.2, w - 4, 3, h * 0.18, ["#d9a63a", "#4d7a45", "#7a3a22", "#cfd8c8", "#2f5a3a"], h * 0.14); words(c, ["COPAS", "cervezas", "ambar", "cocktails"][Math.floor(r(3) * 4)], x + w / 2, y + h * 0.82, h * 0.13, ["#ff7a5c", "#ffd36a", "#7ae0ff"][Math.floor(r(4) * 3)], "700", script, w - 4); },
  tools: (c, x, y, w, h, r) => { shelf(c, x + 1, y + h * 0.16, w - 2, 4, h * 0.2, ["#c8202c", "#f0b323", "#3b5b7a", "#8d9093", "#26282c"], h * 0.13, 3); },
  rolls: (c, x, y, w, h, r) => { for (let k = 0; k * 5 < w - 4; k++) { box(c, INK[Math.floor(r(k) * 10)], x + 2 + k * 5, y + h * 0.12, 4, h * 0.8); box(c, "#ffffff33", x + 3 + k * 5, y + h * 0.12, 1, h * 0.8); } },
  washers: (c, x, y, w, h, r) => { for (let j = 0; j < 2; j++) for (let k = 0; k * 12 < w - 10; k++) { const a = x + 2 + k * 12, b = y + h * (0.26 + j * 0.35); box(c, "#f3f4f5", a, b, 10, h * 0.32); dot(c, "#5b6a74", a + 5, b + h * 0.18, 3.4); dot(c, "#9fc3d6", a + 5, b + h * 0.18, 2.5); } },
};
// the wall around the windows: stone, dark marble, wood, tiles, steel, plaster
const AROUND = [
  (c) => { box(c, "#c9bfa8", 0, 0, 120, 74); for (let y = 0; y < 74; y += 12) { box(c, "#a89d84", 0, y, 120, 0.35); for (let x = (y / 12 % 2) * 11; x < 120; x += 22) box(c, "#a89d84", x, y, 0.35, 12); } },
  (c) => { box(c, "#2a2c2e", 0, 0, 120, 74); for (let k = 0; k < 70; k++) box(c, "#5b605f50", noise(k) * 120, noise(k + 0.4) * 74, 1 + noise(k + 0.7) * 9, 0.3); },
  (c) => { box(c, "#6a452d", 0, 0, 120, 74); for (let k = 0; k < 24; k++) frame(c, "#4b2f1e", k % 8 * 15 + 1, 2 + Math.floor(k / 8) * 24, 13, 21, 0.7); },
  (c) => { box(c, "#e6e4dc", 0, 0, 120, 74); for (let k = 0; k < 20; k++) box(c, "#cfcbc0", k * 6, 0, 0.3, 74); for (let k = 0; k < 13; k++) box(c, "#cfcbc0", 0, k * 6, 120, 0.3); },
  (c) => { box(c, "#8b9094", 0, 0, 120, 74); for (let k = 1; k < 4; k++) box(c, "#6f7478", k * 30, 0, 0.5, 74); },
  (c) => { box(c, "#b98f74", 0, 0, 120, 74); for (let k = 0; k < 37; k++) box(c, "#a07860", 0, k * 2, 120, 0.3); },
  (c) => { box(c, "#1f3b35", 0, 0, 120, 74); for (let k = 0; k < 6; k++) frame(c, "#305a50", k * 20 + 2, 54, 16, 17, 0.8); },
];
const paint = (c, [name, kind], i) => {
  const seed = [...name].reduce((s, q) => (s * 31 + q.charCodeAt(0)) % 99991, 7), r = (k) => noise(seed * 0.013 + k * 1.37), trade = KIND[kind] ?? "work", [looks, inside] = T[trade];
  const nameless = name[0] === " ", known = nameless ? [["#4a4c4d", "#8d8779", "#3b3029", "#a39c8c", "#2c3a38"][Math.floor(r(1) * 5)], "#fff"] : BRANDS[name], [ground, ink] = known ?? looks[Math.floor(r(1) * looks.length)], face = known?.[2] ?? [sans, serif, sans, tight, script, slab][Math.floor(r(2) * 6)], weight = known?.[3] ?? ["400", "700", "600", "800"][Math.floor(r(3) * 4)];
  const upper = known ? name.length < 9 && r(4) > 0.4 && face !== script : face !== script && r(4) > 0.45, text = name[0] === " " ? "" : upper ? name.toUpperCase() : name;
  AROUND[Math.floor(r(5) * AROUND.length)](c);
  // the board: whole width, set in, letters on the wall, high and narrow, or on the cloth of an awning
  const sign = nameless ? 0 : known ? [0, 0, 1, 2][Math.floor(r(6) * 4)] : Math.floor(r(6) * 5), top = [13, 14, 13, 11, 17][sign], size = Math.min(11, 7 + 40 / Math.max(6, text.length));
  if (sign === 0) { box(c, ground, 0, 0, 120, 12); words(c, text, 60, 6.4, size, ink, weight, face, 108); }
  else if (sign === 1) { box(c, ground, 5, 2, 110, 10.5); frame(c, ink, 6, 3, 108, 8.5, 0.35); words(c, text, 60, 7.6, size * 0.86, ink, weight, face, 100); }
  else if (sign === 2) { box(c, ground, 0, 0, 120, 74); words(c, text, r(7) > 0.5 ? 60 : 46, 7, size * 1.05, ink, weight, face, 84); }
  else if (sign === 3) { box(c, ground, 24, 1.5, 72, 9.5); words(c, text, 60, 6.6, size * 0.75, ink, weight, face, 68); }
  else { for (let k = 0; k < 12; k++) box(c, k % 2 ? ground : r(8) > 0.5 ? "#f3efe4" : ground, k * 10, 0, 10, 11); box(c, ground, 0, 10, 120, 6.4); words(c, text, 60, 13.5, 5.6, ink, weight, face, 110); for (let k = 0; k < 20; k++) dot(c, ground, 3 + k * 6, 16.4, 3); }
  // openings: where the door is, how many windows, how high their sills
  const sill = trade === "bank" || trade === "dentist" ? 8 + r(9) * 10 : r(9) > 0.55 ? 0 : 5 + r(9) * 16, base = 73, trim = ["#17181a", "#d8d9d8", "#5b3a26", "#8c8f91", "#f1eee6", "#1f3b35", "#6b1f24"][Math.floor(r(10) * 7)], wide = 17 + r(11) * 9, at = Math.floor(r(12) * 3), gap = 2 + r(13) * 3;
  const x0 = at === 0 ? gap : at === 1 ? 60 - wide / 2 : 120 - gap - wide, round = !known && r(14) > 0.86;
  const holes = at === 0 ? [[x0 + wide + gap, 120 - gap]] : at === 2 ? [[gap, x0 - gap]] : [[gap, x0 - gap], [x0 + wide + gap, 120 - gap]], many = r(15) > 0.6 && at !== 1 ? 2 : 1;
  const warm = [["#fff4dc", "#a98c66"], ["#ffffff", "#c9c8c2"], ["#ffe6b8", "#7d5a38"], ["#eef4f6", "#98a6ac"]][Math.floor(r(16) * 4)];
  for (const [a, b] of holes) for (let k = 0; k < many; k++) {
    const w = (b - a - (many - 1) * gap) / many, x = a + k * (w + gap), y = top + 3, h = base - sill - y;
    c.save(); if (round) { c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + 9); c.quadraticCurveTo(x + w / 2, y - 7, x + w, y + 9); c.lineTo(x + w, y + h); c.closePath(); c.clip(); }
    lit(c, x, y, w, h, ...warm); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); INSIDE[inside](c, x, y, w, h, (q) => r(q + 20 + k * 31), [ground, ink]); c.restore();
    // glass: the room behind is darker at the top and at the back, and the street shows in it.
    const g = c.createLinearGradient(x, y, x + w * 0.4, y + h); g.addColorStop(0, "#10161cb0"); g.addColorStop(0.45, "#1a222838"); g.addColorStop(1, "#1a1e2266"); c.fillStyle = g; c.fillRect(x, y, w, h);
    c.fillStyle = "#c6d6de1f"; for (let q = 0; q < 3; q++) c.fillRect(x + w * r(q + 50), y, w * 0.12, h); shine(c, x, y, w, h); c.restore();
    if (!round) frame(c, trim, x, y, w, h, 1);
  }
  door(c, x0, top + 3, wide, base - top - 3, trim, warm[0]);
  // small things that tell shops apart
  if (trade === "pharmacy") { box(c, "#15b04a", 106, 1.5, 3.4, 10); box(c, "#15b04a", 102.7, 4.8, 10, 3.4); }
  if (r(17) > 0.7) poster(c, x0 + 2, top + 24, 6, 7, "#fff", "#333", [["ABIERTO"], ["L-S", "10-20"]][Math.floor(r(18) * 2)]);
  if (r(19) > 0.75) for (const x of [x0 - 1, x0 + wide + 1]) { box(c, "#7a5a40", x - 2.4, 66, 4.8, 7); for (let k = 0; k < 7; k++) dot(c, "#3f6a3a", x + (noise(k) - 0.5) * 6, 62 + (noise(k + 4) - 0.5) * 7, 2); }
};
const COLS = 18, W = 227, H = 140;
const shops = () => canvasMap(4096, 3920, (c) => SHOPS.forEach((row, i) => { c.save(); c.translate(i % COLS * W, Math.floor(i / COLS) * H); c.beginPath(); c.rect(0, 0, W, H); c.clip(); c.scale(W / 120, H / 74); paint(c, row, i); c.restore(); }));

export function streets(material, blocks, bricks) {
  material.stPane = { map: panes(), roughness: 0.42, metalness: 0.05, alphaTest: 0.5 };
  const map = shops();
  material.stShop = { map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: 0.12, roughness: 0.4, color: 0xd8d6d2 };
  const photo = canvasMap(2048, 2048, (c) => box(c, "#8f8574", 0, 0, 2048, 2048)), sheet = photo.image, image = new Image();
  image.onload = () => { sheet.getContext("2d").drawImage(image, 0, 0); photo.image = sheet; photo.needsUpdate = true; };
  image.src = new URL("streets.webp", import.meta.url).href;
  material.stPhoto = { map: photo, emissiveMap: photo, emissive: 0xffffff, emissiveIntensity: 0.22, roughness: 0.5 };
  // plaster is never one colour: a cloud of stains and a few cracks.
  const plaster = (ink) => canvasMap(256, 256, (c) => { box(c, ink, 0, 0, 256, 256); for (let k = 0; k < 160; k++) { c.fillStyle = noise(k) > 0.5 ? "#ffffff05" : "#00000006"; c.beginPath(); c.ellipse(noise(k + 0.2) * 256, noise(k + 0.5) * 256, 8 + noise(k + 0.7) * 34, 5 + noise(k + 0.9) * 22, 0, 0, 7); c.fill(); } });
  const walls = { Cream: "#d9cfb8", White: "#dcd8cd", Ivory: "#d3c5a4", Yellow: "#d9b64a", Gold: "#cda65c", Orange: "#c47a4c", Terra: "#a9573f", Red: "#8e3d33", Salmon: "#cf9f84", Pink: "#cba79b", Blue: "#6f86bd", Green: "#8ea08a", Ochre: "#c2a472", Pale: "#cfccc2", Grey: "#a5a39c", Dark: "#4b4d4e", Lilac: "#a79bb0" };
  for (const [name, ink] of Object.entries(walls)) material["st" + name] = { map: plaster(ink), roughness: 0.92 };
  const brick = { Brick: ["#97523f", "#8b4a39", "#a25c48", "#a98774"], Rust: ["#7f4d38", "#744531", "#8b5843", "#94705c"], Sand: ["#bb9d77", "#b09270", "#c5a985", "#cdbb9d"], Tawny: ["#9d8a70", "#927f65", "#a8957a", "#b3a28a"], Brown: ["#6b4c3b", "#604333", "#775746", "#85695a"], Buff: ["#c6a98a", "#bc9e7f", "#cfb497", "#ddcab2"] };
  for (const [name, [a, b, d, joint]] of Object.entries(brick)) material["st" + name] = { map: bricks([a, b, d], joint), roughness: 0.95 };
  material.stStone = { map: blocks(["#c8bca3", "#c1b49a", "#cfc4ac", "#c5b99f"], "#a0947c", 64), roughness: 0.9 };
  material.stAshlar = { map: blocks(["#d6cfbd", "#cfc7b4", "#dbd5c5"], "#b2a992", 64), roughness: 0.9 };
  material.stGranite = { map: blocks(["#7d7b77", "#75736f", "#86847f"], "#5e5c58", 128), roughness: 0.7 };
  material.stMarble = { map: blocks(["#2d3a36", "#26322f", "#35443f"], "#1b2422", 128), roughness: 0.35 };
  const flat = { Eave: 0x4a3224, Wood: 0x5c3f2b, Black: 0x1b1c1e, Steel: 0x8c9296, RedCloth: 0x9c2f2b, GreenCloth: 0x2f5a44, CreamCloth: 0xd9ccb0, BlueCloth: 0x2f4c78, Concrete: 0x9b968b };
  for (const [name, color] of Object.entries(flat)) material["st" + name] = { color, roughness: 0.88 };
}

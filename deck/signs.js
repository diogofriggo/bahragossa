import { carrefour } from "./carrefour.js";
import { grancasa } from "./grancasa.js";
import { independencia } from "./independencia.js";
import { shopLetters, shopWindows } from "./letters.js";
import { maestro } from "./maestro.js";
import { delicias } from "./delicias.js";
import { trovador } from "./trovador.js";
import { mercadona } from "./mercadona.js";
import { mobile } from "./mobile.js";
import { canvasMap } from "./surfaces.js";
import { cityWater } from "./water.js";

// the real shops of calle de alfonso i, plaza de españa, coso and independencia, in the order of sights.json: name, board, letters.
const shops = [["Malvón"],["Estanco Alfonso I"],["The Sneaker One"],["Llaollao"],["Shades World"],["ComeJamón"],["Natura"],["Farmavázquez"],["Holomovil"],["Druni"],["Taco Bell"],["Kukuxumusu"],["smöoy"],["Skechers"],["Anartxy"],["Algo bonito"],["Misako"],["Normal"],["Pans & Company"],["Nueva Temporada"],["Devil Coffee"],["Paco Martinez"],["Rosa Clará"],["Alain Afflelou"],["Calzedonia"],["Kefi"],["Zanellato"],["Anekke"],["Regia"],["Aresso"],["La Zaragozana"],["Zayro"],["Foot on Mars"],["Desigual"],["Flying Tiger Copenhagen"],["Gran Café Zaragoza"],["Paco"],["Beth's"],["Q-Arte"],["Le Parisien"],["Ale-Hop"],["Miniso"],["Martin's"],["Primaprix"],["¡Aquí sí hay quién duerma!"],["Doner Kebab Turco"],["Miomio"],["Alói"],["Averlo"],["Pepco"],["Divorare"],["Bijou Brigitte"],["Isabelina"],["El Belga"],["99 Cheesecake"],["Ferrara"],["Citees"],["Popeyes"],["Nueva Joyería"],["Paraíso"],["Punt Roma"],["Real Zaragoza"],["Regalicos"],["Sabor a España"],["El Pilar"],["Manolo Bakes"],["Farmacia del Pilar"],["Santiago"],["El real"],["Sephora"],["Biblioteca de La Diputación Provincial de Zaragoza"],["Kiosko Plaza de España"],["Orange"],["Bershka"],["Loterías y Apuestas del Estado"],["La Torreta"],["La Lobera de Martín"],["El Rincón"],["Óptica Universitaria"],["Oro"],["Nike"],["Las Vegas"],["Gran Café zaragozano"],["Ibercaja"],["Taberna A Pulpeira"],["Movistar"],["ONCE"],["Farmacia Borau"],["Restaurante La Lobera De Martín"],["Caja Rural de Aragón"],["Diputación de Zaragoza"],["Banco de España"],["Paco Perfumerías"],["Ángela"],["Caixabank"],["El Rincón"],["Tea Shop"],["C&A"],["Fnac"],["Doña Tapa"],["Loterías y Apuestas del Estado"],["Stradivarius"],["Modas Ana"],["Multiópticas Cadarso"],["Cámara"],["Independencia Coffee"],["Los Mayses"],["Pérez de Mezquia"],["Halcón Viajes"],["La casa del bacalao"],["Cajamar"],["Sfera"],["Edificio Central de la Caja de Ahorrros de la Inmaculada"],["Visionlab"],["La Casa del Mapa"],["Carl's Jr."],["Rodilla"],["Starbucks"],["Banco Santander"],["McDonald's"],["Mango"],["Hotel Alfonso"],["principal restaurante"],["Ayuda en acción"],["La Bendita"],["Panishop"],["El Dorado"],["Banco Santander"],["Santander Work Café"],["Hotel Oriente"],["ONCE"],["Píkaro"],["Bimba y Lola"],["Larraz"],["Home Hive"],["Intimissimi Uomo"],["Abanca"],["Ecomputer"],["Olé Zurita"],["Juguettos"],["Loscos 1973"],["Women'secret"],["Tezenis"],["Reino de Aragón"],["Paquita Ors"],["Restaurante Los Fueros"],["Reija"],["Intimissimi"],["Bijou Brigitte"],["Bankinter"],["Sanci"],["La Esquinica del Coso"],["Jose Alfonso S.A."],["Calzedonia"],["ING"],["La Casa de las Carcasas"],["Palomeque"],["Barrau Cavero, Virginia"],["KIKO Milano"],["Perfecto"]];

// the stops of the tram, in the order of halts.py.
const halts = ["Adolfo Aznar", "Argualas", "Avenida de la Academia", "Campus Río Ebro", "Cantando bajo la lluvia", "Casablanca", "Clara Campoamor", "César Augusto", "Emperador Carlos V", "Fernando el Católico", "García Abril", "Gran Vía", "Juslibol", "La Chimenea", "La ventana indiscreta", "Legaz Lacambra", "León Felipe", "Los olvidados", "Los pájaros", "Margarita Xirgu", "Martínez Soria", "María Montessori", "Pablo Neruda", "Parque Goya", "Plaza Aragón", "Plaza de España", "Plaza de San Francisco", "Plaza del Pilar-Murallas", "Romareda", "Rosalía de Castro", "Un americano en París"];

function boards(from) {
  const plain = [["#1d2024", "#f2efe6"], ["#f1eee5", "#23262b"], ["#3a2a20", "#f0dfb8"], ["#1f3b33", "#f3ecd8"], ["#5a1d22", "#f6ead8"], ["#22324f", "#f1f1ec"]];
  const faces = ["700 %px 'Helvetica Neue', Arial, sans-serif", "600 %px Georgia, serif", "500 %px Futura, 'Century Gothic', Arial, sans-serif"];
  return canvasMap(2048, 2048, (ctx, w, h) => {
    const wide = w / 4, high = h / 20;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    shops.slice(from, from + 80).forEach(([name, board, ink], i) => {
      const x = (i % 4) * wide, y = Math.floor(i / 4) * high, own = plain[(i * 5 + name.length) % plain.length];
      ctx.fillStyle = board ?? own[0];
      ctx.fillRect(x, y, wide, high);
      ctx.fillStyle = ink ?? own[1];
      const face = board ? faces[0] : faces[(i + name.length) % 3];
      ctx.font = face.replace("%", 62);
      const size = Math.min(62, (62 * (wide - 44)) / ctx.measureText(name).width);
      ctx.font = face.replace("%", size);
      ctx.fillText(name, x + wide / 2, y + high / 2 + 2);
    });
  });
}

// the materials that landmarks.py paints with.
export function citySigns(material, rock) {
  const paint = (base, spots) => canvasMap(256, 256, (ctx, w, h) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = spots[i % spots.length];
      ctx.fillRect((i * 97) % w, (i * 57 + ((i * i) % 31)) % h, 2 + (i % 3), 1 + (i % 2));
    }
  });
  material.roadpaint = { map: paint("#dcdad2", ["#c3c0b6", "#e9e7df", "#a9a69c"]), roughness: 0.75 };

  // the rivers and their bridges, see river.py.
  material.pond = { color: 0x2c5a58, roughness: 0.16, metalness: 0.25, envMapIntensity: 1.2 };
  material.bank = { map: paint("#4d5330", ["#3f4728", "#5b5c38", "#363f22", "#6a6446", "#475029"]), roughness: 1 };
  // the land that nobody paved, see fields.py.
  material.crop = { map: paint("#625f3c", ["#6a6540", "#595a36", "#716a49", "#525431", "#665d3b"]), roughness: 1 };
  material.scrub = { map: paint("#6d6549", ["#5f5c3e", "#786f54", "#666043", "#565738", "#7d745b"]), roughness: 1 };
  material.earth = { map: paint("#7c6f58", ["#867963", "#71654f", "#81745d", "#6b604c", "#8c806a"]), roughness: 1 };
  material.quay = rock(0.27, 0.25, 0.21);
  material.oldstone = rock(0.38, 0.33, 0.25);
  material.whitestone = { color: 0xe4e3dc, roughness: 0.6 };
  material.iron = { color: 0x4d6a5a, metalness: 0.35, roughness: 0.55 };
  // the basilica, see pilar.py. each picture is one square of its wall or roof.
  const rows = (w, h, draw) => canvasMap(w, h, draw);
  const brick = rows(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#8d7c66";
    ctx.fillRect(0, 0, w, h);
    const tones = ["#9c8468", "#927a5e", "#a58d72", "#8a7257", "#9b7f60", "#a99479"];
    for (let r = 0; r < 32; r++) for (let c = -1; c < 9; c++) {
      ctx.fillStyle = tones[(r * 7 + c * 5 + ((r * c) % 3) + 12) % tones.length];
      ctx.fillRect(c * 32 + (r % 2) * 16, r * 8, 31, 7);
    }
  });
  material.pilarBrick = { map: brick, roughness: 0.9 };
  material.pilarStone = rock(0.42, 0.355, 0.265);
  material.pilarGlass = { color: 0x232b33, metalness: 0.3, roughness: 0.25 };
  material.pilarDoor = { color: 0x4a3524, roughness: 0.7 };
  material.pilarSlate = {
    map: rows(128, 128, (ctx, w, h) => {
      ctx.fillStyle = "#4b5057";
      ctx.fillRect(0, 0, w, h);
      for (let r = 0; r < 12; r++) for (let c = -1; c < 9; c++) {
        ctx.fillStyle = ["#5c636c", "#666d76", "#535a63", "#6d737a"][(r * 3 + c * 5 + 8) % 4];
        ctx.fillRect(c * 16 + (r % 2) * 8, (r * h) / 12, 15, h / 12 - 1);
      }
    }), roughness: 0.62, metalness: 0.12,
  };
  material.pilarCopper = { color: 0x3b625a, metalness: 0.25, roughness: 0.55 };
  material.pilarRoof = {
    map: rows(128, 128, (ctx, w, h) => {
      for (let c = 0; c < 16; c++) {
        ctx.fillStyle = c % 2 ? "#93795a" : "#b59a78";
        ctx.fillRect((c * w) / 16, 0, w / 16, h);
      }
      ctx.fillStyle = "#8c714f55";
      for (let r = 0; r < 8; r++) ctx.fillRect(0, (r * h) / 8, w, 2);
    }), roughness: 0.85,
  };
  // zigzags of blue, white, yellow and green glazed tiles.
  material.pilarTiles = {
    map: rows(256, 256, (ctx, w, h) => {
      const tones = ["#2f5da8", "#e9e6d8", "#dcab35", "#e9e6d8", "#2e7d4c", "#e9e6d8", "#2f5da8", "#dcab35"], n = 16;
      for (let r = 0; r < 32; r++) for (let c = 0; c < n * 2; c++) {
        const rise = c < n ? c : 2 * n - c;
        ctx.fillStyle = tones[Math.floor((r + rise) / 4) % 8];
        ctx.fillRect((c * w) / (n * 2), (r * h) / 32, w / (n * 2) - 0.6, h / 32 - 0.6);
      }
    }), roughness: 0.32,
  };

  // the other landmarks, see sights.py.
  material.castle = { map: rows(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#a08a6c";
    ctx.fillRect(0, 0, w, h);
    const tones = ["#b39c7b", "#ab9272", "#bba586", "#a38a69", "#b69f80", "#c0ab8d"];
    for (let r = 0; r < 16; r++) for (let c = -1; c < 6; c++) {
      ctx.fillStyle = tones[(r * 7 + c * 5 + ((r * c) % 3) + 12) % 6];
      ctx.fillRect(c * 48 + (r % 2) * 24, r * 16, 46.5, 14.5);
    }
  }), roughness: 0.92 };
  // brick laid in rhombs with small glazed stars between, as on the wall of the parroquieta.
  material.mudejar = { map: rows(256, 256, (ctx, w, h) => {
    ctx.drawImage(brick.image, 0, 0);
    ctx.lineWidth = 7;
    ctx.strokeStyle = "#b0946f";
    for (let k = -4; k < 8; k++) {
      ctx.beginPath();
      ctx.moveTo(k * 64, 0); ctx.lineTo(k * 64 + 256, 256);
      ctx.moveTo(k * 64 + 256, 0); ctx.lineTo(k * 64, 256);
      ctx.stroke();
    }
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      ctx.fillStyle = ["#2f6d58", "#e4decb", "#33599a"][(r + c) % 3];
      ctx.fillRect(c * 64 + 26, r * 64 + 26, 12, 12);
    }
  }), roughness: 0.82 };
  material.sandstone = rock(0.5, 0.43, 0.33);
  // the museum of the forum: photos of its onyx and of its glass, see real/foro.py. they arrive a little later.
  const museum = canvasMap(1280, 2048, (ctx, w, h) => {
    ctx.fillStyle = "#a98263";
    ctx.fillRect(0, 0, w, 1408);
    ctx.fillStyle = "#24393d";
    ctx.fillRect(0, 1408, w, h - 1408);
  });
  const photo = new Image(), sheet = museum.image;
  photo.onload = () => {
    sheet.getContext("2d").drawImage(photo, 0, 0);
    museum.image = sheet;
    museum.needsUpdate = true;
  };
  photo.src = new URL("foro-museum.webp", import.meta.url).href;
  material.foroOnyx = { map: museum, emissiveMap: museum, emissive: 0xffd9b0, emissiveIntensity: 0.08, roughness: 0.3, envMapIntensity: 0.8 };
  material.foroGlass = { map: museum, metalness: 0.2, roughness: 0.12, envMapIntensity: 1.1 };
  material.foroFrame = { color: 0x55524d, metalness: 0.5, roughness: 0.5 };
  material.foroRoof = { color: 0x74777a, roughness: 0.9 };
  material.foroWater = { color: 0x7a9a89, roughness: 0.1, metalness: 0.1, envMapIntensity: 1.1 };
  material.travertine = { map: rows(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#c9bba4";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) {
      ctx.fillStyle = ["#d6cab5", "#b9a98f", "#c2b39a", "#ddd3c0", "#a8977c"][i % 5] + "88";
      ctx.fillRect((i * 97) % w, (i * 57 + ((i * i) % 31)) % h, 20 + ((i * 13) % 70), 1 + (i % 2));
    }
  }), roughness: 0.75 };
  material.skylight = { color: 0x8fa3ae, metalness: 0.35, roughness: 0.2 };
  material.bronze = { color: 0x3f4a3c, metalness: 0.7, roughness: 0.45 };
  material.lion = { color: 0x403d34, metalness: 0.45, roughness: 0.55 };
  // the little horse behind la lonja wears the photos of its scan, see real/caballito.py.
  const pony = canvasMap(1024, 1024, (ctx, w, h) => { ctx.fillStyle = "#5a4a34"; ctx.fillRect(0, 0, w, h); });
  const coat = new Image(), hide = pony.image;
  coat.onload = () => { hide.getContext("2d").drawImage(coat, 0, 0); pony.image = hide; pony.needsUpdate = true; };
  coat.src = new URL("caballito.webp", import.meta.url).href;
  material.caballito = { map: pony, metalness: 0.15, roughness: 0.5 };
  material.redstone = { color: 0x7c4a40, roughness: 0.5 };
  material.redcopper = { color: 0x7a3f33, metalness: 0.15, roughness: 0.6 };
  material.lampglass = { color: 0xf3ecd6, emissive: 0xffe2a8, emissiveIntensity: 0.25, roughness: 0.3 };
  material.playsand = { map: paint("#b99f78", ["#ad936c", "#c6ad86", "#a58a63", "#cbb592"]), roughness: 1 };
  material.playfloor = { map: paint("#3f4a4c", ["#364042", "#4a5658", "#2f3839"]), roughness: 0.95 };
  for (const [name, color] of [["Red", 0xc93a2e], ["Yellow", 0xe9b52c], ["Blue", 0x2c6fb5], ["Green", 0x3c8f4e]])
    material["play" + name.toLowerCase()] = { color, roughness: 0.42 };
  // old clay tiles, darker than those of the basilica.
  material.oldroof = { map: rows(128, 128, (ctx, w, h) => {
    for (let c = 0; c < 16; c++) {
      ctx.fillStyle = c % 2 ? "#6b4a36" : "#8f6a4d";
      ctx.fillRect((c * w) / 16, 0, w / 16, h);
    }
  }), roughness: 0.95 };
  // windows of shops: a door beside lit shelves and figures. four metres wide.
  material.shopglass = { map: rows(512, 330, (ctx, w, h) => {
    for (let k = 0; k < 4; k++) {
      const x = (k * w) / 4;
      const glow = ctx.createLinearGradient(0, 0, 0, h);
      glow.addColorStop(0, "#d9c49a");
      glow.addColorStop(0.5, "#8d7a5d");
      glow.addColorStop(1, "#40382e");
      ctx.fillStyle = glow;
      ctx.fillRect(x, 0, w / 4, h);
      const tones = ["#c8bfae", "#8f3f38", "#3f5f78", "#d8b25a", "#e9e4d8", "#5d6b4c"];
      if (k === 1) {
        ctx.fillStyle = "#1c2227";
        ctx.fillRect(x + 10, 30, w / 4 - 20, h);
        ctx.fillStyle = "#6b6252";
        ctx.fillRect(x + 20, 42, w / 4 - 40, h - 70);
        ctx.fillStyle = "#d8dadb";
        ctx.fillRect(x + 24, 160, 5, 60);
      } else if (k === 3) for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
        ctx.fillStyle = tones[(r * 5 + c * 7) % 6];
        ctx.fillRect(x + 8 + c * 19, 62 + r * 62, 15, 40 - ((r + c) % 3) * 8);
      } else for (let c = 0; c < 2; c++) {
        ctx.fillStyle = tones[(k + c * 2) % 6];
        ctx.fillRect(x + 22 + c * 52, 130, 30, 90);
        ctx.fillStyle = "#2c2a2a";
        ctx.fillRect(x + 26 + c * 52, 220, 22, 85);
        ctx.beginPath();
        ctx.arc(x + 37 + c * 52, 112, 12, 0, 7);
        ctx.fill();
      }
      ctx.fillStyle = "#17191c";
      ctx.fillRect(x, 0, 5, h);
    }
  }), roughness: 0.16, metalness: 0.1, envMapIntensity: 1.1 };
  // the square of the pilar, see foro.py.
  material.zudabrick = { map: rows(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#a18a6a";
    ctx.fillRect(0, 0, w, h);
    const tones = ["#b89c76", "#b0946e", "#c0a680", "#aa8d68", "#b79a73", "#c4ab87"];
    for (let r = 0; r < 32; r++) for (let c = -1; c < 9; c++) {
      ctx.fillStyle = tones[(r * 7 + c * 5 + ((r * c) % 3) + 12) % 6];
      ctx.fillRect(c * 32 + (r % 2) * 16, r * 8, 31, 7);
    }
  }), roughness: 0.92 };
  // plaza de europa, see europa.py. the picture of the obelisk is one side wide and seven metres high.
  material.obelisk = { map: canvasMap(512, 1024, (ctx, w, h) => {
    ctx.fillStyle = "#626467";
    ctx.fillRect(0, 0, w, h);
    const tones = ["#77797b", "#727477", "#7c7e80", "#6d6f72", "#797b7c", "#747678", "#808283"], rows = 12;
    for (let r = 0; r < rows; r++) for (let c = -1; c < 4; c++) {
      ctx.fillStyle = tones[(r * 5 + c * 3 + ((r * r + c) % 4) + 14) % tones.length];
      ctx.fillRect(c * w / 4 + (r % 2) * w / 8 + 1, r * h / rows + 1, w / 4 - 2, h / rows - 2);
    }
    ctx.strokeStyle = "rgba(225,226,226,.16)";
    for (let i = 0; i < 70; i++) {
      const x = (i * 137) % w, y = (i * 211) % h;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 20 + (i % 5) * 9, y + ((i * 7) % 30) - 15); ctx.stroke();
    }
  }), roughness: 0.55 };
  const slabs = (joint, tones) => canvasMap(256, 256, (ctx, w, h) => {
    ctx.fillStyle = joint;
    ctx.fillRect(0, 0, w, h);
    for (let r = 0; r < 4; r++) for (let c = -1; c < 4; c++) {
      ctx.fillStyle = tones[(r * 2 + ((c + 4) % 4) * 3 + r * ((c + 4) % 4)) % tones.length];
      ctx.fillRect(c * 64 + (r % 2) * 32 + 1, r * 64 + 1, 63, 63);
    }
  });
  material.calatorao = { map: slabs("#33363b", ["#474a50", "#4f5258", "#42454b", "#565960", "#4b4e55"]), roughness: 0.5 };
  material.europawhite = { map: slabs("#b1aea6", ["#c9c6be", "#cfccc5", "#c4c1b8", "#d3d0ca"]), roughness: 0.45 };
  material.europahedge = { map: paint("#33491f", ["#3f5828", "#293c19", "#496331", "#22330f"]), roughness: 1 };
  material.mastgrey = { map: paint("#8d9092", ["#959899", "#85888a", "#9b9d9e"]), roughness: 0.6 };
  // the port of vadorrey, see embarcadero.py.
  const joints = (base, spots, line, across, down) => canvasMap(256, 256, (ctx, w, h) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) {
      ctx.fillStyle = spots[i % spots.length];
      ctx.fillRect((i * 97) % w, (i * 57 + ((i * i) % 31)) % h, 3 + (i % 4), 2 + (i % 3));
    }
    ctx.fillStyle = line;
    for (let i = 0; i < across; i++) ctx.fillRect((i * w) / across, 0, 2, h);
    for (let i = 0; i < down; i++) ctx.fillRect(0, (i * h) / down, w, 2);
  });
  const letters = (text, w, h, font, ink) => canvasMap(w, h, (ctx) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = ink;
    ctx.font = font;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, w / 2, h / 2 + 4, w - 12);
  });
  material.portfloor = { map: joints("#aaa79e", ["#b2afa6", "#a29f96", "#b6b3aa", "#9d9a91"], "#86837b", 1, 1), roughness: 0.9 };
  material.portwall = { map: joints("#8f8e89", ["#969590", "#878681", "#9b9a95", "#83827d"], "#73726d", 1, 2), roughness: 0.9 };
  material.porttarmac = { map: paint("#5c5955", ["#625f5b", "#56534f", "#686560", "#504e4a"]), roughness: 0.95 };
  material.porttiles = { map: joints("#1d1f22", ["#212326", "#191b1e", "#25272a"], "#0c0d0e", 2, 4), roughness: 0.35 };
  material.portplank = { map: joints("#8b8477", ["#938c7f", "#827b6e", "#99927f"], "#5f594e", 1, 12), roughness: 0.85 };
  material.portglass = { map: joints("#4d6a74", ["#527079", "#48646e", "#56757f"], "#c3c7c8", 2, 1), metalness: 0.35, roughness: 0.12 };
  material.portdark = { color: 0x2b2e32, roughness: 0.6 };
  material.portsail = { map: joints("#e9e4d6", ["#ece7da", "#e5e0d1"], "#d2ccbc", 14, 0), roughness: 0.8 };
  material.portnet = { color: 0xbdbab2, roughness: 0.9 };
  material.portname = { map: letters("El Puerto", 1024, 224, "700 210px 'Arial Narrow', 'Helvetica Neue', Arial, sans-serif", "#aeb2b4"), alphaTest: 0.45, roughness: 0.4 };
  material.portline = { map: letters("TERRAZA LOUNGE · CLUB", 1024, 40, "600 36px 'Arial Narrow', Arial, sans-serif", "#c9cccd"), alphaTest: 0.4, roughness: 0.5 };
  material.portred = { color: 0x9c2f27, roughness: 0.45 };
  material.portblue = { color: 0x3f6fb0, roughness: 0.5 };
  material.portyellow = { color: 0xd9a81f, roughness: 0.45 };
  material.portgreen = { color: 0x3f8a4a, roughness: 0.45 };
  material.mastred = { color: 0x8a3a30, roughness: 0.55 };
  material.quetzal = { color: 0xb4b2aa, metalness: 0.75, roughness: 0.34 };
  material.goyastone = { map: paint("#6f5a4e", ["#7a6456", "#655146", "#806a5c", "#5d4a40"]), roughness: 0.5 };
  material.globe = { map: paint("#b9b2a2", ["#c4bdae", "#aea797", "#cbc5b6", "#a39c8d"]), roughness: 0.85 };
  material.hispwater = { color: 0x7fa9a4, metalness: 0.2, roughness: 0.08, envMapIntensity: 1.25 };
  material.hispfoam = { map: paint("#d8ecee", ["#eef8f8", "#b9dde2", "#ffffff", "#a5d2d9"]), roughness: 0.35 };
  material.corten = { map: paint("#4b2d26", ["#553229", "#432822", "#5c372d", "#3b231e"]), roughness: 0.8 };
  // the great sundial of vadorrey, see sundial.py.
  material.dialcorten = { map: paint("#74412c", ["#7d4930", "#693927", "#845036", "#5f3324"]), roughness: 0.8 };
  material.dialfloor = { map: joints("#c9c5b9", ["#cdc9be", "#c4c0b4", "#d1cdc2", "#bfbbaf"], "#b1ada1", 1, 1), roughness: 0.9 };
  material.dialinner = { map: joints("#d3d0c6", ["#d7d4ca", "#cecbc1", "#dbd8cf", "#c9c6bc"], "#bebbb0", 1, 1), roughness: 0.9 };
  material.dialgrey = { color: 0xa9a8a4, roughness: 0.85 };
  material.dialdark = { color: 0x888886, roughness: 0.85 };
  material.dialwood = { color: 0x43201a, roughness: 0.75 };
  material.dialsteel = { color: 0xd4d8db, metalness: 1, roughness: 0.07, envMapIntensity: 1.2 };
  material.dialbrass = { color: 0xc79a3a, metalness: 0.8, roughness: 0.3 };
  material.dialcity = { map: letters("Zaragoza", 512, 256, "700 118px Georgia, serif", "#4a2a22"), alphaTest: 0.4, roughness: 0.7 };
  material.dialbank = { map: letters("MULTICAJA", 512, 256, "700 92px Georgia, serif", "#4a2a22"), alphaTest: 0.4, roughness: 0.7 };
  // the stops of the tram, see halts.py.
  material.haltsteel = { color: 0x33373b, metalness: 0.4, roughness: 0.45 };
  material.haltglass = { color: 0x8fb0b5, metalness: 0.3, roughness: 0.08, transparent: true, opacity: 0.32, depthWrite: false };
  material.haltwood = { color: 0x8a6a48, roughness: 0.7 };
  material.haltred = { color: 0xb5242a, roughness: 0.4 };
  material.haltedge = { map: paint("#d9d5c8", ["#cfcabb", "#e3dfd3", "#c4bfb0"]), roughness: 0.85 };
  material.haltnames = { map: rows(2048, 1024, (ctx, w, h) => {
    ctx.fillStyle = "#33373b";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#f4f4f0";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    halts.forEach((name, i) => {
      const text = name.toUpperCase();
      ctx.font = "600 46px Arial, sans-serif";
      ctx.font = `600 ${Math.min(46, (46 * 960) / ctx.measureText(text).width)}px Arial, sans-serif`;
      ctx.fillText(text, ((i % 2) + 0.5) * (w / 2), (Math.floor(i / 2) + 0.5) * (h / 16) + 2);
    });
  }), roughness: 0.5 };
  // painted scenes: sky, hills, a sun and a flower.
  material.haltart = { map: rows(1024, 448, (ctx, w, h) => {
    [["#58b7d6", "#f3e9c6", "#d9772f"], ["#e8b23a", "#c4442f", "#2f4a6b"], ["#3a7f73", "#e9d9a8", "#b8452f"], ["#6a4c8c", "#f0a24b", "#24465c"]].forEach(([sky, sun, land], k) => {
      const x = (k * w) / 4, s = w / 4;
      ctx.save();
      ctx.beginPath(); ctx.rect(x, 0, s, h); ctx.clip();
      ctx.fillStyle = sky; ctx.fillRect(x, 0, s, h);
      ctx.fillStyle = sun; ctx.beginPath(); ctx.arc(x + s * (0.3 + 0.13 * k), 110, 52, 0, 7); ctx.fill();
      ctx.fillStyle = land; ctx.beginPath(); ctx.ellipse(x + s * 0.3, h, s * 0.8, 150, 0, 0, 7); ctx.fill();
      ctx.fillStyle = "#ffffffcc"; ctx.beginPath(); ctx.ellipse(x + s * 0.95, h, s * 0.6, 95, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = "#1d2a2a"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(x + s * 0.6, h); ctx.quadraticCurveTo(x + s * 0.5, 320, x + s * 0.66, 230); ctx.stroke();
      ctx.fillStyle = "#f6d34a"; ctx.beginPath(); ctx.arc(x + s * 0.66, 225, 22, 0, 7); ctx.fill();
      ctx.restore();
    });
  }), roughness: 0.55 };
  // the names of all other shops, see shopfronts.py.
  material.shopletters = { map: shopLetters(), alphaTest: 0.4, roughness: 0.5 };
  material.shopwindow = { map: shopWindows(), roughness: 0.22, metalness: 0.15 };
  material.shutter = { map: rows(64, 256, (ctx, w, h) => {
    for (let y = 0; y < h; y += 8) {
      ctx.fillStyle = "#8b8d8c"; ctx.fillRect(0, y, w, 8);
      ctx.fillStyle = "#a5a7a5"; ctx.fillRect(0, y + 1, w, 3);
      ctx.fillStyle = "#686a69"; ctx.fillRect(0, y + 6, w, 2);
    }
  }), metalness: 0.2, roughness: 0.6 };
  material.shopnamesA = { map: boards(0), roughness: 0.5 };
  material.shopnamesB = { map: boards(80), roughness: 0.5 };
  // gran casa, the world trade center, the university and the cafés, see campus.py. a wall picture is one bay of one floor.
  const front = (w, h, base, draw) => canvasMap(w, h, (ctx) => { ctx.fillStyle = base; ctx.fillRect(0, 0, w, h); draw(ctx, w, h); });
  const pane = (ctx, x, y, w, h, frame = "#d9d6cc", bars = 2) => {
    ctx.fillStyle = frame; ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
    const glass = ctx.createLinearGradient(x, y, x + w * 0.4, y + h);
    glass.addColorStop(0, "#5f7486"); glass.addColorStop(0.45, "#2b3844"); glass.addColorStop(1, "#1c252d");
    ctx.fillStyle = glass; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = frame;
    for (let i = 1; i < bars; i++) ctx.fillRect(x + (w * i) / bars - 2, y, 4, h);
    ctx.fillStyle = "#00000055"; ctx.fillRect(x, y, w, 6);
  };
  const bricks = (ctx, w, h, tones) => {
    for (let r = 0; r < h / 8; r++) for (let c = -1; c < w / 26 + 1; c++) {
      ctx.fillStyle = tones[(r * 7 + c * 5 + ((r * c) % 3) + 24) % tones.length];
      ctx.fillRect(c * 26 + (r % 2) * 13, r * 8, 25, 7);
    }
  };
  const ochre = ["#b08a58", "#a9824f", "#b89363", "#a47c4b", "#b38e5e"], reddish = ["#a8694a", "#9d6043", "#b27455", "#97593d", "#ab6e50"];
  material.uniBrickPlain = { map: front(256, 256, "#8f7a5c", (c, w, h) => bricks(c, w, h, ochre)), roughness: 0.9 };
  material.uniBrick = { map: front(256, 320, "#8f7a5c", (c, w, h) => {
    bricks(c, w, h, ochre);
    c.fillStyle = "#cdbd9c"; c.fillRect(66, 62, 124, 178); c.fillRect(58, 236, 140, 14); c.fillRect(0, 306, w, 14);
    pane(c, 80, 76, 96, 150);
  }), roughness: 0.85 };
  material.uniBrickBand = { map: front(256, 272, "#8f7a5c", (c, w, h) => {
    bricks(c, w, h, ochre);
    c.fillStyle = "#c9b48c"; c.fillRect(0, 0, 14, h); c.fillRect(w - 14, 0, 14, h);
    pane(c, 40, 70, 176, 112, "#e6e4dc", 3);
    c.fillStyle = "#dcd9cf"; c.fillRect(40, 70, 58, 44);
  }), roughness: 0.85 };
  material.uniPalace = { map: front(256, 384, "#8a5a42", (c, w, h) => {
    bricks(c, w, h, reddish);
    c.fillStyle = "#cbb796"; c.fillRect(0, 0, w, 16); c.fillRect(0, 26, w, 6);
    c.beginPath(); c.arc(128, 150, 66, Math.PI, 0); c.lineTo(194, 318); c.lineTo(62, 318); c.fill();
    c.fillStyle = "#26303a"; c.beginPath(); c.arc(128, 150, 50, Math.PI, 0); c.lineTo(178, 306); c.lineTo(78, 306); c.fill();
    c.fillStyle = "#e2dccd"; c.fillRect(125, 100, 6, 206); c.fillRect(78, 150, 100, 6); c.fillRect(78, 228, 100, 5);
    c.fillStyle = "#cbb796"; c.fillRect(52, 312, 152, 14);
  }), roughness: 0.85 };
  const grain = (c, w, h, dark) => { for (let i = 0; i < 700; i++) { c.fillStyle = dark; c.fillRect((i * 83) % w, (i * 47 + ((i * i) % 29)) % h, 2 + (i % 5), 1); } };
  material.uniConcretePlain = { map: front(256, 256, "#a9a69d", (c, w, h) => { grain(c, w, h, "#8f8c8433"); c.fillStyle = "#8d8a82"; c.fillRect(0, 0, w, 2); c.fillRect(0, 0, 2, h); }), roughness: 0.9 };
  material.uniConcrete = { map: front(256, 224, "#b0ada3", (c, w, h) => {
    grain(c, w, h, "#8f8c8433");
    c.fillStyle = "#96938a"; c.fillRect(0, 0, w, 16); c.fillStyle = "#c4c1b7"; c.fillRect(0, 16, 16, h);
    pane(c, 26, 56, 214, 96, "#5b5f61", 4);
  }), roughness: 0.8 };
  material.uniWhite = { map: front(256, 232, "#dfddd5", (c, w, h) => {
    c.fillStyle = "#c2c0b8"; c.fillRect(0, 0, w, 3); c.fillRect(0, 0, 2, h); c.fillRect(0, 176, w, 2);
    pane(c, 0, 60, w, 92, "#74797c", 4);
  }), roughness: 0.6 };
  const ribs = (c, x, y, w, h, light, dark) => { for (let i = 0; i < h; i += 5) { c.fillStyle = i % 10 ? light : dark; c.fillRect(x, y + i, w, 5); } };
  material.uniAdaPlain = { map: front(256, 256, "#d8cda9", (c, w, h) => ribs(c, 0, 0, w, h, "#d9cfac", "#c8bd97")), roughness: 0.65 };
  material.uniAda = { map: front(384, 250, "#d8cda9", (c, w, h) => {
    ribs(c, 0, 0, w, h, "#d9cfac", "#c8bd97");
    pane(c, 34, 92, w - 60, 92, "#8a8676", 5);
    c.fillStyle = "#e3dcc4"; c.fillRect(0, 0, 16, h); c.fillRect(0, 0, w, 16);
    c.fillStyle = "#a79f86"; c.fillRect(16, 16, 4, h); c.fillRect(0, 16, w, 4);
  }), roughness: 0.65 };
  material.uniMetal = { map: front(256, 250, "#9ea2a2", (c, w, h) => {
    ribs(c, 0, 0, w, h, "#a7abab", "#8d9292");
    pane(c, 18, 70, w - 26, 104, "#5c6163", 3);
    ribs(c, 18, 70, w - 26, 34, "#b5b8b7", "#8b8f8f");
    c.fillStyle = "#c2beb2"; c.fillRect(0, 0, 14, h); c.fillRect(0, 0, w, 18);
  }), roughness: 0.6, metalness: 0.15 };
  material.uniSteelPlain = { map: front(256, 256, "#aab0b5", (c, w, h) => ribs(c, 0, 0, w, h, "#b4babf", "#949ba1")), roughness: 0.45, metalness: 0.45 };
  material.uniSteel = { map: front(512, 224, "#aab0b5", (c, w, h) => { ribs(c, 0, 0, w, h, "#b4babf", "#949ba1"); pane(c, 60, 78, 330, 62, "#33393e", 6); }), roughness: 0.45, metalness: 0.4 };
  material.uniRaw = { map: front(448, 250, "#b9b6ab", (c, w, h) => {
    grain(c, w, h, "#96938a33"); c.fillStyle = "#a19e94"; c.fillRect(0, 0, w, 2); c.fillRect(w / 2, 0, 2, h);
    pane(c, 26, 70, 30, 40, "#7b7970", 1); pane(c, 78, 70, 30, 40, "#7b7970", 1); pane(c, 150, 60, 44, 100, "#4a4b49", 1); pane(c, 226, 78, 200, 62, "#3a3d3f", 5);
  }), roughness: 0.85 };
  material.uniGravel = { map: paint("#9a978e", ["#8b887f", "#aaa79d", "#827f77", "#a19e95"]), roughness: 1 };
  // the old town, see casco.py. a wall picture is one bay wide and as high as the house, with its floors where the street photos have them.
  const wash = (ctx, w, h, base) => { ctx.fillStyle = base; ctx.fillRect(0, 0, w, h); let r = 7; const next = () => (r = (r * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 2600; i++) { ctx.fillStyle = i % 2 ? "#00000009" : "#ffffff0b"; ctx.fillRect(next() * w, next() * h, 1 + next() * 5, 1 + next() * 5); } };
  const tawny = ["#a08a6c", "#998264", "#a79173", "#937c5f", "#a38d6f"], dusky = ["#8a7058", "#816850", "#927861", "#7b634c"];
  // y counts metres up from the street on a wall of so many metres.
  const facade = (wide, tall, skin, draw, rough = 0.88) => ({ map: canvasMap(256, 1024, (ctx, w, h) => {
    typeof skin === "string" ? wash(ctx, w, h, skin) : (ctx.fillStyle = "#93826a", ctx.fillRect(0, 0, w, h), bricks(ctx, w, h, skin));
    const sx = w / wide, sy = h / tall;
    const box = (fill, x, y, a, b) => { ctx.fillStyle = fill; ctx.fillRect((wide / 2 + x - a / 2) * sx, h - (y + b) * sy, a * sx, b * sy); };
    const arch = (fill, x, y, a, b) => { ctx.fillStyle = fill; ctx.beginPath(); const c = (wide / 2 + x) * sx, r = a / 2, top = h - (y + b - r) * sy; ctx.ellipse(c, top, r * sx, r * sy, 0, Math.PI, 0); ctx.lineTo(c + r * sx, h - y * sy); ctx.lineTo(c - r * sx, h - y * sy); ctx.fill(); };
    const glass = (x, y, a, b, frame = "#5b4a38") => { box(frame, x, y, a, b); for (const k of [-1, 1]) for (let i = 0; i < 3; i++) box(["#27323b", "#33424d", "#3d4e5a"][i], x + k * a * 0.235, y + 0.1 + (i * (b - 0.2)) / 3, a * 0.4, (b - 0.2) / 3 - 0.08); };
    const shutters = (x, y, a, b, tint) => { box("#3b3a36", x, y, a, b); for (const k of [-1, 1]) box(tint, x + (k * a) / 4, y + 0.06, a / 2 - 0.05, b - 0.12); for (let i = 0.2; i < b - 0.1; i += 0.16) box("#00000030", x, y + i, a, 0.05); };
    const balcony = (x, y, a) => { box("#b5aa94", x, y - 0.18, a, 0.2); for (let i = -a / 2; i <= a / 2; i += 0.17) box("#16181a", x + i, y, 0.05, 1); box("#16181a", x, y + 1, a, 0.07); };
    const grille = (x, y, a, b) => { box("#191d20", x, y, a, b); for (let i = -a / 2; i <= a / 2; i += 0.22) box("#53504a", x + i, y, 0.05, b); for (let i = 0; i <= b; i += 0.3) box("#53504a", x, y + i, a, 0.05); };
    draw({ box, arch, glass, shutters, balcony, grille, wide, tall });
  }), roughness: rough });
  // the brick palaces of the sixteenth century: a row of small arches under a deep eave.
  const palazzo = (gallery) => ({ box, arch, glass, balcony, grille, wide, tall }) => {
    box("#a39a88", 0, 0, wide, 1.1); grille(0, 1.7, 1.2, 1.5);
    box("#b7a788", 0, 5.6, 1.9, 3.2); glass(0, 5.7, 1.45, 2.9); balcony(0, 5.7, 2.3);
    glass(0, 10.2, 1.1, 1.6);
    box("#7d6446", 0, 13.0, wide, 0.25);
    for (let i = 0; i < gallery; i++) { const x = ((i + 0.5) / gallery - 0.5) * wide; arch("#bda17a", x, 13.6, wide / gallery - 0.25, 2.5); arch("#22201d", x, 13.7, wide / gallery - 0.62, 2.15); }
    box("#5d4430", 0, tall - 0.5, wide, 0.5); for (let i = -wide / 2; i < wide / 2; i += 0.5) box("#33241a", i, tall - 0.75, 0.22, 0.45);
  };
  material.cascoPalace = facade(4.4, 17, tawny, palazzo(3));
  material.cascoArgillo = facade(4.4, 17, "#c7ab78", palazzo(3));
  // the ochre front of sástago, with its line of windows under the roof.
  material.cascoSastago = facade(3.6, 17, "#bb9a6b", ({ box, arch, glass, shutters, balcony, wide, tall }) => {
    box("#b3a68e", 0, 0, wide, 0.9); glass(0, 1.2, 1.7, 3.0); box("#b3a68e", 0, 5.0, wide, 0.25);
    shutters(0, 6.6, 1.7, 3.6, "#8a6b48"); balcony(0, 6.5, 2.3); glass(0, 11.6, 1.0, 1.2);
    for (const x of [-1.2, 0, 1.2]) { arch("#d8c39a", x, 14.0, 1.05, 1.9); arch("#22282c", x, 14.1, 0.8, 1.65); }
    box("#5d4430", 0, tall - 0.5, wide, 0.5);
  });
  // the yellow and white front of sobradiel.
  material.cascoSobradiel = facade(3.9, 16, "#cfac5c", ({ box, glass, balcony, wide, tall }) => {
    box("#d9d2c0", 0, 0, wide, 1.2); box("#e6e0d0", 0, 1.5, 1.7, 2.0); glass(0, 1.7, 1.2, 1.6, "#e9e4d6"); box("#e6e0d0", 0, 4.6, wide, 0.3);
    box("#e6e0d0", 0, 5.9, 2.0, 4.0); box("#e6e0d0", 0, 9.9, 2.4, 0.35); glass(0, 6.1, 1.35, 3.2, "#e9e4d6"); balcony(0, 6.0, 2.3);
    box("#e6e0d0", 0, 11.8, 1.8, 2.3); glass(0, 12.0, 1.3, 1.8, "#e9e4d6"); box("#e6e0d0", 0, tall - 0.7, wide, 0.5); box("#5d4430", 0, tall - 0.25, wide, 0.25);
  });
  material.cascoPalafox = facade(4.2, 17, "#a9654f", ({ box, glass, balcony, grille, wide, tall }) => {
    box("#8d7d6a", 0, 0, wide, 1.6); grille(0, 2.2, 1.6, 2.2); glass(0, 7.0, 1.6, 3.4, "#6d6a62"); balcony(0, 6.9, 2.2); glass(0, 12.6, 1.4, 1.5, "#6d6a62"); box("#5d4430", 0, tall - 0.4, wide, 0.4);
  });
  // capitanía, the museum: cream plaster, stone round the windows.
  material.cascoCream = facade(4.0, 16, "#d9c9a2", ({ box, shutters, glass, wide, tall }) => {
    for (let y = 0.2; y < 4.6; y += 0.75) box("#b9a985", 0, y, wide, 0.07);
    box("#eadfc3", 0, 1.3, 1.7, 2.7); glass(0, 1.4, 1.2, 2.4); box("#eadfc3", 0, 4.9, wide, 0.4);
    box("#eadfc3", 0, 6.3, 1.9, 3.5); box("#eadfc3", 0, 9.9, 2.3, 0.35); shutters(0, 6.4, 1.3, 3.1, "#94694f");
    box("#eadfc3", 0, 11.6, wide, 0.25); shutters(0, 12.3, 1.2, 1.7, "#94694f"); box("#eadfc3", 0, tall - 0.9, wide, 0.5); box("#6d5a45", 0, tall - 0.3, wide, 0.3);
  });
  // the casino mercantil and the houses of its time: grey stone, balconies, tall windows between flat pillars.
  material.cascoStone = facade(3.8, 20, "#b8ab95", ({ box, arch, glass, balcony, wide, tall }) => {
    for (const k of [-1, 1]) box("#c8bca7", (k * wide) / 2, 5, 0.9, tall - 7);
    arch("#8f8471", 0, 0.2, 2.6, 4.2); arch("#20262a", 0, 0.2, 2.2, 3.9); box("#cdc2ae", 0, 4.8, wide, 0.4);
    for (const y of [5.9, 10.6]) { box("#cdc2ae", 0, y, 1.9, 3.5); glass(0, y + 0.1, 1.4, 3.0, "#ddd5c4"); balcony(0, y, 2.3); }
    glass(0, 15.3, 1.3, 1.9, "#ddd5c4"); box("#cdc2ae", 0, tall - 1.9, wide, 0.5); box("#a59a85", 0, tall - 0.3, wide, 0.3);
  });
  material.cascoTheatre = facade(3.8, 15, "#8d8173", ({ box, glass, wide, tall }) => {
    for (const k of [-1, 1]) box("#9b8f80", (k * wide) / 2, 4.6, 0.8, 6.4);
    box("#a79b8b", 0, 4.3, wide, 0.35); glass(0, 0.3, 2.2, 3.2, "#d9c08a"); box("#a79b8b", 0, 5.4, 1.8, 3.6); glass(0, 5.6, 1.3, 3.0, "#d9d0bd");
    box("#a79b8b", 0, 11, wide, 0.4); glass(0, 11.9, 1.2, 1.4, "#d9d0bd"); box("#a79b8b", 0, tall - 0.5, wide, 0.5);
  });
  // the post office of 1926: an arcade and brick as in the old towers.
  material.cascoPost = facade(4.3, 20, dusky, ({ box, arch, glass, balcony, wide, tall }) => {
    box("#a99c86", 0, 0, wide, 0.8); arch("#a88d68", 0, 0.8, 3.7, 4.6); arch("#1d2124", 0, 0.8, 2.9, 4.1); box("#a99c86", 0, 5.7, wide, 0.3);
    for (const x of [-0.75, 0.75]) { glass(x, 6.4, 1.05, 2.5, "#cbbfa8"); arch("#a88d68", x, 10.8, 1.3, 2.7); arch("#232a30", x, 10.9, 0.95, 2.35); arch("#a88d68", x, 15.0, 1.2, 2.1); arch("#232a30", x, 15.1, 0.85, 1.75); }
    balcony(0, 6.3, 3.0); for (let i = -4; i < 5; i++) { box(i % 2 ? "#3f7a63" : "#d5caa9", i * 0.48, 14.0, 0.3, 0.3); box(i % 2 ? "#33599a" : "#3f7a63", i * 0.48, 9.8, 0.3, 0.3); } box("#6d553f", 0, tall - 0.8, wide, 0.8);
  });
  // churches and convents of plain brick.
  material.cascoChurch = facade(6.2, 15, tawny, ({ box, arch, wide, tall }) => {
    box("#a39a88", 0, 0, wide, 1.0); for (const k of [-1, 1]) box("#9c7a50", (k * wide) / 2, 1.0, 1.1, tall - 2.2);
    arch("#c0a47c", 0, 8.0, 1.7, 3.9); arch("#2a3034", 0, 8.2, 1.15, 3.4); box("#c0a47c", 0, tall - 1.1, wide, 0.25); for (let i = -wide / 2; i < wide / 2; i += 0.44) box("#7c5f3f", i, tall - 0.8, 0.22, 0.4); box("#c0a47c", 0, tall - 0.4, wide, 0.4);
  });
  material.cascoMudejar = facade(5.6, 15, tawny, ({ box, arch, wide, tall }) => {
    box("#a39a88", 0, 0, wide, 0.9);
    for (const y of [8.6, 9.3, 10.0, 10.7]) for (let i = 0; i < 8; i++) { const x = (i / 8 - 0.5) * wide + 0.35; box("#7a5c3b", x + ((y * 10) % 2 ? 0.35 : 0), y, 0.3, 0.34); box("#c2a67e", x + 0.35, y, 0.24, 0.6); }
    for (let i = 0; i < 8; i++) box(["#2f6d58", "#e4decb", "#33599a"][i % 3], (i / 8 - 0.5) * wide + 0.35, 11.6, 0.4, 0.4);
    arch("#c0a47c", 0, 3.6, 1.5, 4.2); arch("#2a3034", 0, 3.8, 1.0, 3.6); box("#c0a47c", 0, 12.4, wide, 0.25); for (let i = -wide / 2; i < wide / 2; i += 0.44) box("#7c5f3f", i, tall - 1.0, 0.22, 0.6); box("#c0a47c", 0, tall - 0.4, wide, 0.4);
  });
  material.cascoConvent = facade(4.4, 15, tawny, ({ box, glass, grille, wide, tall }) => {
    box("#a39a88", 0, 0, wide, 0.9); grille(0, 1.9, 1.1, 1.5); box("#c0a47c", 0, 5.0, wide, 0.2); glass(0, 6.4, 1.2, 1.9); glass(0, 10.8, 1.1, 1.6); box("#c0a47c", 0, tall - 0.9, wide, 0.2); box("#5d4430", 0, tall - 0.35, wide, 0.35);
  });
  // the dark front of san cayetano.
  material.cascoDark = facade(5.4, 16, "#6f6255", ({ box, arch, wide, tall }) => {
    for (const k of [-1, 1]) { box("#7d6f60", (k * wide) / 2, 0.5, 1.2, 7.0); box("#7d6f60", (k * wide) / 2, 8.6, 1.1, 5.6); }
    box("#8a7c6c", 0, 7.7, wide, 0.7); box("#8a7c6c", 0, 14.5, wide, 0.7); arch("#8a7c6c", 0, 2.2, 1.9, 3.8); arch("#3a332d", 0, 2.5, 1.2, 3.1); box("#8a7c6c", 0, 9.4, 2.0, 3.6); box("#2c2926", 0, 9.8, 1.3, 2.7);
  });
  // the tower of the magdalena, its whole height in one picture: rhombs, stars of glazed tile, pairs of arches.
  const tileband = (box, y, wide) => { for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++) box(["#2f6d58", "#e4decb", "#33599a", "#a9875c"][(i + j * 2) % 4], ((i + 0.5) / 12 - 0.5) * wide, y + j * 0.42, 0.36, 0.36); };
  const lozenges = (box, y, high, wide) => { for (let r = 0; r * 0.42 < high; r++) for (let i = 0; i < 6; i++) { const k = r % 6, d = (k < 3 ? k : 6 - k) * 0.17; for (const s of [-1, 1]) box("#c9ad82", ((i + 0.5) / 6 - 0.5) * wide + s * d, y + r * 0.42, 0.18, 0.44); } };
  const belfry = (wide, tall, rows) => facade(wide, tall, tawny, ({ box, arch }) => {
    box("#a39a88", 0, 0, wide, 1.6);
    for (const [kind, y, high] of rows) {
      if (kind === "tile") tileband(box, y, wide); else if (kind === "rhomb") lozenges(box, y, high, wide);
      else for (const x of [-wide * 0.2, wide * 0.2]) { arch("#c9ad82", x, y, wide * 0.3, high); for (const e of [-1, 1]) arch("#1d1a17", x + e * wide * 0.065, y + 0.3, wide * 0.105, high - 0.8); }
      box("#c9ad82", 0, y - 0.35, wide, 0.2);
    }
    box("#c9ad82", 0, tall - 0.6, wide, 0.6);
  });
  material.cascoTower = belfry(7.2, 42, [["rhomb", 14, 4], ["tile", 18.8], ["rhomb", 20.6, 3.4], ["tile", 24.6], ["arch", 26.4, 5.2], ["tile", 32.4], ["arch", 34.4, 4.4], ["tile", 39.6]]);
  material.cascoTowerB = belfry(4.4, 34, [["rhomb", 9, 5], ["tile", 14.6], ["rhomb", 16.4, 3.4], ["arch", 20.6, 4.0], ["tile", 25.4], ["arch", 27.2, 4.0], ["tile", 32]]);
  material.cascoPlaster = { map: rows(256, 256, (ctx, w, h) => wash(ctx, w, h, "#d9c9a2")), roughness: 0.92 };
  material.cascoGrey = { map: rows(256, 256, (ctx, w, h) => wash(ctx, w, h, "#8d8173")), roughness: 0.92 };
  material.cascoRed = { map: rows(256, 256, (ctx, w, h) => wash(ctx, w, h, "#a9654f")), roughness: 0.92 };
  material.cascoOchre = { map: rows(256, 256, (ctx, w, h) => wash(ctx, w, h, "#c0a06e")), roughness: 0.92 };
  material.cascoBrick = { map: rows(256, 256, (ctx, w, h) => { ctx.fillStyle = "#93826a"; ctx.fillRect(0, 0, w, h); bricks(ctx, w, h, tawny); }), roughness: 0.92 };
  // the central market: pale stone, blue-green iron and glass.
  material.marketstone = { map: paint("#cbc2b0", ["#d5cdbc", "#bfb5a2", "#ddd6c7", "#b8ae9b"]), roughness: 0.85 };
  material.marketglass = { color: 0x7f99a0, metalness: 0.35, roughness: 0.15 };
  material.mallMetal = { map: front(256, 256, "#83888b", (c, w, h) => ribs(c, 0, 0, w, h, "#8a8f92", "#777c80")), roughness: 0.6, metalness: 0.25 };
  material.mallRoof = { map: front(128, 128, "#6f9490", (c, w, h) => { for (let x = 0; x < w; x += 16) { c.fillStyle = "#5e817e"; c.fillRect(x, 0, 2, h); } }), roughness: 0.55, metalness: 0.2 };
  material.mallGlass = { map: front(256, 256, "#2d5f95", (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#5f95c4"); g.addColorStop(0.5, "#2f6298"); g.addColorStop(1, "#224d7c");
    c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = "#16283a"; c.fillRect(0, 0, w, 6); c.fillRect(0, 0, 6, h); c.fillRect(w / 2 - 2, 0, 4, h);
  }), roughness: 0.12, metalness: 0.55, envMapIntensity: 1.4 };
  // the towers: stone at both corners, bands of blue glass between them. one picture is a whole side, one floor high.
  material.towerFace = { map: front(1024, 128, "#cfc3ab", (c, w, h) => {
    for (let x = 0; x < w; x += 40) { c.fillStyle = "#b9ad95"; c.fillRect(x, 0, 1, h); } c.fillStyle = "#b9ad95"; c.fillRect(0, 0, w, 2); c.fillRect(0, 64, w, 1);
    for (const x of [48, w - 108]) pane(c, x, 34, 60, 58, "#8f8878", 2);
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#6e9fca"); g.addColorStop(1, "#2c5c8f");
    c.fillStyle = g; c.fillRect(160, 0, w - 320, h);
    c.fillStyle = "#d8cfba"; c.fillRect(160, 100, w - 320, 28); for (let x = 160; x <= w - 160; x += 44) { c.fillStyle = x % 176 ? "#33495e" : "#d8cfba"; c.fillRect(x - 2, 0, x % 176 ? 3 : 7, h); }
  }), roughness: 0.28, metalness: 0.25, envMapIntensity: 1.2 };
  material.towerSide = { map: front(256, 320, "#cfc3ab", (c, w, h) => { c.fillStyle = "#b9ad95"; for (let y = 0; y < h; y += 80) c.fillRect(0, y, w, 2); c.fillRect(0, 0, 2, h); c.fillRect(128, 0, 1, h); pane(c, 58, 96, 140, 130, "#7f7a6c", 2); }), roughness: 0.6 };
  material.towerStone = { map: front(256, 256, "#cfc3ab", (c, w, h) => { c.fillStyle = "#b9ad95"; for (let k = 0; k < 256; k += 64) { c.fillRect(0, k, w, 2); c.fillRect(k, 0, 2, h); } }), roughness: 0.65 };
  // their names, one below the other.
  const names = [
    ["GranCasa", "#eef1f2", "#4a5157", "italic 700"], ["WORLD TRADE CENTER ZARAGOZA", "#23303c", "#f1f1ec", "600"], ["FACULTAD DE DERECHO", "#c9b896", "#3b3a34", "600"], ["FACULTAD DE VETERINARIA", "#c9b896", "#3b3a34", "600"],
    ["EDIFICIO ADA BYRON", "#d8cda9", "#55513f", "600"], ["EDIFICIO TORRES QUEVEDO", "#a7abab", "#2e3335", "600"], ["EDIFICIO AGUSTÍN DE BETANCOURT", "#8c3b2c", "#f2ece4", "600"], ["FACULTAD DE FILOSOFÍA Y LETRAS", "#c9b896", "#3b3a34", "600"],
    ["PARANINFO", "#cbb796", "#4a3526", "600"], ["FACULTAD DE CIENCIAS", "#c9b896", "#3b3a34", "600"], ["FACULTAD DE EDUCACIÓN", "#b9b6ab", "#2f3030", "600"], ["FACULTAD DE MEDICINA", "#c9b896", "#3b3a34", "600"], ["EDIFICIO TROVADOR", "#cfc3ab", "#2f3438", "600"],
  ];
  material.placenames = { map: canvasMap(1024, 2048, (c, w) => names.forEach(([text, back, ink, weight], i) => {
    c.fillStyle = back; c.fillRect(0, i * 128, w, 128);
    c.fillStyle = ink; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${weight} ${i ? 62 : 104}px ${i ? "Georgia, serif" : "Helvetica, Arial, sans-serif"}`;
    c.fillText(text, w / 2, i * 128 + 68, w - 60);
  })), roughness: 0.5 };
  // the cafés: wall colour, door and frames, name, line below it.
  const cafes = [
    ["#e9d9cf", "#8a5a4f", "Cozy Chic", "café · brunch", "italic 600 74px Georgia, serif"], ["#24406b", "#d9b45c", "Le Petit Croissant", "boulangerie · café", "italic 600 66px Georgia, serif"],
    ["#dfe5d3", "#3f5a43", "La Cocina de Keyla", "brunch · cocina casera", "600 62px Georgia, serif"], ["#26221f", "#c08a4e", "San Jorge", "coffee · Justicia café y pasteles", "600 76px Georgia, serif"],
  ];
  material.cafes = { map: canvasMap(2048, 1024, (c) => cafes.forEach(([back, trim, title, line, font], i) => {
    const x = (i % 2) * 1024, y = Math.floor(i / 2) * 512, dark = i === 1 || i === 3;
    c.save(); c.translate(x, y);
    c.fillStyle = back; c.fillRect(0, 0, 1024, 512);
    c.fillStyle = trim; c.fillRect(0, 118, 1024, 5); c.fillRect(0, 0, 1024, 6);
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = dark ? "#f3e6cd" : trim; c.font = font; c.fillText(title, 512, 52);
    c.font = "26px Helvetica, Arial, sans-serif"; c.fillText(line, 512, 101);
    const inside = (a, w, door) => {
      c.fillStyle = trim; c.fillRect(a - 9, 135, w + 18, door ? 377 : 303);
      const g = c.createLinearGradient(0, 140, 0, 500); g.addColorStop(0, "#ffd89a"); g.addColorStop(0.5, "#b87a45"); g.addColorStop(1, "#4b3020");
      c.fillStyle = g; c.fillRect(a, 144, w, door ? 360 : 285);
      for (let k = 40; k < w - 20; k += 86) { c.fillStyle = "#2a1c12"; c.fillRect(a + k, 144, 2, 46); c.fillStyle = "#fff3cf"; c.beginPath(); c.arc(a + k + 1, 198, 13, 0, 7); c.fill(); }
      if (door) { c.fillStyle = trim; c.fillRect(a + w / 2 - 4, 144, 8, 360); c.fillStyle = "#e8d6b0"; c.fillRect(a + w / 2 + 14, 330, 6, 60); return; }
      c.fillStyle = "#6d4a2e"; c.fillRect(a, 352, w, 77);
      for (let k = 14; k < w - 34; k += 46) { c.fillStyle = ["#d99a4b", "#f0d9a8", "#8f4f2a", "#e7b7a5"][(k / 2 + i) % 4 | 0]; c.beginPath(); c.ellipse(a + k + 16, 346, 18, 11, 0, 0, 7); c.fill(); c.fillStyle = "#f6f1e6"; c.fillRect(a + k - 3, 355, 38, 4); }
      c.fillStyle = "#ffffff1f"; c.beginPath(); c.moveTo(a + w * 0.2, 144); c.lineTo(a + w * 0.42, 144); c.lineTo(a + w * 0.2, 429); c.lineTo(a, 429); c.fill();
    };
    inside(40, 330); inside(420, 184, true); inside(654, 330);
    c.restore();
  })), roughness: 0.4 };
  for (const [key, one, two] of [["Rose", "#d9a79a", "#f4ece6"], ["Blue", "#24406b", "#f1ead9"], ["Green", "#4d6b50", "#eef0e4"], ["Black", "#26221f", "#3a332d"]])
    material["cafe" + key] = { map: front(64, 32, one, (c) => { c.fillStyle = two; c.fillRect(32, 0, 32, 32); }), roughness: 0.85 };

  mercadona(material);
  carrefour(material);
  grancasa(material);
  independencia(material);
  maestro(material);
  trovador(material);
  delicias(material);
  // the parque grande, see park.py.
  const blocks = (stone, joint, w, h) => front(256, 256, joint, (c) => {
    for (let r = 0; r * h < 256; r++) for (let k = -1; k * w < 256; k++) {
      c.fillStyle = stone[(r * 5 + k * 3 + ((r * k) % 4) + 16) % stone.length];
      c.fillRect(k * w + (r % 2) * (w / 2) + 1, r * h + 1, w - 2, h - 2);
    }
  });
  material.parkpink = { map: blocks(["#b3867c", "#a97b72", "#bb9086", "#ad8078", "#b68b80"], "#8d6a63", 32, 16), roughness: 0.92 };
  material.parkslab = { map: blocks(["#c9c1b0", "#beb6a5", "#d0c9b9", "#c4bbaa"], "#a49c8d", 64, 64), roughness: 0.9 };
  material.parkroad = { map: paint("#8d8b85", ["#837f79", "#97958f", "#7b7873", "#a09d96"]), roughness: 0.95 };
  material.parkwater = { color: 0x7fb5ab, roughness: 0.12, metalness: 0.15, envMapIntensity: 1.1 };
  material.spray = { color: 0xeef5f6, roughness: 0.35, transparent: true, opacity: 0.5, depthWrite: false };
  const leaves = (base, spots) => ({ map: paint(base, spots), roughness: 1 });
  // the pozo de san lázaro, see sanlazaro.py.
  material.lazFloor = { map: paint("#85806f", ["#7d7867", "#8e8977", "#767160", "#969180", "#817c6b"]), roughness: 1 };
  material.lazPale = { map: paint("#a5a198", ["#9c988f", "#aeaaa1", "#969289"]), roughness: 0.95 };
  material.lazRock = { map: paint("#a89f90", ["#9b9283", "#b5ac9d", "#8f8678", "#c0b7a8"]), roughness: 1 };
  material.lazAshlar = { map: blocks(["#b9aa90", "#a99a81", "#c4b69d", "#b0a188", "#9f9078", "#bdae96"], "#776a55", 32, 16), roughness: 1 };
  material.lazBrick = { map: blocks(["#a8694c", "#b27355", "#9d6146", "#ad6e50"], "#8a5a43", 32, 8), roughness: 0.95 };
  material.lazBush = { map: paint("#46592c", ["#374a22", "#566b35", "#2e3f1d", "#657a3f", "#4d6130"]), roughness: 1 };
  material.lazBanner = { color: 0x6a2a2c, roughness: 0.9 };
  // the banks of the ebro, see riberas.py.
  material.ribSand = { map: paint("#a19377", ["#96886d", "#ab9e83", "#8d8066", "#b3a78d", "#9b8d72"]), roughness: 1 };
  material.ribSlab = { map: blocks(["#b3a797", "#a99d8d", "#bcb0a0", "#aea291"], "#8f8576", 32, 16), roughness: 0.92 };
  material.ribTar = { map: paint("#807d78", ["#77746f", "#8a8781", "#6f6c68", "#918e88"]), roughness: 0.95 };
  material.ribStone = { map: paint("#b7b0a2", ["#aaa395", "#c3bcae", "#a29b8d"]), roughness: 0.95 };
  material.ribPink = { map: blocks(["#a9857a", "#a07c71", "#b28e83", "#a68277"], "#87665d", 32, 32), roughness: 0.9 };
  material.ribDeck = { color: 0xa9aaa6, roughness: 0.85 };
  material.ribSteel = { color: 0x2c2a29, roughness: 0.55, metalness: 0.35 };
  material.ribGreen = { color: 0x2a6a5c, roughness: 0.5, metalness: 0.2 };
  material.ribTeal = { color: 0x1f8a86, roughness: 0.5, metalness: 0.2 };
  material.ribBlue = { color: 0x2f6fb8, roughness: 0.45 };
  material.ribRed = { color: 0xb23a2e, roughness: 0.6 };
  material.ribPane = { color: 0xd3dfe0, metalness: 0.3, roughness: 0.08, transparent: true, opacity: 0.24, depthWrite: false };
  material.ribGlass = { color: 0x8fc4b4, metalness: 0.3, roughness: 0.08, transparent: true, opacity: 0.34, depthWrite: false };
  // the pabellón puente, see pabellon.py: a skin like the scales of a shark, in whites and greys with a few blue ones.
  const scales = (tones, blue, line, pale = "#c6c5c2") => canvasMap(512, 512, (c) => {
    const n = 8, a = 512 / n, tri = (color, ...p) => { c.fillStyle = color; c.beginPath(); p.forEach(([x, y], i) => c[i ? "lineTo" : "moveTo"](x, y)); c.fill(); };
    for (let r = 0; r < n; r++) for (let k = -1; k <= n; k++) {
      const x = k * a + (r % 2) * a / 2, y = r * a, m = (((k + n) % n) * 5 + r * 3) % 8, tone = tones[m % tones.length];
      c.fillStyle = tone; c.fillRect(x, y, a + 1, a + 1);
      tri(m === 3 ? blue : tones[(m + 1) % tones.length], [x, y + a], [x + a * 0.55, y + a * 0.3], [x + a, y + a]);
      tri(m % 3 === 1 ? tones[(m + 2) % tones.length] : pale, [x, y + a * 0.15], [x + a * 0.8, y], [x + a, y + a * 0.55]);
      c.strokeStyle = line; c.lineWidth = 1.5; c.strokeRect(x, y, a, a);
    }
  });
  material.pabScales = { map: scales(["#7d7c83", "#63626b", "#8f8e92", "#55545e", "#a3a2a2"], "#3b5478", "#2c2c33"), roughness: 0.6 };
  material.pabInner = { map: scales(["#4b4a4c", "#3c3b3e", "#5a585a", "#454447"], "#c9ced0", "#242426"), roughness: 0.85 };
  material.pabHull = { color: 0x9b9d9f, roughness: 0.55, metalness: 0.1 };
  material.pabFrame = { color: 0xcfd0ce, roughness: 0.6 };
  material.pabWhite = { color: 0xe4e2dc, roughness: 0.75 };
  material.pabFloor = { color: 0xc9c8c3, roughness: 0.75 };
  material.pabSteel = { color: 0x4a4b4e, roughness: 0.5, metalness: 0.4 };
  material.pabGlass = { map: front(128, 128, "#8fa9b3", (c) => { c.fillStyle = "#c4d3d8"; c.fillRect(0, 0, 128, 4); c.fillRect(0, 0, 4, 128); c.fillStyle = "#7f9ba6"; c.fillRect(4, 66, 124, 62); }), roughness: 0.12, metalness: 0.25 };
  // the footbridge over the weir, see azud.py. the mesh has holes in the shape of diamonds.
  material.azudMesh = { map: canvasMap(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.fillStyle = "#7ea3d0"; c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = "destination-out";
    for (let r = 0; r < 16; r++) for (let k = -1; k < 9; k++) {
      const x = k * 32 + (r % 2) * 16 + 16, y = r * 16 + 8;
      c.beginPath(); c.moveTo(x - 12, y); c.lineTo(x, y - 6); c.lineTo(x + 12, y); c.lineTo(x, y + 6); c.fill();
    }
    c.globalCompositeOperation = "source-over"; c.fillStyle = "#6c92c2"; c.fillRect(0, 0, 5, h);
  }), alphaTest: 0.45, roughness: 0.5, metalness: 0.2 };
  material.azudWhite = { color: 0xc3c8cc, roughness: 0.5, metalness: 0.15 };
  material.azudWood = { color: 0x8a5a34, roughness: 0.7 };
  material.azudDeck = { map: paint("#96928c", ["#8d8983", "#a09c96", "#86827c", "#a6a29b"]), roughness: 0.93 };
  material.azudPale = { color: 0xb9b5ac, roughness: 0.95 };
  material.azudGrate = { map: front(128, 128, "#8f9aa6", (c) => { c.fillStyle = "#4d5a69"; for (let r = 0; r < 16; r++) for (let k = 0; k < 16; k++) c.fillRect(k * 8 + (r % 2) * 4, r * 8, 4, 4); }), roughness: 0.7 };
  material.azudPanel = { map: front(128, 128, "#6f8fb8", (c) => { c.fillStyle = "#8fb0d8"; for (let k = 0; k < 128; k += 32) { c.fillRect(k, 0, 2, 128); c.fillRect(0, k, 128, 2); } }), roughness: 0.3, metalness: 0.3 };
  material.azudUnder = { color: 0x1d2c49, roughness: 0.5 };
  material.azudFall = { map: front(128, 128, "#5f6f38", (c) => { for (let k = 0; k < 40; k++) { c.fillStyle = ["#6f7f45", "#54632f", "#8b9763"][k % 3]; c.fillRect((k * 37) % 128, 0, 1 + (k % 3), 128); } }), roughness: 0.15, metalness: 0.1 };
  const froth = (share) => canvasMap(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    for (let i = 0; i < 900 * share; i++) {
      c.fillStyle = `rgba(${232 + (i % 20)},${240 + (i % 14)},${244 + (i % 10)},${0.35 + (i % 5) * 0.12})`;
      c.beginPath(); c.ellipse((i * 149) % 256, (i * 83 + ((i * i) % 97)) % 256, 5 + (i % 7), 3 + (i % 4), 0.3, 0, 7); c.fill();
    }
  });
  material.azudFoam = { map: froth(1), roughness: 0.8, transparent: true, depthWrite: false };
  material.azudWash = { map: froth(0.22), roughness: 0.8, transparent: true, opacity: 0.7, depthWrite: false };
  // the huerva: brown-green water, and the parapets of its bridges.
  material.huervaWater = cityWater(".045, .062, .038", !mobile);
  material.huervaGreen = { color: 0x1f5a44, roughness: 0.55 };
  material.huervaSlats = { map: canvasMap(128, 128, (c, w, h) => { c.fillStyle = "#17412f"; c.fillRect(0, 0, w, h); c.fillStyle = "#28694f"; for (let x = 0; x < w; x += 16) c.fillRect(x, 0, 10, h); }), roughness: 0.6 };
  material.hedge = leaves("#2f4526", ["#26391f", "#3b5530", "#1f301a", "#48633a"]);
  material.boxhedge = leaves("#5f7a35", ["#4f6a2b", "#728d42", "#435c25", "#849b50"]);
  material.redhedge = leaves("#4a2f2c", ["#3a2422", "#5c3a35", "#6a443c", "#43402a"]);
  // roses and summer flowers: blots of colour over dark leaves, two metres to a side.
  material.roses = { map: canvasMap(256, 256, (c) => {
    c.fillStyle = "#3a5229"; c.fillRect(0, 0, 256, 256);
    const blots = ["#2c4220", "#48622f", "#c23a4c", "#d95f76", "#4d6a33", "#e7a3b2", "#b92f3a", "#f0dfd2"];
    for (let i = 0; i < 520; i++) {
      c.fillStyle = blots[(i * 5 + (i >> 3)) % blots.length];
      c.beginPath(); c.arc((i * 149) % 256, (i * 83 + ((i * i) % 47)) % 256, 5 + (i % 4), 0, 7); c.fill();
    }
  }), roughness: 1 };
  material.kingstone = { map: blocks(["#b49b74", "#a78e68", "#bfa67f", "#9c8460", "#b09770"], "#84704f", 64, 32), roughness: 0.95 };
  material.kiosktile = { map: front(128, 128, "#8a5a1c", (c) => {
    for (let r = 0; r < 9; r++) for (let k = -1; k < 9; k++) {
      c.fillStyle = ["#d9a02c", "#c98a22", "#e3b23e", "#b9731d"][(r * 3 + k * 5 + 8) % 4];
      c.beginPath(); c.arc(k * 16 + 8 + (r % 2) * 8, r * 16, 8.5, 0, 7); c.fill();
    }
  }), roughness: 0.3 };
  material.greentile = { map: front(128, 128, "#2f5b4d", (c) => {
    for (let k = 0; k < 16; k += 2) { c.fillStyle = "#4b8070"; c.fillRect(k * 8, 0, 8, 128); }
    c.fillStyle = "#24473c"; for (let r = 0; r < 8; r++) c.fillRect(0, r * 16, 128, 2);
  }), roughness: 0.35 };
}

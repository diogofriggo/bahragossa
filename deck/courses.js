// game coordinates in metres south and west of the middle of zaragoza.
// the car waits at the north end of the puente de piedra, between its lions, with the basilica across the river.
export const start = [-624, -141.4];
export const heading = 2.171;
export const destination = [-339.2, 1702.2];
export const destinationName = "La Aljafería";

const pilar = [-516.9, 147.6],
  spain = [73.4, 383.5],
  gate = [496.1, 829.2],
  castle = destination,
  station = [-769.3, 2859.8],
  stadium = [1692, 2026.6],
  park = [1989.9, 1441.9],
  fuentes = [632.2, -1038.3],
  water = [-1729, 2520.2],
  venice = [3869.1, 715.9];

// small places: on the map their names show once it is zoomed in.
const small = (x, z, title) => [x, z, title, { road: { x, z }, title }];

export const landmarks = [
  [...pilar, "Basílica del Pilar"],
  [...spain, "Plaza de España"],
  [...gate, "Puerta del Carmen"],
  [...castle, "La Aljafería"],
  [...station, "Estación Delicias"],
  [...stadium, "La Romareda"],
  [...park, "Parque Grande"],
  [...fuentes, "Las Fuentes"],
  [...water, "Torre del Agua"],
  small(-530.2, 193.6, "Torre mirador del Pilar"),
  small(1064.3, -136.5, "Cozy Chic"),
  small(353.1, 964.2, "Le Petit Croissant"),
  small(523.4, 457.7, "Le Petit Croissant"),
  small(-742.8, 26.2, "La Cocina de Keyla"),
  small(272.2, 104.4, "La Cocina de Keyla"),
  small(-409.8, 397.6, "San Jorge"),
  small(330, -1004, "CDM Alberto Maestro"),
  small(-92.4, -1329.6, "Embarcadero de Vadorrey"),
];

export const streets = [
  "Paseo de la Independencia", "Calle del Coso", "Gran Vía", "Paseo de Sagasta", "Avenida de Goya", "Avenida de César Augusto",
  "Avenida de Madrid", "Avenida de Navarra", "Paseo de Echegaray y Caballero", "Avenida de Cesáreo Alierta", "Camino de las Torres",
  "Paseo de la Constitución", "Calle de Miguel Servet", "Avenida de San José", "Avenida de los Pirineos", "Avenida de la Academia General Militar",
];

export const trials = [
  ["eaton", destinationName, [start, destination]],
  ["quay", "Las Fuentes", [start, fuentes]],
  ["circuit", "Vuelta al centro", [start, castle, gate, start]],
];

const race = (id, name, district, difficulty, brief, ...points) => ({ id, name, district, difficulty, brief, points });
export const entries = [
  race("ring", "Al Pilar", "Centro", "rookie", "Along the Ebro to the basilica.", fuentes, pilar),
  race("corniche", "Hasta la Aljafería", "Centro", "rookie", "Follow the river west to the palace.", pilar, castle),
  race("port", "Delicias", "Delicias", "club", "From the old gate to the station.", gate, station),
  race("square", "Vuelta a la Romareda", "Universidad", "club", "Two laps between the gate and the stadium.", gate, stadium, gate),
  race("puerto", "Puerto Venecia", "Torrero", "club", "South from the centre to the lake.", spain, venice),
];

// traffic lights on columns without the name of a street, see deck/props.js. scene/pack/life.mjs places their lamps.
export const columnSignals = true;

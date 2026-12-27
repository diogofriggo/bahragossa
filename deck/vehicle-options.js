// saved garages and room messages use the original ids. both 911 variants share a switchable wing.
export const vehicleFiles = {
  gt: "porsche-911-gt3.glb",
  sedan: "bmw-m3.glb",
  trail: "amg-g63.glb",
};
// a car of our own, see scene/zaragoza/tesla.py. it has one file for computers and phones.
export const teslaFile = "tesla-model-3.glb";
// the car of a player who has not chosen one.
export const firstCar = "gt";
export const trafficFiles = [vehicleFiles.sedan, vehicleFiles.trail];

export const vehicles = [
  ["tesla", "Tesla Model 3", "Electric sedan", "Silent, one gear, all its pull at once", "#a3101f"],
  ["gt", "Porsche 911 GT3 Touring", "Coupé", "Quick shifts, sharp turn-in", "#a3101f"],
  ["sedan", "BMW M3 Competition", "Sedan", "Balanced grip and power", "#0b6b52"],
  ["trail", "Mercedes-AMG G 63", "SUV", "Softer ride, heavier steering", "#f6fbfc"],
  ["track", "Porsche 911 GT3", "Track", "Fixed wing, more grip in fast corners", "#a3101f"],
];

export const finishes = [
  ["Multi-coat red", "#a3101f"],
  ["Deep blue metallic", "#1d3f9e"],
  ["Lava orange", "#e85a12"],
  ["Isle of Man green", "#0b6b52"],
  ["Pearl white", "#f6fbfc"],
  ["Racing yellow", "#f2b90c"],
  ["Quicksilver", "#9aa3ab"],
  ["Midnight silver", "#343b48"],
];

export const isPaint = hex => finishes.some(([, color]) => color === hex);

// each film car borrows a regular handling profile. the source artwork and
// livery stay fixed, while a missing download falls back to that profile's car.
const filmCar = (id, asset, name, role, vehicle, paint) => ({
  id, asset, name, role, vehicle, paint, fixedLivery: true,
});
export const characters = [];

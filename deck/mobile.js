// touch phones can be wider than 800 css pixels in landscape. keep the same
// asset set through rotations, including on ipads with a mouse attached.
const touch = typeof matchMedia === "function" &&
  (matchMedia("(pointer: coarse)").matches ||
    (navigator.maxTouchPoints > 1 && Math.min(screen.width, screen.height) <= 1024));

// a computer with a weak graphics card can ask for the light version that phones get, in the pause
// menu or with ?graphics=low (or high) in the address. it is read once, so a change loads the page again.
const storage = "graphics";
function wanted() {
  try {
    const asked = new URLSearchParams(location.search).get("graphics");
    if (asked === "low" || asked === "high") localStorage.setItem(storage, asked);
    return localStorage.getItem(storage) === "low";
  } catch {
    return false;
  }
}
export const low = typeof location === "object" && wanted();
export const mobile = touch || low;

export function switchGraphics() {
  try {
    localStorage.setItem(storage, low ? "high" : "low");
  } catch {}
  const next = new URL(location.href);
  next.searchParams.delete("graphics");
  if (next.href === location.href) location.reload();
  else location.replace(next);
}

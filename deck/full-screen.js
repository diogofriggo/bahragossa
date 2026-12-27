// the whole screen for the game. while it lasts the game also gets the keys that a browser keeps for itself,
// so a keyboard that sends ctrl with a held letter cannot close the tab. hold esc to leave it, or press f11.
const kept = ["Escape", "KeyW", "KeyT", "KeyN", "KeyQ"];

export async function toggleFullScreen() {
  try {
    if (document.fullscreenElement) return await document.exitFullscreen();
    await document.documentElement.requestFullscreen({ navigationUI: "hide" });
    await navigator.keyboard?.lock?.(kept);
  } catch {}
}

export function fullScreenKey(signal) {
  window.addEventListener("keydown", (event) => {
    if (event.code !== "F11" || event.repeat) return;
    event.preventDefault();
    toggleFullScreen();
  }, { capture: true, signal });
}

// the end of a race. the results stand at the side while the player drives on, and they leave by themselves.
import { clock } from "./sprint.js";

// seconds of driving on before the results leave. a player who stands still can read them for as long as they like.
export const stay = 20;

/** returns the share of the time that is left. it only runs down while the player moves on. */
export function leaving(seconds = stay) {
  let left = seconds, last;
  return (now, moving) => {
    // the pictures stop while a replay or a menu is open. that time does not count.
    if (moving && last !== undefined) left -= Math.min(0.1, Math.max(0, now - last) / 1000);
    last = now;
    return Math.max(0, left / seconds);
  };
}

const signed = (ticks) => (ticks < 0 ? "−" : "+") + (Math.abs(ticks) / 60).toFixed(2) + " s";

/** everybody in the order of the finish, with the gap to the player. who is still on the road has a distance. */
export function finishers({ rivals, place }, elapsed, length) {
  return [
    { name: "You", place, color: "#fff", gap: clock(elapsed), player: true },
    ...rivals.map(({ name, color, place, finishTicks, along }) => ({
      name, color, place,
      gap: finishTicks === null ? Math.max(1, Math.round(length - along)) + " m to go" : signed(finishTicks - elapsed),
    })),
  ].sort((a, b) => a.place - b.place);
}

/** the time against the best one before it. times of another rival tier say nothing about this one. */
export function against(old, { elapsed, tier }) {
  if (!old || old.tier !== tier) return "";
  const delta = elapsed - old.ticks;
  if (!delta) return "Same time as your best";
  return (Math.abs(delta) / 60).toFixed(2) + " s " + (delta < 0 ? "faster than" : "behind") + " your best";
}

/** the next event that still has stars to win, else simply the next one that is open. */
export function nextEvent(events, { results, locked }, current) {
  const at = events.indexOf(current);
  const open = [...events.slice(at + 1), ...events.slice(0, at)].filter((c) => !locked(c));
  return open.find((c) => (results.get(c.id)?.stars ?? 0) < 3) ?? open[0] ?? null;
}

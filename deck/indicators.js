// the turn signals of the player's car. one clock moves the lamps, the arrows and the ticking, so they agree.
const HALF = 350; // milliseconds on, and as long off: 86 flashes a minute, as the law wants (60 to 120).
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/** side is 1 for right, -1 for left and 0 for off. */
export function createIndicators({ driving, show, tick }) {
  let side = 0, lit = false, timer, turned = 0, last;
  function set(next) {
    clearTimeout(timer);
    side = next;
    lit = false;
    turned = 0;
    last = undefined;
    if (side) flip();
    else show(0, 0);
  }
  function flip() {
    if (!driving()) return set(0);
    lit = !lit;
    tick(lit);
    show(side, lit ? side : 0);
    timer = setTimeout(flip, HALF);
  }
  return {
    toggle: (way) => set(side === way ? 0 : way),
    // like the lever in a car, it goes back by itself when the wheel comes back after the turn.
    follow({ carHeading, steering }) {
      if (!side) return;
      turned += side * wrap(carHeading - (last ?? carHeading));
      last = carHeading;
      if (turned > 0.75 && Math.abs(steering) < 0.12) set(0);
    },
    get side() { return side; },
    get lamp() { return lit ? side : 0; },
    stop: () => side && set(0),
  };
}

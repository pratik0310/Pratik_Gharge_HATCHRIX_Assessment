// The UI only uses: getState, subscribe, start, pause, reset, setSpeed, setPosition.
// An external physics engine (e.g. over WebSocket) can implement the same methods.
export const TRACK_LENGTH = 10; // metres
export const MAX_SPEED = 8; // m/s
export const FRICTION = 0.5; // deceleration, m/s²

const clamp = (v, max) => Math.min(Math.max(v, 0), max);

export function createLocalEngine() {
  let state = { status: 'Reset', speed: 2, velocity: 2, position: 0, distance: 0, direction: 1, elapsed: 0 };
  const listeners = new Set();
  let frame = null;
  let last = 0;

  const update = (patch) => {
    state = { ...state, ...patch };
    listeners.forEach((notify) => notify());
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = null;
  };

  const tick = (now) => {
    const dt = Math.max(0, Math.min((now - last) / 1000, 0.1));
    last = now;
    // Do not simulate past the moment the ball stops
    const t = Math.min(dt, state.velocity / FRICTION);
    const velocity = Math.max(0, state.velocity - FRICTION * t);
    const moved = state.velocity * t - 0.5 * FRICTION * t * t;
    let position = state.position + state.direction * moved;
    let { direction } = state;
    // Elastic bounce at both end stops
    if (position > TRACK_LENGTH) { position = 2 * TRACK_LENGTH - position; direction = -1; }
    if (position < 0) { position = -position; direction = 1; }

    const stopped = velocity === 0;
    if (stopped) stop();
    else frame = requestAnimationFrame(tick);
    update({
      position,
      direction,
      velocity,
      distance: state.distance + moved, // always increases, even after a bounce
      elapsed: state.elapsed + t,
      status: stopped ? 'Paused' : 'Running',
    });
  };

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    start() {
      if (frame !== null) return;
      last = performance.now();
      // A stopped ball gets pushed again at the initial speed
      update({ status: 'Running', velocity: state.velocity || state.speed });
      frame = requestAnimationFrame(tick);
    },
    pause() {
      if (frame === null) return;
      stop();
      update({ status: 'Paused' });
    },
    reset() {
      stop();
      update({ status: 'Reset', position: 0, distance: 0, direction: 1, elapsed: 0, velocity: state.speed });
    },
    setSpeed(value) {
      const speed = clamp(value, MAX_SPEED);
      update({ speed, velocity: speed });
    },
    setPosition: (position) => update({ position: clamp(position, TRACK_LENGTH) }),
  };
}
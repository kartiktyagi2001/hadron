/**
 * A simplified 48 V pack (13 lithium-ion cells) protected by a 50 A board.
 * Charge level is held constant and balancing is sped up, so every effect
 * can be seen within a few seconds.
 */

export const CELL_COUNT = 13;
export const CURRENT_LIMIT = 50; // A
export const MAX_LOAD = 80; // A
export const SHORT_CURRENT = 620; // A
export const SURGE_TIME = 1.5; // s an overload is tolerated before cut-off
export const STEP = 1 / 60; // s per tick, so motion runs at up to 60 frames a second
export const TRACE_LENGTH = 600; // samples, one per tick (10 s)

const CELL_VOLTAGE = 3.7; // V at rest
const CELL_RESISTANCE = 0.0015; // ohm, makes voltage sag under load
const BLEED_RATE = 15; // mV per s

// How far each cell sits above the lowest one, in mV
const IMBALANCES = [
  [45, 0, 90, 30, 120, 60, 15, 105, 0, 75, 35, 95, 20],
  [0, 110, 25, 80, 10, 55, 120, 40, 95, 0, 70, 15, 100],
];

export type Fault = "overload" | "short";
export type Status = Fault | "over-limit" | "balancing" | "normal";

export interface Pack {
  load: number; // A the load asks for
  fault: Fault | null;
  overLimitFor: number; // s
  offsets: number[]; // mV above the lowest cell
  imbalance: number; // next entry of IMBALANCES to use
  trace: number[]; // recent current, oldest first
}

export type Action =
  | { type: "load"; amps: number }
  | { type: "unbalance" }
  | { type: "short" }
  | { type: "reconnect" }
  | { type: "tick" };

export function createPack(load = 20): Pack {
  return {
    load,
    fault: null,
    overLimitFor: 0,
    offsets: Array(CELL_COUNT).fill(0),
    imbalance: 0,
    trace: Array(TRACE_LENGTH).fill(load),
  };
}

export const current = (pack: Pack) => (pack.fault ? 0 : pack.load);

export const cellVoltages = (pack: Pack) =>
  pack.offsets.map(
    (mv) => CELL_VOLTAGE + mv / 1000 - current(pack) * CELL_RESISTANCE,
  );

export const spread = (pack: Pack) => Math.max(...pack.offsets) - Math.min(...pack.offsets);

export function status(pack: Pack): Status {
  if (pack.fault) return pack.fault;
  if (pack.load > CURRENT_LIMIT) return "over-limit";
  return spread(pack) > 0 ? "balancing" : "normal";
}

/** True when another tick would change nothing, so the clock can stop. */
export const isSettled = (pack: Pack) =>
  spread(pack) === 0 &&
  status(pack) !== "over-limit" &&
  pack.trace.every((amps) => amps === current(pack));

const record = (pack: Pack, amps: number): Pack => ({
  ...pack,
  trace: [...pack.trace.slice(1), amps],
});

function tick(pack: Pack): Pack {
  const next = { ...pack };

  next.overLimitFor = current(pack) > CURRENT_LIMIT ? pack.overLimitFor + STEP : 0;
  if (next.overLimitFor >= SURGE_TIME) next.fault = "overload";

  // Passive balancing: drain every cell that sits above the lowest one.
  const lowest = Math.min(...pack.offsets);
  next.offsets = pack.offsets.map((mv) => Math.max(lowest, mv - BLEED_RATE * STEP));

  return record(next, current(next));
}

export function reducer(pack: Pack, action: Action): Pack {
  switch (action.type) {
    case "load":
      return { ...pack, load: Math.min(MAX_LOAD, Math.max(0, action.amps)) };
    case "unbalance":
      return {
        ...pack,
        offsets: IMBALANCES[pack.imbalance],
        imbalance: (pack.imbalance + 1) % IMBALANCES.length,
      };
    case "short":
      return pack.fault ? pack : record({ ...pack, fault: "short" }, SHORT_CURRENT);
    case "reconnect":
      return { ...pack, fault: null, overLimitFor: 0 };
    case "tick":
      return tick(pack);
  }
}

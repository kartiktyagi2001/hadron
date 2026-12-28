import { useEffect, useReducer } from "react";
import CellChart from "./CellChart";
import CurrentTrace from "./CurrentTrace";
import {
  CURRENT_LIMIT,
  MAX_LOAD,
  SHORT_CURRENT,
  STEP,
  SURGE_TIME,
  cellVoltages,
  createPack,
  current,
  isSettled,
  reducer,
  spread,
  status,
  type Status,
} from "./pack";

const messages: Record<Status, { tone: string; title: string; text: string }> = {
  normal: {
    tone: "text-text",
    title: "Running normally",
    text: "The load is within the limit and every cell is at the same level.",
  },
  balancing: {
    tone: "text-signal",
    title: "Balancing cells",
    text: "Some cells hold more charge than others. The board drains the high ones until they all match.",
  },
  "over-limit": {
    tone: "text-signal",
    title: "Over the limit",
    text: `The load is drawing more than ${CURRENT_LIMIT} A. The board will cut the power within ${SURGE_TIME} seconds.`,
  },
  overload: {
    tone: "text-fault",
    title: "Power cut: overload",
    text: `The load stayed above ${CURRENT_LIMIT} A for too long, so the board disconnected the pack. Lower the load, then reconnect.`,
  },
  short: {
    tone: "text-fault",
    title: "Power cut: short circuit",
    text: `Current jumped to ${SHORT_CURRENT} A. The board disconnected the pack in under a millisecond, before the wires could burn.`,
  },
};

export default function Simulator() {
  const [pack, dispatch] = useReducer(reducer, undefined, () => createPack());
  const settled = isSettled(pack);

  useEffect(() => {
    if (settled) return;
    let frame = 0;
    let last = 0;
    let owed = 0; // s of simulated time not yet played
    const draw = (now: number) => {
      // The cap stops a long pause, such as a hidden tab, from being replayed
      if (last) owed = Math.min(owed + (now - last) / 1000, 0.25);
      last = now;
      for (; owed >= STEP; owed -= STEP) dispatch({ type: "tick" });
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [settled]);

  const state = status(pack);
  const { tone, title, text } = messages[state];
  const voltages = cellVoltages(pack);
  const readings = [
    { name: "Pack voltage", value: `${voltages.reduce((a, b) => a + b).toFixed(1)} V` },
    { name: "Current", value: `${current(pack)} A` },
    { name: "Cell difference", value: `${Math.round(spread(pack))} mV` },
    { name: "Output", value: pack.fault ? "Off" : "On" },
  ];

  return (
    <div className="grid rounded bg-page shadow-card lg:grid-cols-[1fr_20rem]">
      <div className="min-w-0">
        <dl className="grid grid-cols-2 sm:grid-cols-4">
          {readings.map(({ name, value }) => (
            <div key={name} className="px-4 py-2 sm:px-5 sm:py-4">
              <dt className="label">{name}</dt>
              <dd className="font-mono text-lg tabular-nums sm:mt-1 sm:text-xl">{value}</dd>
            </div>
          ))}
        </dl>
        <CellChart voltages={voltages} offsets={pack.offsets} />
        <CurrentTrace trace={pack.trace} />
      </div>

      <div className="flex flex-col">
        <div role="status" className="min-h-36 p-4 sm:p-5 lg:min-h-44">
          <p className="flex items-center gap-2 font-medium">
            <SwitchSymbol open={pack.fault !== null} className={tone} />
            {title}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 p-4 sm:p-5 lg:grid-cols-1">
          <div className="col-span-full sm:pb-3">
            <div className="flex items-baseline justify-between text-sm">
              <label htmlFor="load">Load</label>
              <span className="font-mono tabular-nums">{pack.load} A</span>
            </div>
            <input
              id="load"
              type="range"
              min={0}
              max={MAX_LOAD}
              step={5}
              value={pack.load}
              aria-valuetext={`${pack.load} amps`}
              onChange={(event) => dispatch({ type: "load", amps: Number(event.target.value) })}
              className="h-8 w-full sm:mt-2 cursor-pointer accent-signal"
            />
            <div className="label relative h-4" aria-hidden>
              <span className="absolute left-0">0</span>
              <span
                className="absolute -translate-x-1/2"
                style={{ left: `${(CURRENT_LIMIT / MAX_LOAD) * 100}%` }}
              >
                {CURRENT_LIMIT} limit
              </span>
              <span className="absolute right-0">{MAX_LOAD}</span>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary px-3"
            onClick={() => dispatch({ type: "unbalance" })}
          >
            Unbalance
          </button>
          {/* One button for both, so keyboard focus stays put when it changes */}
          <button
            type="button"
            className={`btn px-3 ${pack.fault ? "btn-primary" : "btn-secondary"}`}
            onClick={() => dispatch({ type: pack.fault ? "reconnect" : "short" })}
          >
            {pack.fault ? "Reconnect" : "Short circuit"}
          </button>
        </div>
      </div>
    </div>
  );
}

/** The circuit-diagram sign for a switch: closed while power flows, open after a cut. */
function SwitchSymbol({ open, className }: { open: boolean; className: string }) {
  return (
    <svg viewBox="0 0 32 16" className={`h-4 w-8 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path d="M0 11h7M25 11h7" />
      <circle cx={9} cy={11} r={2} />
      <circle cx={23} cy={11} r={2} />
      <path d={open ? "M10.5 9.5 21 2" : "M11 11h10"} />
    </svg>
  );
}

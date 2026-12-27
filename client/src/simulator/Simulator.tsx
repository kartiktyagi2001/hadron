import { useEffect, useReducer } from "react";
import { Activity, CircleCheck, CircleOff, TriangleAlert } from "lucide-react";
import CellChart from "./CellChart";
import CurrentTrace from "./CurrentTrace";
import {
  CURRENT_LIMIT,
  MAX_LOAD,
  SHORT_CURRENT,
  STEP,
  cellVoltages,
  createPack,
  current,
  isSettled,
  reducer,
  spread,
  status,
  type Status,
} from "./pack";

const messages: Record<Status, { icon: typeof Activity; tone: string; title: string; text: string }> = {
  normal: {
    icon: CircleCheck,
    tone: "text-text",
    title: "Running normally",
    text: "The load is within the limit and every cell is at the same level.",
  },
  balancing: {
    icon: Activity,
    tone: "text-signal",
    title: "Balancing cells",
    text: "Some cells hold more charge than others. The board drains the high ones until they all match.",
  },
  "over-limit": {
    icon: TriangleAlert,
    tone: "text-signal",
    title: "Over the limit",
    text: `The load is drawing more than ${CURRENT_LIMIT} A. The board allows a short surge before it cuts the power.`,
  },
  overload: {
    icon: CircleOff,
    tone: "text-fault",
    title: "Power cut: overload",
    text: `The load stayed above ${CURRENT_LIMIT} A for too long, so the board disconnected the pack. Lower the load, then reconnect.`,
  },
  short: {
    icon: CircleOff,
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
    const clock = setInterval(() => dispatch({ type: "tick" }), STEP * 1000);
    return () => clearInterval(clock);
  }, [settled]);

  const state = status(pack);
  const { icon: Icon, tone, title, text } = messages[state];
  const voltages = cellVoltages(pack);
  const readings = [
    { name: "Pack voltage", value: `${voltages.reduce((a, b) => a + b).toFixed(1)} V` },
    { name: "Current", value: `${current(pack)} A` },
    { name: "Cell difference", value: `${Math.round(spread(pack))} mV` },
    { name: "Output", value: pack.fault ? "Off" : "On" },
  ];

  return (
    <div className="grid overflow-hidden rounded border border-line bg-panel lg:grid-cols-[1fr_20rem]">
      <div className="min-w-0">
        <dl className="grid grid-cols-2 border-b border-line sm:grid-cols-4">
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

      <div className="flex flex-col border-t border-line lg:border-l lg:border-t-0">
        <div role="status" className="min-h-36 border-b border-line p-4 sm:p-5 lg:min-h-44">
          <p className="flex items-center gap-2 font-medium">
            <Icon className={`size-5 shrink-0 ${tone}`} aria-hidden />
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
            Unbalance cells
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

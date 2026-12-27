import { CURRENT_LIMIT, SHORT_CURRENT, STEP, TRACE_LENGTH } from "./pack";

const TOP = 100; // A; a short circuit runs off the top of the scale
const y = (amps: number) => 100 - Math.min(amps, TOP);

/** The last few seconds of current, with the board's limit marked. */
export default function CurrentTrace({ trace }: { trace: number[] }) {
  const path = trace.map((amps, i) => `${i ? "L" : "M"}${i} ${y(amps)}`).join("");
  const spike = trace.lastIndexOf(SHORT_CURRENT);

  return (
    <figure className="px-4 py-3 sm:px-5 sm:py-4">
      <figcaption className="label flex justify-between gap-4">
        <span>Current</span>
        <span>Last {TRACE_LENGTH * STEP} seconds</span>
      </figcaption>
      <div className="mt-3 flex gap-3 sm:mt-4" aria-hidden>
        <div className="label relative w-10 shrink-0">
          {[100, CURRENT_LIMIT, 0].map((amps) => (
            <span
              key={amps}
              className="absolute left-0 translate-y-1/2 whitespace-nowrap"
              style={{ bottom: `${amps}%` }}
            >
              {amps} A
            </span>
          ))}
        </div>
        <div className="relative h-16 flex-1 border-y border-line sm:h-28">
          <span className="label absolute bottom-1/2 left-0 pb-1">Limit</span>
          <svg
            viewBox={`0 0 ${TRACE_LENGTH - 1} 100`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <path
              d={`M0 ${y(CURRENT_LIMIT)}H${TRACE_LENGTH}`}
              className="stroke-muted forced-colors:stroke-[CanvasText]"
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={path}
              fill="none"
              className="stroke-text forced-colors:stroke-[CanvasText]"
              strokeWidth={2}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {spike >= 0 && (
            // Right of the spike the line is flat at zero, so move there once it fits.
            <span
              className={`label absolute top-1 whitespace-nowrap bg-panel px-1 !text-text ${
                spike > TRACE_LENGTH * 0.7 ? "-translate-x-full -ml-1" : "ml-1"
              }`}
              style={{ left: `${(spike / (TRACE_LENGTH - 1)) * 100}%` }}
            >
              {SHORT_CURRENT} A ↑
            </span>
          )}
        </div>
      </div>
    </figure>
  );
}

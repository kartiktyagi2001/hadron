import { useState } from "react";

const LOW = 3.5;
const HIGH = 3.9;
const position = (volts: number) => `${((volts - LOW) / (HIGH - LOW)) * 100}%`;

interface CellChartProps {
  voltages: number[];
  offsets: number[]; // mV above the lowest cell
}

/** One marker per cell on a shared voltage scale. Amber means it is being drained. */
export default function CellChart({ voltages, offsets }: CellChartProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const lowest = Math.min(...offsets);

  return (
    <figure className="border-b border-line px-4 py-3 sm:px-5 sm:py-4">
      <figcaption className="label flex justify-between gap-4">
        <span>Cell voltage</span>
        <span className="tabular-nums">
          {hovered === null
            ? "13 cells in series"
            : `Cell ${hovered + 1}: ${voltages[hovered].toFixed(3)} V`}
        </span>
      </figcaption>
      <div className="mt-3 flex gap-3 sm:mt-4" aria-hidden>
        <div className="label relative w-10 shrink-0">
          {[3.9, 3.7, 3.5].map((volts) => (
            <span
              key={volts}
              className="absolute left-0 translate-y-1/2 whitespace-nowrap"
              style={{ bottom: position(volts) }}
            >
              {volts} V
            </span>
          ))}
        </div>
        <div
          className="relative flex h-20 flex-1 border-y border-line sm:h-40"
          // A tapped cell stays shown; only a mouse leaving clears it
          onPointerLeave={(event) => event.pointerType === "mouse" && setHovered(null)}
        >
          <div className="absolute inset-x-0 border-t border-line" style={{ bottom: "50%" }} />
          {voltages.map((volts, cell) => (
            <div key={cell} className="relative flex-1" onPointerEnter={() => setHovered(cell)}>
              <div
                className={`absolute inset-x-[15%] h-1.5 translate-y-1/2 rounded-full ${
                  offsets[cell] > lowest
                    ? "bg-signal forced-colors:bg-[Highlight]"
                    : "bg-text forced-colors:bg-[CanvasText]"
                }`}
                style={{ bottom: position(volts) }}
              />
            </div>
          ))}
        </div>
      </div>
      <p className="label mt-3 flex items-center gap-2 sm:mt-4" aria-hidden>
        <span className="h-1.5 w-4 rounded-full bg-signal forced-colors:bg-[Highlight]" />
        Draining to match the lowest
      </p>
    </figure>
  );
}

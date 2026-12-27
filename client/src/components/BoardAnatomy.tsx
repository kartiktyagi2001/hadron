import { boardImage } from "@/data/boards";

// x and y are percentages of the image
const parts = [
  {
    name: "Cell connector",
    text: "Thin wires from every cell plug in here, so the board can read each voltage separately.",
    x: 73.8,
    y: 11.9,
  },
  {
    name: "Current sensor",
    text: "A resistor with very low resistance in the main path. The voltage across it shows how much current is flowing.",
    x: 40.3,
    y: 24.5,
  },
  {
    name: "Protection chip",
    text: "Checks voltage, current and temperature against safe limits, and decides when to act.",
    x: 59.6,
    y: 37.1,
  },
  {
    name: "Power switches",
    text: "Six MOSFETs that carry the full current. They switch off to disconnect the pack.",
    x: 35.4,
    y: 52.7,
  },
];

export default function BoardAnatomy() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="text-3xl sm:text-4xl">How the board does it</h2>
        <ol className="mt-8">
          {parts.map(({ name, text }, i) => (
            <li key={name} className="flex gap-4 border-t border-line py-5">
              <Marker>{i + 1}</Marker>
              <div>
                <h3 className="font-medium">{name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <figure className="order-first lg:order-none">
        <div className="relative">
          <img
            src={boardImage("bms-12v-20a")}
            alt="12V 20A board with its four main parts numbered"
            width={1200}
            height={1099}
            loading="lazy"
            className="h-auto w-full"
          />
          {parts.map(({ name, x, y }, i) => (
            <span
              key={name}
              aria-hidden
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <Marker>{i + 1}</Marker>
            </span>
          ))}
        </div>
        <figcaption className="label mt-6 border-t border-line pt-3">
          Fig. 3: 12V 20A board
        </figcaption>
      </figure>
    </div>
  );
}

function Marker({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-signal font-mono text-sm font-medium text-ink ring-2 ring-ink">
      {children}
    </span>
  );
}

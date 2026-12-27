export type Chemistry = "Li-ion" | "LiFePO4";

/** Typical voltages of one cell. Real cut-offs vary a little by manufacturer. */
export const CELL: Record<Chemistry, { empty: number; nominal: number; full: number }> = {
  "Li-ion": { empty: 2.8, nominal: 3.7, full: 4.2 },
  LiFePO4: { empty: 2.5, nominal: 3.2, full: 3.65 },
};

export interface Rating {
  voltage: number; // V
  current: number; // A, continuous
  chemistry: Chemistry;
  cells: number[]; // in series; more than one entry when the board fits several packs
}

export interface Board {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  rating?: Rating; // only battery management boards have one
  specs: SpecGroup[];
}

export interface SpecGroup {
  title: string;
  rows: [name: string, value: string][];
}

interface BmsInput extends Rating {
  summary: string;
  description: string;
  thickness: number; // mm
  peak?: string;
  protection?: string; // only where the original data states it
  extra?: SpecGroup["rows"];
}

const volts = (value: number) => `${value.toFixed(1)} V`;

/** Everything that can be worked out from the rating is, so it cannot contradict it. */
function bms(input: BmsInput): Board {
  const { voltage, current, chemistry, cells } = input;
  const cell = CELL[chemistry];
  const limit = (perCell: number) =>
    cells
      .map((n) => volts(n * perCell) + (cells.length > 1 ? ` (${n} cells)` : ""))
      .join(", ");

  return {
    slug: `bms-${Math.floor(voltage)}v-${current}a`,
    title: `${voltage}V ${current}A BMS board`,
    category: `${chemistry} battery management`,
    summary: input.summary,
    description: input.description,
    rating: { voltage, current, chemistry, cells },
    specs: [
      {
        title: "Electrical",
        rows: [
          ["Battery pack", `${cells.join(" or ")} ${chemistry} cells in series, typical`],
          ["Continuous current", `${current} A`],
          ...(input.peak ? [["Peak current", input.peak] as [string, string]] : []),
          ["Charging current", `${current} A`],
          ["Balancing current", "30–60 mA per cell"],
        ],
      },
      {
        title: "Protection",
        rows: [
          ["Charging stops at", `${limit(cell.full)}, typical`],
          ["Discharging stops at", `${limit(cell.empty)}, typical`],
          [
            "Also protects against",
            input.protection ?? "Overload, short circuit, typical",
          ],
        ],
      },
      {
        title: "Board",
        rows: [["Circuit board", `2 layers, ${input.thickness} mm`], ...(input.extra ?? [])],
      },
    ],
  };
}

export const boards: Board[] = [
  bms({
    voltage: 12,
    current: 20,
    chemistry: "Li-ion",
    cells: [3, 4],
    thickness: 2,
    summary: "A compact board for small packs, such as power tools and e-bikes.",
    description:
      "A small board for packs of three or four lithium-ion cells. Its size suits tight enclosures, such as power tools, e-bikes and portable power stations.",
  }),
  bms({
    voltage: 36,
    current: 40,
    chemistry: "Li-ion",
    cells: [10],
    thickness: 2,
    protection: "Short circuit, overheating",
    summary: "A board for 36 V packs that also shuts down when the pack overheats.",
    description:
      "A board for 36 V lithium-ion packs. It was built for backup power supplies, and also shuts the pack down if it overheats.",
  }),
  bms({
    voltage: 48,
    current: 50,
    chemistry: "Li-ion",
    cells: [13],
    thickness: 2,
    summary: "A board for 48 V backup power supplies.",
    description:
      "A board for 48 V lithium-ion packs in backup power supplies. The simulator on the home page is modelled on this one.",
  }),
  bms({
    voltage: 51.2,
    current: 100,
    chemistry: "LiFePO4",
    cells: [16],
    thickness: 2,
    summary: "A high-current board for LiFePO4 packs, with ports for monitoring.",
    description:
      "A high-current board for packs of LiFePO4 cells, a type of lithium-ion. It has ports for monitoring the pack, and came with its wiring and an LED buzzer module.",
    extra: [
      ["Communication", "UART, I2C or CAN bus"],
      ["Supplied with", "Voltage and temperature sensor wiring, load and charger wiring, LED buzzer"],
    ],
  }),
  bms({
    voltage: 60,
    current: 50,
    chemistry: "Li-ion",
    cells: [16],
    thickness: 4,
    summary: "A sturdy board, twice as thick as most of the others.",
    description:
      "A board for 60 V lithium-ion packs in backup power supplies. Its circuit board is 4 mm thick, twice as thick as most of the others, for extra strength.",
  }),
  bms({
    voltage: 60,
    current: 100,
    chemistry: "Li-ion",
    cells: [16],
    thickness: 2,
    peak: "120–150 A, short bursts",
    summary: "The most powerful board, with ports for monitoring.",
    description:
      "The most powerful board in the range, for 60 V lithium-ion packs. It handles short bursts of up to 150 A and has ports for monitoring the pack.",
    extra: [["Communication", "UART, CAN bus or Bluetooth"]],
  }),
  {
    slug: "dev-board",
    title: "Development board",
    category: "Prototyping",
    summary: "A microcontroller board for building monitoring systems.",
    description:
      "A board for prototyping monitoring systems. It reads and cleans up sensor signals, runs the control logic and can drive a display.",
    specs: [
      {
        title: "Electrical",
        rows: [
          ["Supply", "12 V DC"],
          ["Microcontroller", "ARM Cortex-M or ESP32"],
          ["Signal conditioning", "Op-amps, filters, ADC"],
          ["Display", "LCD, OLED or e-ink"],
        ],
      },
      { title: "Board", rows: [["Thickness", "1.6 mm"]] },
    ],
  },
];

export const bmsBoards = boards.filter(
  (board): board is Board & { rating: Rating } => board.rating !== undefined,
);

/** "3 or 4" */
export const cellCount = ({ cells }: Rating) => cells.join(" or ");

/** `sm` is for cards and thumbnails, the default size is for detail views. */
export const boardImage = (slug: string, size?: "sm") =>
  `/images/boards/${slug}${size ? `-${size}` : ""}.webp`;

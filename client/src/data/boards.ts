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

type Row = [name: string, value: string];

export interface SpecGroup {
  title: string;
  rows: Row[];
}

interface Copy {
  title: string;
  summary: string;
  description: string;
  photos: number; // files in /images/products, named {slug}-1.webp and so on
}

export interface Board extends Copy {
  slug: string;
  category: string;
  rating?: Rating; // only battery management boards have one
  specs: SpecGroup[];
}

interface BmsInput extends Copy, Rating {
  thickness: number; // mm
  peak?: string;
  protection?: string;
  colour?: string;
  extra?: Row[];
}

/** Builds the spec table from one rating, so the title, filters and table always agree. */
function bms(input: BmsInput): Board {
  const { title, summary, description, photos, voltage, current, chemistry, cells } = input;
  const cell = CELL[chemistry];
  const limit = (perCell: number) =>
    cells
      .map((n) => `${(n * perCell).toFixed(1)} V` + (cells.length > 1 ? ` (${n}S)` : ""))
      .join(", ");
  const optional = (name: string, value?: string): Row[] => (value ? [[name, value]] : []);

  return {
    slug: `bms-${Math.floor(voltage)}v-${current}a`,
    title,
    category: `${chemistry} BMS`,
    summary,
    description,
    photos,
    rating: { voltage, current, chemistry, cells },
    specs: [
      {
        title: "Electrical",
        rows: [
          ["Nominal voltage", `${voltage} V`],
          ["Cells in series", cells.map((n) => `${n}S`).join(" or ")],
          ["Battery type", chemistry === "Li-ion" ? "Lithium-ion" : "Lithium-ion (LiFePO4)"],
          ["Charging current", `${current} A`],
          ["Max continuous current", `${current} A`],
          ...optional("Peak current", input.peak),
          ["Balance current", "30–60 mA per cell"],
        ],
      },
      {
        title: "Protection",
        rows: [
          ["Protects against", input.protection ?? "Over-charge, over-discharge, short circuit"],
          ["Typical charge cut-off", limit(cell.full)],
          ["Typical discharge cut-off", limit(cell.empty)],
        ],
      },
      {
        title: "Board",
        rows: [
          ["Board type", "Double layered"],
          ["Thickness", `${input.thickness} mm`],
          ...optional("Color", input.colour),
          ["Usage/Application", "UPS Li-ion BMS"],
          ...(input.extra ?? []),
        ],
      },
    ],
  };
}

export const boards: Board[] = [
  bms({
    title: "12V 20A Li-Ion BMS Board",
    voltage: 12,
    current: 20,
    chemistry: "Li-ion",
    cells: [3, 4],
    thickness: 2,
    colour: "Green",
    photos: 2,
    summary:
      "Compact Battery Management System for 3S or 4S lithium-ion battery packs, ideal for smaller applications and enclosures.",
    description:
      "The 12V 20A Li-Ion BMS Board is designed for 3S or 4S lithium-ion battery packs where each cell has a nominal voltage of 3.7V. 3S configuration gives 11.1V nominal while 4S gives 14.8V nominal. Compact size makes it suitable for integration into smaller battery packs, e-bikes, power tools, and portable power stations.",
  }),
  bms({
    title: "36V 40A Li-ion BMS Board",
    voltage: 36,
    current: 40,
    chemistry: "Li-ion",
    cells: [10],
    thickness: 2,
    colour: "Green",
    peak: "120–150 A",
    protection: "Over-charge, over-discharge, short circuit, over-temperature",
    photos: 2,
    summary:
      "Compact and efficient Battery Management System for 10S lithium-ion battery packs with intelligent protection.",
    description:
      "The 36V 40A Li-ion BMS Board offers an excellent balance of performance and affordability. Designed for 10S lithium-ion battery packs with 3.7V cells. Features peak current of 120-150A for short bursts and comprehensive protection including over-charge, over-discharge, short-circuit, and over-temperature protection.",
  }),
  bms({
    title: "48V 50A Li-ion BMS Board",
    voltage: 48,
    current: 50,
    chemistry: "Li-ion",
    cells: [13],
    thickness: 2,
    colour: "Green",
    photos: 2,
    summary:
      "High-current Battery Management System designed for 13S lithium-ion battery packs with comprehensive protection features for UPS applications.",
    description:
      "The 48V 50A Li-ion BMS Board is engineered for demanding UPS applications requiring reliable power management. Featuring double-layered PCB construction and advanced protection circuitry, this BMS ensures optimal battery performance and longevity. Typically used with 13S lithium-ion battery packs where each cell has a nominal voltage of 3.7V.",
  }),
  bms({
    title: "51.2V 100A Li-Ion BMS Board",
    voltage: 51.2,
    current: 100,
    chemistry: "LiFePO4",
    cells: [16],
    thickness: 2,
    colour: "Green",
    photos: 1,
    summary:
      "High-capacity Battery Management System for 16S LiFePO4 battery packs with advanced communication ports for monitoring.",
    description:
      "The 51.2V 100A Li-Ion BMS Board is typically used with 16S lithium-ion battery packs where each cell has a nominal voltage of 3.2V, common for LiFePO4 chemistry. Features communication ports for advanced monitoring such as UART, I2C, or CAN bus. Includes voltage sense harness, temperature sense harness (NTC), vehicle/load/charger interface harness, and LED buzzer module.",
    extra: [
      ["Communication", "UART, I2C or CAN bus"],
      ["Delivery time", "2-3 weeks"],
    ],
  }),
  bms({
    title: "60V 50A Li-ion BMS Board",
    voltage: 60,
    current: 50,
    chemistry: "Li-ion",
    cells: [16],
    thickness: 4,
    photos: 1,
    summary:
      "Robust Battery Management System for 16S lithium-ion battery packs with 4mm thick double-layered PCB for enhanced durability.",
    description:
      "The 60V 50A Li-ion BMS Board is built for reliability with its 4mm thick double-layered PCB construction. Typically designed for 16S lithium-ion battery packs with 3.7V nominal voltage per cell. Compact design fits within battery enclosures while providing comprehensive protection and monitoring capabilities.",
  }),
  bms({
    title: "60V 100A Li-ion BMS Board",
    voltage: 60,
    current: 100,
    chemistry: "Li-ion",
    cells: [16],
    thickness: 2,
    colour: "Green",
    peak: "120–150 A",
    photos: 2,
    summary:
      "Premium high-power Battery Management System for 16S lithium-ion configurations with advanced monitoring and communication interfaces.",
    description:
      "The 60V 100A Li-ion BMS Board delivers exceptional performance for high-voltage lithium-ion applications. Typically designed for 16S battery packs with 3.7V cells resulting in 59.2V nominal voltage. Features peak current handling of 120-150A for short bursts, sophisticated cell balancing, and communication interfaces like UART, CAN bus, or Bluetooth for advanced monitoring.",
    extra: [["Communication", "UART, CAN bus or Bluetooth"]],
  }),
  {
    slug: "dev-board",
    title: "Electronic Development Boards",
    category: "Development Boards",
    photos: 1,
    summary:
      "Versatile development board featuring ARM Cortex-M or ESP32 microcontroller for signal processing, data acquisition, and control logic.",
    description:
      "Our Electronic Development Boards are designed for prototyping and development of monitoring systems. Features a microcontroller (ARM Cortex-M series, ESP32, or similar) for signal processing, data acquisition, and control logic. Includes signal conditioning circuitry with operational amplifiers, filters, and ADCs. Display interface supports LCD, OLED, or e-ink displays depending on requirements.",
    specs: [
      {
        title: "Electrical",
        rows: [
          ["Voltage", "12 V DC"],
          ["Microcontroller", "ARM Cortex-M / ESP32"],
          ["Signal conditioning", "Op-amps, filters, ADC"],
          ["Display interface", "LCD / OLED / e-ink compatible"],
        ],
      },
      {
        title: "Board",
        rows: [
          ["Thickness", "1.6 mm"],
          ["Shape", "Square"],
          ["Color", "Green"],
          ["Usage", "Monitor"],
        ],
      },
    ],
  },
];

export const bmsBoards = boards.filter(
  (board): board is Board & { rating: Rating } => board.rating !== undefined,
);

/** Clean cut-out of a board. Only the 12V and 51.2V boards have the full size, for the home page. */
export const boardImage = (slug: string, size?: "sm") =>
  `/images/boards/${slug}${size ? `-${size}` : ""}.webp`;

export const boardPhotos = ({ slug, photos }: Board) =>
  Array.from({ length: photos }, (_, i) => `/images/products/${slug}-${i + 1}.webp`);

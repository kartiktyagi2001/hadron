import { type Board, bmsBoards } from "./boards.ts";

/** Values as they appear in the address bar; an empty string means "any". */
export interface Filters {
  voltage: string;
  current: string; // the least the board must carry
  chemistry: string;
}

export type FilterName = keyof Filters;

const unique = <T,>(values: T[]) => [...new Set(values)];

export const filterOptions: Record<FilterName, string[]> = {
  voltage: unique(bmsBoards.map((b) => b.rating.voltage)).sort((a, b) => a - b).map(String),
  current: unique(bmsBoards.map((b) => b.rating.current)).sort((a, b) => a - b).map(String),
  chemistry: unique(bmsBoards.map((b) => b.rating.chemistry)),
};

/** Reads filters from the address bar, ignoring anything that is not a real option. */
export function readFilters(params: URLSearchParams): Filters {
  const read = (name: FilterName) => {
    const value = params.get(name) ?? "";
    return filterOptions[name].includes(value) ? value : "";
  };
  return { voltage: read("voltage"), current: read("current"), chemistry: read("chemistry") };
}

export const isFiltered = (filters: Filters) => Object.values(filters).some(Boolean);

export function filterBoards(boards: Board[], filters: Filters): Board[] {
  if (!isFiltered(filters)) return boards;
  return boards.filter(
    ({ rating }) =>
      rating &&
      (!filters.voltage || String(rating.voltage) === filters.voltage) &&
      (!filters.current || rating.current >= Number(filters.current)) &&
      (!filters.chemistry || rating.chemistry === filters.chemistry),
  );
}

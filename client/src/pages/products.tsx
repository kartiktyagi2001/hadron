import { useRef } from "react";
import { useSearchParams } from "wouter";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { boards } from "@/data/boards";
import {
  type FilterName,
  filterBoards,
  filterOptions,
  isFiltered,
  readFilters,
} from "@/data/filterBoards";
import { usePageMeta } from "@/lib/usePageMeta";

const fields: { name: FilterName; label: string; format: (value: string) => string }[] = [
  { name: "voltage", label: "Pack voltage", format: (value) => `${value} V` },
  { name: "current", label: "Current needed", format: (value) => `${value} A or more` },
  { name: "chemistry", label: "Cell type", format: (value) => value },
];

export default function Products() {
  usePageMeta(
    "Products",
    "Li-ion and LiFePO4 battery management system boards from 12 V to 60 V, plus electronic development boards.",
  );

  // Filters live in the address bar, so they survive Back and can be shared.
  const [params, setParams] = useSearchParams();
  const filters = readFilters(params);
  const results = filterBoards(boards, filters);
  const form = useRef<HTMLFormElement>(null);

  const setFilter = (name: FilterName, value: string) =>
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true },
    );

  return (
    <>
      <PageHeader label="Product Catalog" title="Battery Management Systems">
        Professional BMS solutions engineered for reliability, performance, and
        safety across diverse industrial applications.
      </PageHeader>

      <div className="shell pb-20">
        <form
          ref={form}
          aria-label="Filter products"
          onSubmit={(event) => event.preventDefault()}
          className="grid gap-4 sm:grid-cols-3"
        >
          {fields.map(({ name, label, format }) => (
            <label key={name} className="text-sm">
              {label}
              <select
                name={name}
                value={filters[name]}
                onChange={(event) => setFilter(name, event.target.value)}
                className="mt-2 block h-11 w-full cursor-pointer rounded border border-line bg-panel px-3 text-base transition-colors hover:border-muted sm:text-sm"
              >
                <option value="">Any</option>
                {filterOptions[name].map((value) => (
                  <option
                    key={value}
                    value={value}
                    // Choices that would leave nothing to show cannot be picked
                    disabled={!filterBoards(boards, { ...filters, [name]: value }).length}
                  >
                    {format(value)}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </form>

        <div className="mt-4 flex min-h-11 items-center gap-4 text-sm text-muted">
          <p role="status">
            {results.length} {results.length === 1 ? "product" : "products"}
          </p>
          {isFiltered(filters) && (
            <button
              type="button"
              onClick={() => {
                setParams({}, { replace: true });
                // This button is about to disappear, so hand focus to the first filter
                form.current?.querySelector("select")?.focus();
              }}
              className="min-h-11 px-1 text-text underline underline-offset-4 hover:text-signal"
            >
              Clear filters
            </button>
          )}
        </div>

        <h2 className="sr-only">Results</h2>
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((board) => (
            <li key={board.slug}>
              <ProductCard board={board} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

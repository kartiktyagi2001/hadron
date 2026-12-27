import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { boards } from "@/data/boards";
import { usePageMeta } from "@/lib/usePageMeta";

export default function Products() {
  usePageMeta(
    "Boards",
    "Battery management boards for 12 V to 60 V lithium packs, plus a development board.",
  );

  return (
    <>
      <PageHeader title="Boards">
        Battery management boards for 12 V to 60 V lithium packs, plus a
        development board for prototyping.
      </PageHeader>
      <h2 className="sr-only">All boards</h2>
      <ul className="shell grid gap-5 pb-20 sm:grid-cols-2 lg:grid-cols-3">
        {boards.map((board) => (
          <li key={board.slug}>
            <ProductCard board={board} />
          </li>
        ))}
      </ul>
    </>
  );
}

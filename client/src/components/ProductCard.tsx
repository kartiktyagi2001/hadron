import { Link } from "wouter";
import { boardImage, type Board } from "@/data/boards";

export default function ProductCard({ board }: { board: Board }) {
  const { slug, title, category, shortDescription } = board;

  return (
    <Link
      href={`/products/${slug}`}
      data-testid={`card-product-${slug}`}
      className="group flex h-full flex-col rounded border border-line bg-panel transition-colors hover:border-muted"
    >
      <div className="relative aspect-[4/3] border-b border-line">
        <img
          src={boardImage(slug, "sm")}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain p-8"
        />
      </div>
      <div className="p-5">
        <p className="label">{category}</p>
        <h3 className="mt-2 text-lg font-medium transition-colors group-hover:text-signal">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{shortDescription}</p>
      </div>
    </Link>
  );
}

import { Link } from "wouter";
import { boardImage, type Board } from "@/data/boards";

export default function ProductCard({ board }: { board: Board }) {
  const { slug, title, category, summary } = board;

  return (
    <Link
      href={`/products/${slug}`}
      className="card group flex h-full flex-col"
    >
      <div className="relative aspect-[4/3]">
        <img
          src={boardImage(slug, "sm")}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain p-8 pb-4"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="label">{category}</p>
        <h3 className="mt-2 text-lg font-medium transition-colors group-hover:text-signal">
          {title}
        </h3>
        <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">{summary}</p>
        <span className="mt-auto text-sm font-medium underline decoration-signal decoration-2 underline-offset-4">
          View Details
        </span>
      </div>
    </Link>
  );
}

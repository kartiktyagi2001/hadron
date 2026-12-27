import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { boardImage, type Board } from "@/data/boards";

export default function ProductCard({ board }: { board: Board }) {
  const { slug, title, category, summary } = board;

  return (
    <Link
      href={`/products/${slug}`}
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
      <div className="flex flex-1 flex-col p-5">
        <p className="label">{category}</p>
        <h3 className="mt-2 text-lg font-medium transition-colors group-hover:text-signal">
          {title}
        </h3>
        <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">{summary}</p>
        <span className="mt-auto flex items-center gap-2 text-sm font-medium">
          View Details
          <ArrowRight className="size-4" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

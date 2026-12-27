import { Link, useParams } from "wouter";
import { ArrowLeft } from "lucide-react";
import { boardImage, boards, type Board } from "@/data/boards";
import { usePageMeta } from "@/lib/usePageMeta";
import NotFound from "@/pages/not-found";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const board = boards.find((b) => b.slug === slug);

  return board ? <Detail board={board} /> : <NotFound />;
}

function Detail({ board }: { board: Board }) {
  const { slug, title, category, shortDescription, fullDescription, specifications } = board;
  usePageMeta(title, shortDescription);

  return (
    <article className="shell pb-20 pt-6">
      <Link
        href="/products"
        data-testid="button-back"
        className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-text"
      >
        <ArrowLeft className="size-4" aria-hidden />
        All boards
      </Link>

      <div className="mt-4 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="relative aspect-square self-start rounded border border-line bg-panel lg:sticky lg:top-24">
          <img
            src={boardImage(slug)}
            alt={title}
            data-testid="img-product-detail"
            className="absolute inset-0 h-full w-full object-contain p-8 sm:p-12"
          />
        </div>

        <div>
          <p className="label">{category}</p>
          <h1 className="mt-3 text-4xl" data-testid="text-product-title">
            {title}
          </h1>
          <p
            className="mt-5 leading-relaxed text-muted"
            data-testid="text-product-description"
          >
            {fullDescription}
          </p>

          <h2 className="mt-12 text-xl">Specifications</h2>
          <dl className="mt-4 border-t border-line text-sm">
            {Object.entries(specifications).map(([name, value]) => (
              <div key={name} className="grid grid-cols-2 gap-4 border-b border-line py-3">
                <dt className="text-muted">{name}</dt>
                <dd className="font-mono">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}

import { Link, useParams } from "wouter";
import { ArrowLeft } from "lucide-react";
import { boardImage, boards, cellCount, type Board } from "@/data/boards";
import { usePageMeta } from "@/lib/usePageMeta";
import NotFound from "@/pages/not-found";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const board = boards.find((b) => b.slug === slug);

  return board ? <Detail board={board} /> : <NotFound />;
}

function Detail({ board }: { board: Board }) {
  const { slug, title, category, summary, description, rating, specs } = board;
  usePageMeta(title, summary);

  const keyFigures = rating && [
    { name: "Voltage", value: `${rating.voltage} V` },
    { name: "Current", value: `${rating.current} A` },
    { name: "Cells", value: cellCount(rating) },
    { name: "Cell type", value: rating.chemistry },
  ];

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
        <figure className="self-start lg:sticky lg:top-24">
          <div className="relative aspect-[4/3] rounded border border-line bg-panel lg:aspect-square">
            <img
              src={boardImage(slug)}
              alt={title}
              data-testid="img-product-detail"
              className="absolute inset-0 h-full w-full object-contain p-8 sm:p-12"
            />
          </div>
          <figcaption className="label mt-3">Illustrative image</figcaption>
        </figure>

        <div>
          <p className="label">{category}</p>
          <h1 className="mt-3 text-4xl" data-testid="text-product-title">
            {title}
          </h1>
          <p
            className="mt-5 leading-relaxed text-muted"
            data-testid="text-product-description"
          >
            {description}
          </p>
          {slug === "bms-48v-50a" && (
            <Link href="/#simulator" className="btn btn-secondary mt-6">
              Try it in the simulator
            </Link>
          )}

          {keyFigures && (
            <dl className="mt-8 grid grid-cols-2 rounded border border-line bg-panel sm:grid-cols-4">
              {keyFigures.map(({ name, value }) => (
                <div key={name} className="px-4 py-3">
                  <dt className="label">{name}</dt>
                  <dd className="mt-1 whitespace-nowrap font-mono text-lg">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          <h2 className="sr-only">Specifications</h2>
          {specs.map((group) => (
            <section key={group.title} className="mt-10">
              <h3 className="text-lg font-medium">{group.title}</h3>
              <dl className="mt-3 border-t border-line text-sm">
                {group.rows.map(([name, value]) => (
                  <div
                    key={name}
                    className="grid grid-cols-[2fr_3fr] gap-4 border-b border-line py-3"
                  >
                    <dt className="text-muted">{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
          {rating && (
            <p className="mt-6 text-sm leading-relaxed text-muted">
              Values marked typical are standard for {rating.chemistry} packs, not
              taken from this board&rsquo;s own data.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

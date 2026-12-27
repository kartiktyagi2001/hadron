import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Gallery from "@/components/Gallery";
import { boardPhotos, boards, type Board } from "@/data/boards";
import { usePageMeta } from "@/lib/usePageMeta";
import NotFound from "@/pages/not-found";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const board = boards.find((b) => b.slug === slug);

  // The key starts each board's gallery at its first photo
  return board ? <Detail key={slug} board={board} /> : <NotFound />;
}

function Detail({ board }: { board: Board }) {
  const { slug, title, category, summary, description, rating, specs } = board;
  usePageMeta(title, summary);

  const keyFigures = rating && [
    { name: "Voltage", value: `${rating.voltage} V` },
    { name: "Current", value: `${rating.current} A` },
    { name: "Cells", value: rating.cells.map((n) => `${n}S`).join(" / ") },
    { name: "Cell type", value: rating.chemistry },
  ];

  return (
    <article className="shell pb-20 pt-6">
      <Link
        href="/products"
        className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-text"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to Products
      </Link>

      <div className="mt-4 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="w-full max-w-lg self-start lg:sticky lg:top-24 lg:max-w-none">
          <Gallery images={boardPhotos(board)} title={title} />
        </div>

        <div>
          <p className="label">{category}</p>
          <h1 className="mt-3 text-4xl">{title}</h1>
          <p className="mt-5 leading-relaxed text-muted">{description}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">
              Request a Quote
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            {slug === "bms-48v-50a" && (
              <Link href="/#simulator" className="btn btn-secondary">
                Try it in the simulator
              </Link>
            )}
          </div>
          <p className="mt-3 text-sm text-muted">
            Get in touch for pricing, availability, and technical support
          </p>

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

          <h2 className="mt-12 text-2xl">Technical Specifications</h2>
          {specs.map((group) => (
            <section key={group.title} className="mt-8">
              <h3 className="font-medium">{group.title}</h3>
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
              Typical cut-offs are standard for {rating.chemistry} cells. Contact us to
              confirm the values for your pack.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

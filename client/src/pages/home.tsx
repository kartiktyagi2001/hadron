import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import BoardAnatomy from "@/components/BoardAnatomy";
import ProductCard from "@/components/ProductCard";
import { boards } from "@/data/boards";
import { usePageMeta } from "@/lib/usePageMeta";
import Simulator from "@/simulator/Simulator";

const featured = ["bms-60v-50a", "bms-51v-100a", "bms-12v-20a"];

export default function Home() {
  usePageMeta(
    "Battery management systems",
    "Battery management boards for lithium-ion and LiFePO4 packs, from 12 V to 60 V. A portfolio project by Kartik Tyagi.",
  );

  return (
    <>
      <section className="shell grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[5fr_6fr]">
        <div>
          <h1 className="text-5xl leading-[1.05] [text-wrap:pretty] sm:text-6xl" data-testid="text-hero-title">
            Battery packs need a safety system
          </h1>
          <p
            className="mt-6 max-w-lg text-lg leading-relaxed text-muted"
            data-testid="text-hero-subtitle"
          >
            Hadron made the boards that watch every cell, keep them balanced, and
            cut the power when something goes wrong.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#simulator" className="btn btn-primary">
              Try the simulator
            </a>
            <Link
              href="/products"
              className="btn btn-secondary"
              data-testid="button-explore-products"
            >
              View the boards
            </Link>
          </div>
        </div>
        <figure>
          <img
            src="/images/boards/hero-board.webp"
            srcSet="/images/boards/hero-board-sm.webp 640w, /images/boards/hero-board.webp 934w"
            sizes="(min-width: 1024px) 575px, 100vw"
            alt="Green circuit board with two large chips, capacitors, coils and connectors"
            width={934}
            height={608}
            className="h-auto w-full"
          />
          <figcaption className="label mt-6 border-t border-line pt-3">
            Fig. 1: Battery management board
          </figcaption>
        </figure>
      </section>

      <section id="simulator" tabIndex={-1} className="outline-none -scroll-mt-4 border-t border-line">
        <div className="shell py-16 sm:py-20">
          <h2 className="text-3xl sm:text-4xl">Try to break the pack</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            This is a simulated 48 V pack with a 50 A board. Raise the load, unbalance
            the cells or cause a short circuit, and see how the board reacts.
          </p>
          <div className="mt-8">
            <Simulator />
          </div>
          <p className="label mt-4">
            Fig. 2: Simplified model. Balancing is sped up; on a real board it can take days.
          </p>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="shell py-16 sm:py-20">
          <BoardAnatomy />
        </div>
      </section>

      <section className="shell py-16 sm:py-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl">Boards</h2>
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-text"
          >
            See all {boards.length} boards
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {boards
            .filter((board) => featured.includes(board.slug))
            .map((board) => (
              <li key={board.slug}>
                <ProductCard board={board} />
              </li>
            ))}
        </ul>
      </section>
    </>
  );
}

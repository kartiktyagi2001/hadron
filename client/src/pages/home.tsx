import { Link } from "wouter";
import BoardAnatomy from "@/components/BoardAnatomy";
import ProductCard from "@/components/ProductCard";
import Stats from "@/components/Stats";
import { boardImage, boards } from "@/data/boards";
import { usePageMeta } from "@/lib/usePageMeta";
import Simulator from "@/simulator/Simulator";

const stats = [
  { value: "6+", label: "Products Delivered" },
  { value: "99.9%", label: "Reliability Rate" },
  { value: "24/7", label: "Support Available" },
];

const features = [
  {
    image: "protection",
    alt: "Protection chip on the 12V 20A board",
    title: "Advanced Protection",
    text: "Comprehensive safety features including over-charge, over-discharge, and short-circuit protection.",
  },
  {
    image: "power",
    alt: "Power switches on the 12V 20A board",
    title: "High Performance",
    text: "Engineered for demanding applications with industry-leading current handling capabilities.",
  },
  {
    image: "connector",
    alt: "Cell connector on the 12V 20A board",
    title: "Proven Reliability",
    text: "Trusted by leading manufacturers for critical power management applications.",
  },
];

const benefits = [
  "Real-time battery monitoring",
  "Intelligent cell balancing",
  "Temperature management",
  "Remote diagnostics support",
];

const featured = ["bms-60v-50a", "bms-51v-100a", "bms-12v-20a"];

export default function Home() {
  usePageMeta(
    "Battery Management Systems",
    "Professional battery management systems for industrial and commercial applications. Li-ion and LiFePO4 BMS boards from 12 V to 60 V, made in India.",
  );

  return (
    <>
      <section className="wash">
        <div className="shell grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[5fr_6fr]">
          <div>
            <p className="label">Industry-Leading BMS Technology</p>
            <h1 className="mt-4 text-pretty text-4xl leading-[1.05] sm:text-6xl">
              Advanced Battery Management Systems
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Engineered for reliability and performance. Trusted by industry leaders for
              mission-critical power management solutions.
            </p>
            <div className="mt-8 flex gap-3">
              <Link href="/products" className="btn btn-primary">
                Explore Products
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
            <a
              href="#simulator"
              className="mt-3 inline-flex min-h-11 items-center text-sm underline underline-offset-4 transition-colors hover:text-signal"
            >
              Try the BMS simulator
            </a>
            <Stats stats={stats} className="mt-8 grid-cols-3" />
          </div>
          <figure>
            <img
              src={boardImage("bms-51v-100a")}
              srcSet={`${boardImage("bms-51v-100a", "sm")} 640w, ${boardImage("bms-51v-100a")} 1092w`}
              sizes="(min-width: 1024px) 575px, 100vw"
              alt="51.2V 100A Li-Ion BMS Board"
              width={1092}
              height={470}
              className="h-auto w-full"
            />
            <figcaption className="label mt-6">
              Fig. 1: 51.2V 100A Li-Ion BMS Board
            </figcaption>
          </figure>
        </div>
      </section>

      <section>
        <div className="shell py-16 sm:py-20">
          <p className="label">Why Choose Us</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Engineered for Excellence</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            Industry-leading battery management solutions designed for reliability and
            performance.
          </p>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {features.map(({ image, alt, title, text }) => (
              <li key={title} className="card overflow-hidden">
                <img
                  src={`/images/details/${image}.webp`}
                  alt={alt}
                  width={800}
                  height={450}
                  loading="lazy"
                  className="h-auto w-full"
                />
                <div className="p-5">
                  <h3 className="text-lg font-medium">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="simulator" tabIndex={-1} className="-scroll-mt-4 bg-panel">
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

      <section>
        <div className="shell py-16 sm:py-20">
          <BoardAnatomy />
        </div>
      </section>

      <section className="shell pb-16 pt-4 sm:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl">Featured Products</h2>
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 transition-colors hover:text-signal"
          >
            See all {boards.length} products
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

      <section className="wash">
        <div className="shell grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl sm:text-4xl">Ready to Power Your Project?</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Explore our complete range of battery management systems designed for
              industrial excellence.
            </p>
            <ul className="mt-6 grid list-[square] gap-2 pl-5 marker:text-signal">
              {benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
            <Link href="/products" className="btn btn-primary mt-8">
              View All Products
            </Link>
          </div>
          <img
            src="/images/photos/lab.webp"
            alt="A circuit board being tested with probes, a multimeter and oscilloscopes"
            width={960}
            height={672}
            loading="lazy"
            className="h-auto w-full rounded shadow-card"
          />
        </div>
      </section>
    </>
  );
}

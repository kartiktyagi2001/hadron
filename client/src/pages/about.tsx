import PageHeader from "@/components/PageHeader";
import Stats from "@/components/Stats";
import { usePageMeta } from "@/lib/usePageMeta";

const stats = [
  { value: "4+", label: "Years of Excellence" },
  { value: "10k+", label: "BMS Units Deployed" },
  { value: "50+", label: "Satisfied Customers" },
  { value: "100%", label: "Made in India" },
];

const values = [
  {
    title: "Engineering Excellence",
    text: "Precision-engineered solutions built on decades of expertise in power management.",
    image: "facility",
  },
  {
    title: "Customer-Centric",
    text: "Dedicated support and customized solutions to meet unique industrial requirements.",
    image: "team",
  },
  {
    title: "Quality Assurance",
    text: "Rigorous testing protocols ensuring reliability in mission-critical applications.",
    image: "lab",
  },
];

const timeline = [
  {
    year: "2022",
    title: "Foundation",
    text: "Hadron Electronics established with a vision to provide best-in-class battery management technology.",
  },
  {
    year: "2023",
    title: "Expansion",
    text: "Launched multiple BMS series and expanded manufacturing capabilities to meet growing demand.",
  },
  {
    year: "2024",
    title: "Innovation",
    text: "Introduced intelligent monitoring systems in advanced BMS solutions.",
  },
  {
    year: "2025",
    title: "Nation-wide Reach",
    text: "Serving customers across 15+ states with cutting-edge battery management technology.",
  },
];

export default function About() {
  usePageMeta(
    "About Us",
    "Hadron Electronics, based in Rewari, Haryana, India, makes professional battery management systems for industrial and commercial applications.",
  );

  return (
    <>
      <PageHeader label="About Hadron Electronics" title="Powering Innovation in Battery Management">
        Professional Battery Management Systems for industrial and commercial
        applications.
      </PageHeader>

      <div className="shell pb-16 sm:pb-20">
        <Stats stats={stats} className="grid-cols-2 md:grid-cols-4" />
      </div>

      <section className="border-t border-line">
        <div className="shell py-16 sm:py-20">
          <h2 className="text-3xl sm:text-4xl">Our Mission</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
            To empower industries with world-class battery management solutions that
            ensure safety, efficiency, and reliability. We&rsquo;re committed to driving
            the transition to sustainable energy through cutting-edge technology and
            uncompromising quality.
          </p>
          <ul className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-3">
            {values.map(({ title, text, image }) => (
              <li key={title}>
                <img
                  src={`/images/photos/${image}.webp`}
                  alt=""
                  loading="lazy"
                  className="aspect-[3/2] w-full rounded border border-line object-cover"
                />
                <h3 className="mt-5 text-lg font-medium">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-16 sm:py-20">
          <h2 className="text-3xl sm:text-4xl">Our Journey</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            Four years of innovation, growth, and excellence in battery management
            technology.
          </p>
          <ol className="mt-10 border-t border-line">
            {timeline.map(({ year, title, text }) => (
              <li
                key={year}
                className="grid gap-x-8 gap-y-1 border-b border-line py-6 sm:grid-cols-[6rem_12rem_1fr]"
              >
                <span className="font-mono text-signal">{year}</span>
                <h3 className="font-medium">{title}</h3>
                <p className="leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line bg-panel">
        <figure className="shell py-16 sm:py-20">
          <blockquote className="max-w-4xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
            &ldquo;At Hadron Electronics, we don&rsquo;t just manufacture battery
            management systems - we engineer solutions that power the present and
            future. Our commitment to innovation, quality, and sustainability drives
            everything we do.&rdquo;
          </blockquote>
          <figcaption className="mt-8">
            <span className="block font-medium">Anshul Tyagi</span>
            <span className="text-sm text-muted">Founder &amp; Principal Engineer</span>
          </figcaption>
        </figure>
      </section>
    </>
  );
}

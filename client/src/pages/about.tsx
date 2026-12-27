import PageHeader from "@/components/PageHeader";
import { usePageMeta } from "@/lib/usePageMeta";

const work = [
  {
    title: "Engineering",
    text: "Boards designed for power management in industrial and commercial battery packs.",
    image: "facility",
  },
  {
    title: "Customers",
    text: "Support and customised boards for specific requirements.",
    image: "team",
  },
  {
    title: "Testing",
    text: "Boards checked for reliable operation before use.",
    image: "lab",
  },
];

const timeline = [
  { year: "2022", text: "Hadron Electronics is founded to build battery management systems." },
  { year: "2023", text: "Several BMS series launch and manufacturing expands." },
  { year: "2024", text: "Intelligent monitoring is added to the advanced boards." },
  { year: "2025", text: "Boards are offered to customers across India." },
];

export default function About() {
  usePageMeta(
    "About",
    "Hadron Electronics built battery management systems in Rewari, Haryana, India.",
  );

  return (
    <>
      <PageHeader title="About Hadron">
        Hadron Electronics was based in Rewari, Haryana. It built battery
        management systems for industrial and commercial use.
      </PageHeader>

      <section className="shell pb-20">
        <h2 className="sr-only">What Hadron did</h2>
        <ul className="grid gap-x-5 gap-y-10 md:grid-cols-3">
          {work.map(({ title, text, image }) => (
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
        <p className="label mt-8">Photos are illustrative.</p>
      </section>

      <section className="border-t border-line">
        <div className="shell py-16 sm:py-20">
          <h2 className="text-3xl">Timeline</h2>
          <ol className="mt-8 border-t border-line">
            {timeline.map(({ year, text }) => (
              <li key={year} className="flex gap-8 border-b border-line py-5 sm:gap-16">
                <span className="font-mono text-signal">{year}</span>
                <span className="text-muted">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

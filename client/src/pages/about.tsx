import { Link } from "wouter";
import PageHeader from "@/components/PageHeader";
import { usePageMeta } from "@/lib/usePageMeta";

const link = "text-text underline underline-offset-4 transition-colors hover:text-signal";

const changes = [
  {
    title: "A simulator instead of slogans",
    text: "The first site said the boards were safe. Now you can overload a pack or short it, and see the board cut the power.",
  },
  {
    title: "Specs that agree with each other",
    text: "One board was listed at both 40 A and 100 A. Each rating is now stored once, voltage limits are calculated, and a test checks that the cell count fits the voltage.",
  },
  {
    title: "Lighter pages",
    text: "Images on the boards page went from about 41 MB to 0.4 MB.",
  },
];

export default function About() {
  usePageMeta(
    "About this project",
    "What Hadron Electronics made, and how Kartik Tyagi rebuilt its website.",
  );

  return (
    <>
      <PageHeader title="About this project">
        Hadron Electronics made battery management boards in Rewari, India. The
        company has closed, and its website is now a portfolio project.
      </PageHeader>

      <div className="shell pb-20">
        <Section title="The company">
          <p>
            Lithium batteries can be damaged, or catch fire, if they are
            overcharged, drained too far or short-circuited. Hadron&rsquo;s boards
            sat between the battery and whatever it powered, and cut the power
            when something went wrong.
          </p>
          <p>
            The range had six of these boards, for 12 V to 60 V packs, mostly in
            backup power supplies, and one development board.{" "}
            <Link href="/products" className={link}>
              See the boards
            </Link>
          </p>
        </Section>

        <Section title="The website">
          <p>
            I&rsquo;m Kartik Tyagi, and I designed and built this site. The first
            version, from late 2025, was a product catalogue. After the company
            closed, I rebuilt it to show what the boards actually do.
          </p>
          <ul className="space-y-6 pt-2">
            {changes.map(({ title, text }) => (
              <li key={title} className="border-l border-signal pl-5">
                <h3 className="font-medium text-text">{title}</h3>
                <p className="mt-1">{text}</p>
              </li>
            ))}
          </ul>
          <p className="pt-2">
            <Link href="/#simulator" className={link}>
              Try the simulator
            </Link>
          </p>
        </Section>

        <Section title="How it is built">
          <p>
            React, TypeScript and Tailwind CSS, built with Vite. It is a static
            site with no server or database. The simulator&rsquo;s logic is kept
            apart from the interface, so it can be tested on its own.
          </p>
        </Section>

        <Section title="What is real">
          <p>
            Voltage and current ratings come from Hadron&rsquo;s own catalogue.
            Where it gave two currents for one board, I kept the one in the
            board&rsquo;s name. Values marked &ldquo;typical&rdquo; are standard
            ones I used where the catalogue was unclear or said nothing.
          </p>
          <p>
            The simulator is a simplified model, and the board images are
            illustrative.
          </p>
        </Section>

        <Section title="Contact" id="contact">
          <p>Hadron has closed and no longer takes enquiries or orders.</p>
        </Section>
      </div>
    </>
  );
}

interface SectionProps {
  title: string;
  id?: string;
  children: React.ReactNode;
}

function Section({ title, id, children }: SectionProps) {
  return (
    <section
      id={id}
      tabIndex={id ? -1 : undefined}
      className="grid gap-4 border-t border-line py-10 outline-none md:grid-cols-[1fr_2fr] md:gap-10 md:py-14"
    >
      <h2 className="text-2xl">{title}</h2>
      <div className="max-w-2xl space-y-4 leading-relaxed text-muted">{children}</div>
    </section>
  );
}

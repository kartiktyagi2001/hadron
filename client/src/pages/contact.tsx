import PageHeader from "@/components/PageHeader";
import { company } from "@/data/company";
import { usePageMeta } from "@/lib/usePageMeta";

const methods = [
  {
    title: "Email",
    text: "Send us an email for detailed inquiries",
    value: company.email,
    href: `mailto:${company.email}`,
  },
  {
    title: "Phone",
    text: "Call us during business hours",
    value: company.phone,
    href: company.phoneLink,
  },
  {
    title: "WhatsApp",
    text: "Quick response via WhatsApp",
    value: company.phone,
    href: company.whatsappLink,
  },
];

const hours = [
  { days: "Monday - Friday", time: "9:00 AM - 6:00 PM IST" },
  { days: "Saturday", time: "9:00 AM - 1:00 PM IST" },
  { days: "Sunday", time: "Closed" },
];

export default function Contact() {
  usePageMeta(
    "Contact Us",
    "Contact Hadron Electronics in Rewari, Haryana, India by email, phone or WhatsApp for BMS pricing, availability and support.",
  );

  return (
    <>
      <PageHeader label="Contact Us" title="Let’s Start a Conversation">
        Have questions about our products? Our team is ready to help you find the
        perfect BMS solution.
      </PageHeader>

      <div className="shell pb-20">
        <h2 className="sr-only">Ways to reach us</h2>
        <ul className="grid gap-5 lg:grid-cols-3">
          {methods.map(({ title, text, value, href }) => (
            <li key={title} className="card flex flex-col p-5 sm:p-6">
              <h3 className="text-lg font-medium">{title}</h3>
              <p className="mb-5 mt-1 text-sm text-muted">{text}</p>
              <a
                href={href}
                className="btn btn-secondary mt-auto !px-1"
                {...(title === "WhatsApp" && { target: "_blank", rel: "noopener noreferrer" })}
              >
                <span className="sr-only">{title}: </span>
                {value}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <section className="card p-5 sm:p-6">
            <h2 className="text-lg">
              Business Hours
            </h2>
            <dl className="mt-3 text-sm">
              {hours.map(({ days, time }) => (
                <div key={days} className="flex justify-between gap-4 py-1.5">
                  <dt>{days}</dt>
                  <dd className="text-right text-muted">{time}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="card p-5 sm:p-6">
            <h2 className="text-lg">
              Location
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Based in Rewari, Haryana, India, serving customers nation-wide with
              reliable BMS solutions for industrial and commercial applications.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}

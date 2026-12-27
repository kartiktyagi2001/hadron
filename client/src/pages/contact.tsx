import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { company } from "@/data/company";
import { usePageMeta } from "@/lib/usePageMeta";

const methods = [
  {
    icon: Mail,
    title: "Email",
    text: "Send us an email for detailed inquiries",
    value: company.email,
    href: `mailto:${company.email}`,
  },
  {
    icon: Phone,
    title: "Phone",
    text: "Call us during business hours",
    value: company.phone,
    href: company.phoneLink,
  },
  {
    icon: MessageCircle,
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
      <PageHeader label="Contact Us" title="Let's Start a Conversation">
        Have questions about our products? Our team is ready to help you find the
        perfect BMS solution.
      </PageHeader>

      <div className="shell pb-20">
        <h2 className="sr-only">Ways to reach us</h2>
        <ul className="grid gap-5 lg:grid-cols-3">
          {methods.map(({ icon: Icon, title, text, value, href }) => (
            <li key={title} className="flex flex-col rounded border border-line bg-panel p-6">
              <Icon className="size-6 text-signal" aria-hidden />
              <h3 className="mt-4 text-lg font-medium">{title}</h3>
              <p className="mb-5 mt-1 text-sm text-muted">{text}</p>
              <a
                href={href}
                className="btn btn-secondary mt-auto bg-page px-3"
                {...(title === "WhatsApp" && { target: "_blank", rel: "noopener noreferrer" })}
              >
                <span className="sr-only">{title}: </span>
                <span className="min-w-0 break-words text-center">{value}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <section className="rounded border border-line p-6">
            <h2 className="flex items-center gap-3 text-lg">
              <Clock className="size-5 text-signal" aria-hidden />
              Business Hours
            </h2>
            <dl className="mt-4 text-sm">
              {hours.map(({ days, time }) => (
                <div key={days} className="flex justify-between gap-4 border-t border-line py-3">
                  <dt>{days}</dt>
                  <dd className="text-right text-muted">{time}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="rounded border border-line p-6">
            <h2 className="flex items-center gap-3 text-lg">
              <MapPin className="size-5 text-signal" aria-hidden />
              Location
            </h2>
            <p className="mt-4 border-t border-line pt-3 text-sm leading-relaxed text-muted">
              Based in Rewari, Haryana, India, serving customers nation-wide with
              reliable BMS solutions for industrial and commercial applications.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}

import { Link } from "wouter";
import Logo from "@/components/layout/Logo";
import { company } from "@/data/company";

const quickLinks = [
  { path: "/about", label: "About Us" },
  { path: "/products", label: "Products" },
  { path: "/contact", label: "Contact" },
];

const link = "inline-flex min-h-8 items-center transition-colors hover:text-text";

export default function Footer() {
  return (
    <footer className="border-t border-line text-sm text-muted">
      <div className="shell grid gap-10 py-12 md:grid-cols-[2fr_1fr_1.5fr]">
        <div className="text-text">
          <Logo />
          <p className="mt-4 max-w-sm leading-relaxed text-muted">
            Professional Battery Management Systems for industrial and commercial
            applications.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-medium text-text">Quick Links</h2>
          <ul className="mt-3">
            {quickLinks.map(({ path, label }) => (
              <li key={path}>
                <Link href={path} onClick={() => window.scrollTo(0, 0)} className={link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-medium text-text">Contact</h2>
          <ul className="mt-3">
            <li>
              <a href={`mailto:${company.email}`} className={link}>
                Email: {company.email}
              </a>
            </li>
            <li>
              <a href={company.phoneLink} className={link}>
                Phone: {company.phone}
              </a>
            </li>
            <li className="flex min-h-8 items-center">India</li>
          </ul>
        </div>
      </div>
      <div className="shell">
        <p className="border-t border-line py-6">
          © {new Date().getFullYear()} Hadron Electronics. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

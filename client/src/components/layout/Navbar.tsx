import { Link, useLocation } from "wouter";

const links = [
  { path: "/products", label: "Boards" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink">
      <div className="shell flex h-16 items-center justify-between">
        <Link href="/" className="flex h-11 items-center font-semibold tracking-tight" data-testid="link-home">
          Hadron
        </Link>
        <nav aria-label="Main" className="-mr-3 flex">
          {links.map(({ path, label }) => {
            const active = location === path || location.startsWith(`${path}/`);
            return (
              <Link
                key={path}
                href={path}
                aria-current={active ? "page" : undefined}
                data-testid={`link-${label.toLowerCase()}`}
                className={`flex h-11 items-center px-3 text-sm transition-colors hover:text-text ${
                  active ? "text-text" : "text-muted"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

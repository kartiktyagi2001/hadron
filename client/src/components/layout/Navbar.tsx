import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import Logo from "@/components/layout/Logo";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/products", label: "Products" },
  { path: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // A link to the page you are already on goes back to the top
  const follow = (path: string) => {
    setOpen(false);
    if (location !== path) return;
    window.scrollTo(0, 0);
    if (open) menuButton.current?.focus({ preventScroll: true });
  };

  const navLinks = links.map(({ path, label }) => {
    const active = location === path || (path !== "/" && location.startsWith(`${path}/`));
    return (
      <Link
        key={path}
        href={path}
        onClick={() => follow(path)}
        aria-current={active ? "page" : undefined}
        className={`flex h-11 items-center px-3 text-sm transition-colors hover:text-text ${
          active ? "font-medium text-text" : "text-muted"
        }`}
      >
        {label}
      </Link>
    );
  });

  const contactButton = (
    <Link href="/contact" onClick={() => follow("/contact")} className="btn btn-primary">
      Get in Touch
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page">
      <div className="shell flex h-16 items-center justify-between">
        <Link href="/" onClick={() => follow("/")} className="flex h-11 items-center">
          <Logo />
        </Link>

        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="hidden md:flex">
            {navLinks}
          </nav>
          <ThemeToggle />
          <div className="hidden md:block">{contactButton}</div>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Menu"
            className="-mr-3 flex size-11 items-center justify-center rounded md:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-line md:hidden"
      >
        <div className="shell py-3">
          <div className="-mx-3">{navLinks}</div>
          <div className="mt-3 grid pb-2">{contactButton}</div>
        </div>
      </nav>
    </header>
  );
}

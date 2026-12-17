import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { ctaHref, profile } from "@/lib/portfolio-data";

const linkClass = "link-underline transition-colors hover:text-foreground";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open
          ? "border-b border-border bg-background/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-10">
        <Link
          to="/"
          onClick={close}
          className="flex items-baseline gap-2.5 text-foreground"
          aria-label={`${profile.name} — home`}
        >
          <span className="font-display text-xl tracking-tight md:text-2xl">{profile.name}</span>
          <span className="hidden text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:inline">
            Portfolio
          </span>
        </Link>

        <nav className="flex items-center gap-4 md:gap-8">
          <ul className="hidden items-center gap-8 text-[13px] text-muted-foreground md:flex">
            <li>
              <Link to="/projects" className={linkClass}>
                Projects
              </Link>
            </li>
            <li>
              <Link to="/services" className={linkClass}>
                Services
              </Link>
            </li>
            <li>
              <Link to="/" hash="contact" className={linkClass}>
                Contact
              </Link>
            </li>
          </ul>

          <a
            href={ctaHref}
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5"
          >
            Book a call
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </nav>
      </div>

      {open && (
        <ul className="mx-auto flex max-w-[1400px] flex-col gap-1 px-5 pb-5 text-base text-foreground md:hidden">
          <li>
            <Link to="/projects" onClick={close} className="block py-2.5">
              Projects
            </Link>
          </li>
          <li>
            <Link to="/services" onClick={close} className="block py-2.5">
              Services
            </Link>
          </li>
          <li>
            <Link to="/" hash="contact" onClick={close} className="block py-2.5">
              Contact
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}

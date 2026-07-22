import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrutButton } from "./primitives";

const links = [
  { label: "Channels", href: "#channels" },
  { label: "Products", href: "#products" },
  { label: "Industries", href: "#industries" },
  { label: "Stories", href: "#testimonials" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <nav
        className={`mx-auto flex max-w-[1400px] items-center justify-between gap-4 border-[3px] border-[var(--ink)] px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "liquid-glass shadow-brut"
            : "bg-[var(--paper)] shadow-brut-sm"
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center border-2 border-[var(--ink)] bg-[var(--red)] font-display text-lg text-white shadow-[3px_3px_0_var(--ink)]">
            h
          </span>
          <span className="font-grotesk text-xl font-extrabold tracking-tight">
            helo<span className="text-[var(--red)]">.ai</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="border-2 border-transparent px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest transition-colors hover:border-[var(--ink)] hover:bg-[var(--red)] hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#cta"
            className="font-mono text-xs font-bold uppercase tracking-widest hover:text-[var(--red)]"
          >
            Sign in
          </a>
          <BrutButton href="#cta" className="px-5 py-2.5 text-xs">
            Request Demo
          </BrutButton>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="grid h-9 w-9 place-items-center border-2 border-[var(--ink)] bg-[var(--red)] text-white lg:hidden"
          aria-label="Menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-[1400px] border-[3px] border-[var(--ink)] bg-[var(--paper)] p-3 shadow-brut lg:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b-2 border-[var(--ink)]/10 px-2 py-3 font-mono text-sm font-bold uppercase tracking-widest last:border-0"
            >
              {l.label}
            </a>
          ))}
          <BrutButton
            href="#cta"
            className="mt-3 w-full"
            onClick={() => setOpen(false)}
          >
            Request Demo
          </BrutButton>
        </div>
      )}
    </header>
  );
}

import { ArrowUpRight } from "lucide-react";
import { BrutButton, Tag } from "./primitives";

export function CtaFooter() {
  return (
    <>
      <section id="cta" className="relative overflow-hidden bg-[var(--bone)] px-4 py-20 sm:px-6 sm:py-28">
        <div className="relative mx-auto max-w-[1400px]">
          <div className="glass-shine liquid-glass-red relative overflow-hidden rounded-[40px] border-[3px] border-[var(--ink)] px-6 py-16 text-center text-white shadow-brut-lg sm:px-12 sm:py-24">
            <div className="pointer-events-none absolute inset-0 bg-dots opacity-10" />
            <div className="relative">
              <div data-reveal className="flex justify-center">
                <Tag tone="white">Take the first step</Tag>
              </div>
              <h2
                data-reveal
                className="mx-auto mt-6 max-w-4xl font-grotesk text-[clamp(2.4rem,7vw,6rem)] font-extrabold leading-[0.88] tracking-[-0.02em]"
              >
                Better customer engagement starts now
              </h2>
              <p
                data-reveal
                className="mx-auto mt-6 max-w-xl font-body text-lg text-white/90"
              >
                Join the enterprises moving billions of messages with AI-first
                communication across every channel.
              </p>
              <div
                data-reveal
                className="mt-9 flex flex-wrap items-center justify-center gap-4"
              >
                <BrutButton href="#top" tone="ghost">
                  Request Demo <ArrowUpRight className="size-4" />
                </BrutButton>
                <BrutButton href="#products" tone="ink">
                  Explore Products
                </BrutButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

const footerCols = [
  {
    head: "Channels",
    items: ["RCS", "WhatsApp", "SMS", "Voicebot", "Email", "Chatbots"],
  },
  {
    head: "Products",
    items: ["Broadcast", "Shortify", "Conversations", "Helo Verify", "Helo Convo"],
  },
  {
    head: "Industries",
    items: ["Banking", "Fintech", "Insurance", "Ecommerce", "Retail", "Utility"],
  },
  {
    head: "Company",
    items: ["About", "Life at Helo.ai", "News", "Privacy Policy", "Contact"],
  },
];

function Footer() {
  return (
    <footer className="border-t-[3px] border-[var(--ink)] bg-[var(--ink)] text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center border-2 border-white bg-[var(--red)] font-display text-lg text-white">
                h
              </span>
              <span className="font-grotesk text-2xl font-extrabold">
                helo<span className="text-[var(--red)]">.ai</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs font-body text-sm leading-relaxed text-white/60">
              25 years of enterprise communication, now AI-first. Engage
              customers faster, smarter and more effectively.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <img src="/images/googlePartner.svg" alt="Google Partner" className="h-10 rounded bg-white/95 px-2 py-1" />
              <img src="/images/metaPartner.svg" alt="Meta Partner" className="h-10 rounded bg-white/95 px-2 py-1" />
            </div>
          </div>

          {footerCols.map((col) => (
            <div key={col.head}>
              <h4 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--red)]">
                {col.head}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((it) => (
                  <li key={it}>
                    <a
                      href="#top"
                      className="font-body text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {it}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t-2 border-white/15 pt-6 sm:flex-row sm:items-center">
          <span className="font-mono text-[11px] uppercase tracking-widest text-white/50">
            © {new Date().getFullYear()} Helo.ai by VivaConnect · Reimagined concept
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-white/50">
            SMS · WhatsApp · RCS · Voice · Email
          </span>
        </div>
      </div>
    </footer>
  );
}

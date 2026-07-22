import { Megaphone, Link2, Bot, ArrowUpRight } from "lucide-react";
import { SectionLabel } from "./primitives";

const products = [
  {
    tag: "Broadcast",
    icon: Megaphone,
    title: "Smarter messaging at scale",
    body: "AI-powered automated campaigns across SMS, WhatsApp, RCS & Email. Right message, right time — maximum engagement, minimum cost.",
  },
  {
    tag: "Shortify",
    icon: Link2,
    title: "Branded, trackable short links",
    body: "Generate branded short URLs that boost click-through, cut SMS cost and surface real-time insight. Every link, measurable.",
  },
  {
    tag: "Conversations",
    icon: Bot,
    title: "AI chatbots for every channel",
    body: "Automate interactions across WhatsApp, SMS, Web & more with no-code intelligent bots. Instant, personalised, at scale.",
  },
];

export function Products() {
  return (
    <section
      id="products"
      className="relative overflow-hidden border-y-[3px] border-[var(--ink)] bg-[var(--ink)] py-20 text-white sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-[0.08]" />
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6">
        <SectionLabel index="// 02" title="Products" tone="white" />
        <h2
          data-reveal
          className="mt-5 max-w-3xl font-grotesk text-[clamp(2.2rem,5.5vw,4.5rem)] font-extrabold leading-[0.9] tracking-[-0.02em]"
        >
          The toolkit behind every{" "}
          <span className="text-[var(--red)]">great</span> conversation
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {products.map((p, i) => (
            <article
              key={p.tag}
              data-reveal
              className="group relative flex flex-col overflow-hidden border-[3px] border-white bg-[var(--ink)] p-7 transition-all duration-200 hover:-translate-y-1.5 hover:bg-[var(--red)]"
            >
              <div className="pointer-events-none absolute -right-4 -top-8 font-display text-[8rem] leading-none opacity-[0.06] transition-opacity group-hover:opacity-[0.14]">
                {String(i + 1).padStart(2, "0")}
              </div>
              <span className="grid size-14 place-items-center border-2 border-white bg-white/10 transition-colors group-hover:bg-white group-hover:text-[var(--red)]">
                <p.icon className="size-7" />
              </span>
              <span className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.3em] text-[var(--red)] transition-colors group-hover:text-white">
                {p.tag}
              </span>
              <h3 className="mt-2 font-grotesk text-2xl font-extrabold leading-tight sm:text-3xl">
                {p.title}
              </h3>
              <p className="mt-3 font-body leading-relaxed text-white/70 transition-colors group-hover:text-white/90">
                {p.body}
              </p>
              <a
                href="#cta"
                className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest"
              >
                Learn more <ArrowUpRight className="size-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

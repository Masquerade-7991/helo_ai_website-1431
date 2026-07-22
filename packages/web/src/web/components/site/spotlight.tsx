import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "./primitives";

const news = [
  {
    tag: "Launch",
    title: "Helo Convo: One platform for AI Chat & AI Voice",
    body: "Unveiled at the Meta WhatsApp Business Summit 2026 — unify chat and voice across 15+ channels and turn a single prompt into a live AI agent in five minutes.",
    featured: true,
  },
  {
    tag: "Policy",
    title: "WhatsApp username rollout paused in India",
    body: "Founder & MD Vikram Raichura on why the real issue for businesses isn't privacy — it's proving who's actually messaging you.",
    featured: false,
  },
  {
    tag: "Story",
    title: "From iVote to conversational AI",
    body: "How VivaConnect's missed-call iVote platform inspired the philosophy behind Helo.ai's AI conversations.",
    featured: false,
  },
];

export function Spotlight() {
  return (
    <section className="relative border-y-[3px] border-[var(--ink)] bg-[var(--ink)] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <SectionLabel index="// 05" title="Spotlight" tone="white" />
            <h2
              data-reveal
              className="mt-5 font-grotesk text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[0.9]"
            >
              What&apos;s in the <span className="text-[var(--red)]">spotlight</span>
            </h2>
          </div>
          <a
            href="#cta"
            className="hidden shrink-0 items-center gap-2 border-2 border-white px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-widest transition-colors hover:bg-white hover:text-[var(--ink)] sm:inline-flex"
          >
            More news <ArrowUpRight className="size-4" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {news.map((n) => (
            <a
              key={n.title}
              href="#cta"
              data-reveal
              className={`group flex flex-col justify-between border-[3px] p-7 transition-all duration-200 hover:-translate-y-1.5 ${
                n.featured
                  ? "border-[var(--ink)] bg-[var(--red)] shadow-brut-lg lg:col-span-1 lg:row-span-1"
                  : "border-white/25 bg-white/[0.03] hover:border-white hover:bg-white/[0.07]"
              }`}
            >
              <div>
                <span
                  className={`font-mono text-xs font-bold uppercase tracking-[0.3em] ${
                    n.featured ? "text-white" : "text-[var(--red)]"
                  }`}
                >
                  {n.tag}
                </span>
                <h3 className="mt-3 font-grotesk text-2xl font-extrabold leading-tight">
                  {n.title}
                </h3>
                <p
                  className={`mt-3 font-body text-sm leading-relaxed ${
                    n.featured ? "text-white/90" : "text-white/60"
                  }`}
                >
                  {n.body}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest group-hover:gap-3">
                Read more <ArrowUpRight className="size-4" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

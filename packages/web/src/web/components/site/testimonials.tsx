import { Quote } from "lucide-react";
import { SectionLabel } from "./primitives";

const testimonials = [
  {
    quote:
      "Using Helo.ai for our SMS and WhatsApp-led D2C campaigns, we scaled volumes over 18 months without a proportional increase in cost. WhatsApp Flows reduced our cost per appointment by 65% or more.",
    name: "Roch Dsilva",
    role: "Head – D2C & Marketing Technology, Aditya Birla Capital Digital",
    big: true,
  },
  {
    quote:
      "RCS let us go beyond traditional text — interactive, media-rich conversations. We reduced manual interventions by 60% and saw a 30% increase in conversion rates.",
    name: "Srikrishna Moorthy",
    role: "EVP, Kotak Mahindra Bank",
    big: false,
  },
  {
    quote:
      "Google RCS and SMS through Helo.ai has been a game-changer for our omni communication strategy. Seamless integration and reliable infrastructure. Highly recommended!",
    name: "Sandarbh Singh",
    role: "Deputy Manager, Bajaj Finance Ltd",
    big: false,
  },
  {
    quote:
      "Helo.ai helped us run promotional messaging in a more streamlined way through a simple interface and cost-effective service — better reachability, impactful communication.",
    name: "Shraddha Samant",
    role: "Sr. Officer, NKGSB Bank",
    big: false,
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative bg-[var(--bone)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <SectionLabel index="// 04" title="Client Stories" />
        <h2
          data-reveal
          className="mt-5 max-w-3xl font-grotesk text-[clamp(2.2rem,5.5vw,4.5rem)] font-extrabold leading-[0.9] tracking-[-0.02em]"
        >
          What our clients say <span className="text-[var(--red)]">about us</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              data-reveal
              className={`relative flex flex-col justify-between border-[3px] border-[var(--ink)] p-7 transition-transform duration-200 hover:-translate-y-1 ${
                t.big
                  ? "bg-[var(--red)] text-white shadow-brut-lg lg:col-span-2 lg:row-span-2"
                  : "bg-[var(--paper)] shadow-brut"
              }`}
            >
              <Quote
                className={`size-10 ${t.big ? "text-white/60" : "text-[var(--red)]"}`}
                fill="currentColor"
              />
              <blockquote
                className={`mt-4 font-grotesk font-semibold leading-snug ${
                  t.big ? "text-2xl sm:text-4xl" : "text-lg"
                }`}
              >
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  className={`grid size-11 place-items-center border-2 font-display text-lg ${
                    t.big
                      ? "border-white bg-white/15 text-white"
                      : "border-[var(--ink)] bg-[var(--red)] text-white"
                  }`}
                >
                  {t.name[0]}
                </span>
                <div>
                  <div className="font-grotesk font-bold leading-tight">
                    {t.name}
                  </div>
                  <div
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      t.big ? "text-white/70" : "text-[var(--ink)]/60"
                    }`}
                  >
                    {t.role}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

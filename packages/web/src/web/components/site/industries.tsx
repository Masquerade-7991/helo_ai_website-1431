import { useState } from "react";
import { Landmark, CircleDollarSign, Shield, ShoppingCart, Store, Zap } from "lucide-react";
import { SectionLabel } from "./primitives";

type Industry = {
  key: string;
  icon: typeof Landmark;
  points: { title: string; body: string }[];
};

const industries: Industry[] = [
  {
    key: "Banking",
    icon: Landmark,
    points: [
      { title: "Seamless loan processing", body: "Automate applications, verifications and approvals with AI-driven messaging for faster approvals." },
      { title: "Real-time transaction alerts", body: "Notify customers instantly about payments, withdrawals and account activity via secure messaging." },
      { title: "Fast & reliable OTPs", body: "Deliver 97% of OTPs within 10 seconds — 1.5% faster than industry benchmarks." },
      { title: "Fraud prevention & security", body: "Detect fraud instantly with AI alerts, OTP verification and Helo Verify authentication." },
    ],
  },
  {
    key: "Fintech",
    icon: CircleDollarSign,
    points: [
      { title: "Instant onboarding", body: "KYC, verification and account activation flows completed inside chat." },
      { title: "Payment nudges", body: "Automated reminders and confirmations that lift on-time repayment rates." },
      { title: "Conversational support", body: "Resolve balance, dispute and limit queries with AI agents 24/7." },
      { title: "Secure 2FA", body: "Low-latency OTPs and step-up auth across SMS, WhatsApp and Voice." },
    ],
  },
  {
    key: "Insurance",
    icon: Shield,
    points: [
      { title: "Policy renewals", body: "Automated renewal journeys with document collection over WhatsApp Flows." },
      { title: "Claims made simple", body: "Guide customers through claims step-by-step with rich media prompts." },
      { title: "Premium reminders", body: "Timely, personalised nudges that reduce lapses and churn." },
      { title: "Verified communication", body: "Branded, verified sender IDs build trust on every message." },
    ],
  },
  {
    key: "Ecommerce",
    icon: ShoppingCart,
    points: [
      { title: "Abandoned cart recovery", body: "Win back shoppers with timely RCS and WhatsApp campaigns." },
      { title: "Order & delivery updates", body: "Keep buyers informed with real-time, trackable notifications." },
      { title: "Conversational commerce", body: "Browse, pick and pay inside chat with interactive catalogs." },
      { title: "Post-purchase care", body: "Automate reviews, returns and re-engagement at scale." },
    ],
  },
  {
    key: "Retail",
    icon: Store,
    points: [
      { title: "Hyper-local offers", body: "Send store-specific promos that drive footfall and loyalty." },
      { title: "Loyalty programs", body: "Points, tiers and rewards managed over messaging." },
      { title: "Stock alerts", body: "Notify customers the moment a favourite is back in stock." },
      { title: "Feedback loops", body: "Capture NPS and reviews through quick conversational surveys." },
    ],
  },
  {
    key: "Utility",
    icon: Zap,
    points: [
      { title: "Bill notifications", body: "Automated billing, due-date and payment confirmation alerts." },
      { title: "Outage updates", body: "Proactive, real-time service and outage communication." },
      { title: "Self-serve support", body: "Voicebots and chatbots that resolve meter and account queries." },
      { title: "Green nudges", body: "Personalised usage insights that encourage efficient consumption." },
    ],
  },
];

export function Industries() {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <section id="industries" className="relative bg-[var(--bone)] bg-grid py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <SectionLabel index="// 03" title="Industries" />
        <h2
          data-reveal
          className="mt-5 max-w-3xl font-grotesk text-[clamp(2.2rem,5.5vw,4.5rem)] font-extrabold leading-[0.9] tracking-[-0.02em]"
        >
          Innovative solutions <span className="text-[var(--red)]">across</span> industries
        </h2>

        <div data-reveal className="mt-10 flex flex-wrap gap-2.5">
          {industries.map((ind, i) => (
            <button
              key={ind.key}
              onClick={() => setActive(i)}
              className={`inline-flex items-center gap-2 border-[3px] border-[var(--ink)] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-widest transition-all ${
                active === i
                  ? "bg-[var(--red)] text-white shadow-brut"
                  : "bg-[var(--paper)] hover:-translate-y-0.5 hover:shadow-brut-sm"
              }`}
            >
              <ind.icon className="size-4" />
              {ind.key}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative flex min-h-[220px] flex-col justify-between overflow-hidden border-[3px] border-[var(--ink)] bg-[var(--ink)] p-8 text-white shadow-brut-lg">
            <div className="pointer-events-none absolute -bottom-8 -right-6 opacity-10">
              <current.icon className="size-56" />
            </div>
            <current.icon className="size-14 text-[var(--red)]" />
            <div className="relative">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-white/60">
                Now viewing
              </span>
              <h3 className="mt-1 font-grotesk text-5xl font-extrabold">{current.key}</h3>
            </div>
          </div>

          <div key={active} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {current.points.map((p, i) => (
              <div
                key={p.title}
                className="group border-[3px] border-[var(--ink)] bg-[var(--paper)] p-5 shadow-brut transition-all duration-200 hover:-translate-y-1 hover:bg-[var(--red)] hover:text-white"
                style={{ animation: `fadeUp .5s ease ${i * 0.06}s both` }}
              >
                <span className="font-display text-2xl text-[var(--red)] transition-colors group-hover:text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="mt-2 font-grotesk text-xl font-extrabold leading-tight">
                  {p.title}
                </h4>
                <p className="mt-2 font-body text-sm leading-relaxed text-[var(--ink)]/70 transition-colors group-hover:text-white/90">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </section>
  );
}

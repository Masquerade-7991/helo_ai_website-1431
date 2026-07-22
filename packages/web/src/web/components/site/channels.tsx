import {
  MessagesSquare,
  MessageCircle,
  MessageSquareText,
  PhoneCall,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { SectionLabel, Tag } from "./primitives";

const channels = [
  {
    tag: "RCS",
    icon: MessagesSquare,
    title: "App-like chats, right inside SMS",
    body: "Verified sender IDs, rich media, carousels and buttons. Interactive conversations without an app install.",
    big: true,
  },
  {
    tag: "WhatsApp",
    icon: MessageCircle,
    title: "Automate at scale",
    body: "WhatsApp Business API with Flows, rich media and support automation for lasting relationships.",
    big: false,
  },
  {
    tag: "SMS",
    icon: MessageSquareText,
    title: "Secure & reliable",
    body: "AI-driven delivery, compliance and real-time tracking for OTPs, alerts and offers.",
    big: false,
  },
  {
    tag: "Voicebot",
    icon: PhoneCall,
    title: "No more press 1, then 2, then 9",
    body: "AI voicebots that resolve queries smartly, engage instantly and hand back real-time insight.",
    big: false,
  },
  {
    tag: "Email",
    icon: Mail,
    title: "Emails that don't get ghosted",
    body: "Automate, personalise and track. Opens, clicks and replies — measured for better engagement.",
    big: false,
  },
];

export function Channels() {
  return (
    <section
      id="channels"
      className="relative overflow-hidden bg-[var(--bone)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="// 01" title="Channels" />
            <h2
              data-reveal
              className="mt-5 max-w-2xl font-grotesk text-[clamp(2.2rem,5.5vw,4.5rem)] font-extrabold leading-[0.9] tracking-[-0.02em]"
            >
              Unified dashboard.
              <br />
              <span className="text-[var(--red)]">Omnichannel</span> reach.
            </h2>
          </div>
          <p
            data-reveal
            className="max-w-sm font-body text-base leading-relaxed text-[var(--ink)]/70"
          >
            One place to orchestrate every conversation. Switch channels, keep
            the context — powered by AI at every step.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {channels.map((c, i) => (
            <ChannelCard key={c.tag} c={c} index={i} />
          ))}
          <CtaCard />
        </div>
      </div>
    </section>
  );
}

function ChannelCard({
  c,
  index,
}: {
  c: (typeof channels)[number];
  index: number;
}) {
  return (
    <article
      data-reveal
      className={`group relative flex flex-col justify-between overflow-hidden border-[3px] border-[var(--ink)] p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-brut-lg ${
        c.big
          ? "bg-[var(--red)] text-white shadow-brut-lg md:col-span-2 md:row-span-1 lg:row-span-2"
          : "bg-[var(--paper)] shadow-brut"
      }`}
    >
      <div className="pointer-events-none absolute -right-6 -top-6 font-display text-[7rem] leading-none opacity-[0.07]">
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="relative">
        <div className="mb-5 flex items-center justify-between">
          <span
            className={`grid size-12 place-items-center border-2 ${
              c.big
                ? "border-white bg-white/15"
                : "border-[var(--ink)] bg-[var(--red)] text-white"
            }`}
          >
            <c.icon className="size-6" />
          </span>
          <Tag tone={c.big ? "white" : "red"}>{c.tag}</Tag>
        </div>
        <h3
          className={`font-grotesk font-extrabold tracking-tight ${
            c.big ? "text-3xl sm:text-4xl" : "text-2xl"
          }`}
        >
          {c.title}
        </h3>
        <p
          className={`mt-3 font-body leading-relaxed ${
            c.big ? "max-w-md text-white/85 text-lg" : "text-[var(--ink)]/70"
          }`}
        >
          {c.body}
        </p>
      </div>

      <a
        href="#cta"
        className={`relative mt-6 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest transition-transform group-hover:gap-3 ${
          c.big ? "text-white" : "text-[var(--red)]"
        }`}
      >
        Get started <ArrowUpRight className="size-4" />
      </a>
    </article>
  );
}

function CtaCard() {
  return (
    <article
      data-reveal
      className="glass-shine liquid-glass-red flex flex-col justify-between rounded-[28px] border-[3px] border-[var(--ink)] p-6 text-white shadow-brut"
    >
      <div>
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-white/80">
          + Chatbots, Push, Verify & more
        </span>
        <h3 className="mt-4 font-grotesk text-3xl font-extrabold leading-tight">
          15+ channels. One API.
        </h3>
      </div>
      <a
        href="#cta"
        className="mt-6 inline-flex w-fit items-center gap-2 border-2 border-white bg-white px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-[var(--ink)] transition-transform hover:-translate-y-0.5"
      >
        See all <ArrowUpRight className="size-4" />
      </a>
    </article>
  );
}

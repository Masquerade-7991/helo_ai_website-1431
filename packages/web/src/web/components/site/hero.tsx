import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  ArrowUpRight,
  MessageSquare,
  Phone,
  Mail,
  MessagesSquare,
} from "lucide-react";
import { ensureGsap } from "../../hooks/use-reveal";
import { BrutButton, Tag } from "./primitives";

const chips = [
  { label: "RCS", icon: MessagesSquare, cls: "top-[6%] left-[-4%] rotate-[-6deg]" },
  { label: "WhatsApp", icon: MessageSquare, cls: "top-[30%] right-[-6%] rotate-[5deg]" },
  { label: "Voice", icon: Phone, cls: "bottom-[24%] left-[-6%] rotate-[4deg]" },
  { label: "Email", icon: Mail, cls: "bottom-[6%] right-[2%] rotate-[-4deg]" },
];

export function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ensureGsap();
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set("[data-hero]", { opacity: 1, y: 0, clipPath: "none" });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from("[data-hero-tag]", { y: 20, opacity: 0, duration: 0.5 })
        .from(
          "[data-hero-word]",
          {
            yPercent: 115,
            duration: 0.9,
            stagger: 0.09,
            ease: "expo.out",
          },
          "-=0.2",
        )
        .from(
          "[data-hero-sub]",
          { y: 24, opacity: 0, duration: 0.6 },
          "-=0.5",
        )
        .from(
          "[data-hero-cta]",
          { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 },
          "-=0.4",
        )
        .from(
          "[data-hero-glass]",
          { scale: 0.9, opacity: 0, duration: 0.8, ease: "back.out(1.4)" },
          "-=0.8",
        )
        .from(
          "[data-hero-chip]",
          { scale: 0, opacity: 0, duration: 0.5, stagger: 0.08, ease: "back.out(2)" },
          "-=0.4",
        );

      // floating chips loop
      gsap.utils.toArray<HTMLElement>("[data-hero-chip]").forEach((el, i) => {
        gsap.to(el, {
          y: "+=14",
          duration: 2.4 + i * 0.3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={root}
      className="relative overflow-hidden bg-[var(--bone)] bg-grid pt-28 pb-16 sm:pt-36 lg:pb-24"
    >
      {/* red monolith slab bg */}
      <div className="pointer-events-none absolute -right-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rotate-12 bg-[var(--red)] opacity-90 blur-[2px]" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--red)]/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: copy */}
        <div>
          <div data-hero-tag className="mb-6 flex flex-wrap items-center gap-2">
            <Tag tone="red">25 Years · Now AI-First</Tag>
            <Tag>CPaaS / Omnichannel</Tag>
          </div>

          <h1 className="font-grotesk text-[clamp(2.8rem,8.5vw,7rem)] font-extrabold leading-[0.86] tracking-[-0.03em]">
            <span className="block overflow-hidden">
              <span data-hero-word className="inline-block">
                MESSAGES
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-word className="inline-block text-[var(--red)]">
                PERSONALISED
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-hero-word className="inline-block">
                FOR{" "}
                <span className="font-display text-stroke align-top text-[0.82em]">
                  BILLIONS
                </span>
              </span>
            </span>
          </h1>

          <p
            data-hero-sub
            className="mt-7 max-w-xl font-body text-lg leading-relaxed text-[var(--ink)]/80"
          >
            From startups to large enterprises — engage effectively across{" "}
            <b>SMS, WhatsApp, RCS, Voice bots, Chatbots & Email.</b> One unified
            dashboard. Endless reach. Powered by AI.
          </p>

          <div data-hero-cta className="mt-9 flex flex-wrap items-center gap-4">
            <BrutButton href="#cta" tone="red">
              Get Started <ArrowUpRight className="size-4" />
            </BrutButton>
            <BrutButton href="#channels" tone="ghost">
              Explore Channels
            </BrutButton>
          </div>

          <div
            data-hero-sub
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs font-bold uppercase tracking-widest text-[var(--ink)]/60"
          >
            <span>97% OTPs in &lt;10s</span>
            <span className="h-3 w-px bg-[var(--ink)]/30" />
            <span>15+ Channels</span>
            <span className="h-3 w-px bg-[var(--ink)]/30" />
            <span>Billions delivered</span>
          </div>
        </div>

        {/* Right: liquid glass device */}
        <div className="relative mx-auto w-full max-w-md">
          <div
            data-hero-glass
            className="glass-shine liquid-glass relative rounded-[36px] p-5"
          >
            <div className="rounded-[26px] border-2 border-[var(--ink)] bg-[var(--paper)] p-4 shadow-brut">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--ink)]/50">
                  Unified Inbox
                </span>
                <span className="flex gap-1">
                  <i className="size-2.5 rounded-full bg-[var(--red)]" />
                  <i className="size-2.5 rounded-full bg-[var(--ink)]" />
                  <i className="size-2.5 rounded-full bg-[var(--ink)]/30" />
                </span>
              </div>

              <Bubble side="in" channel="WhatsApp">
                Hi! Your loan is pre-approved. Book a slot?
              </Bubble>
              <Bubble side="out" channel="RCS">
                Yes — tomorrow 11 AM works.
              </Bubble>
              <Bubble side="in" channel="Voicebot">
                Booked. Sending OTP to confirm identity…
              </Bubble>

              <div className="mt-4 flex items-center gap-2 rounded-2xl border-2 border-[var(--ink)] bg-white px-3 py-2.5">
                <span className="font-mono text-xs text-[var(--ink)]/40">
                  Reply with AI…
                </span>
                <span className="ml-auto grid size-8 place-items-center rounded-full bg-[var(--red)] text-white">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
            </div>
          </div>

          {/* floating chips */}
          {chips.map((c) => (
            <div
              key={c.label}
              data-hero-chip
              className={`liquid-glass-red absolute z-10 flex items-center gap-2 rounded-2xl px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white ${c.cls}`}
            >
              <c.icon className="size-4" />
              {c.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bubble({
  side,
  channel,
  children,
}: {
  side: "in" | "out";
  channel: string;
  children: React.ReactNode;
}) {
  const out = side === "out";
  return (
    <div className={`mb-2.5 flex ${out ? "justify-end" : "justify-start"}`}>
      <div className="max-w-[80%]">
        <span
          className={`mb-1 block font-mono text-[9px] font-bold uppercase tracking-widest text-[var(--ink)]/40 ${
            out ? "text-right" : ""
          }`}
        >
          {channel}
        </span>
        <div
          className={`border-2 border-[var(--ink)] px-3 py-2 text-sm leading-snug ${
            out
              ? "rounded-2xl rounded-br-sm bg-[var(--red)] text-white"
              : "rounded-2xl rounded-bl-sm bg-white"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

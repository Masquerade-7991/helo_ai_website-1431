import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ensureGsap } from "../../hooks/use-reveal";

const stats = [
  { value: 97, suffix: "%", label: "OTPs delivered in < 10s" },
  { value: 25, suffix: "yrs", label: "Of enterprise communication" },
  { value: 15, suffix: "+", label: "Channels, one platform" },
  { value: 65, suffix: "%", label: "Lower cost per appointment*" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    ensureGsap();
    const el = ref.current;
    if (!el) return;
    const obj = { v: 0 };
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          v: value,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => setN(Math.round(obj.v)),
        }),
    });
    return () => st.kill();
  }, [value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-[var(--red)] py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-10" />
      <div className="relative mx-auto grid max-w-[1400px] grid-cols-2 gap-px border-[3px] border-[var(--ink)] bg-[var(--ink)] shadow-brut-lg lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col gap-2 bg-[var(--red)] p-7 sm:p-9"
          >
            <span className="font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-none tracking-tight">
              <Counter value={s.value} suffix={s.suffix} />
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-white/80">
              {s.label}
            </span>
          </div>
        ))}
      </div>
      <p className="relative mx-auto mt-4 max-w-[1400px] px-1 font-mono text-[10px] uppercase tracking-widest text-white/60">
        * Reported by Aditya Birla Capital Digital via WhatsApp Flows.
      </p>
    </section>
  );
}

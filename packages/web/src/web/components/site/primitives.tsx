import * as React from "react";
import { cn } from "@/lib/utils";

/** Neo-brutalist tag / mono label */
export function Tag({
  children,
  className,
  tone = "ink",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "ink" | "red" | "white";
}) {
  const tones = {
    ink: "border-[var(--ink)] text-[var(--ink)] bg-[var(--paper)]",
    red: "border-[var(--ink)] text-white bg-[var(--red)]",
    white: "border-white text-white bg-transparent",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border-2 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

type BtnProps = React.ComponentProps<"a"> & {
  tone?: "red" | "ink" | "ghost";
};

/** Magnetic neo-brutalist button */
export function BrutButton({
  children,
  className,
  tone = "red",
  ...props
}: BtnProps) {
  const ref = React.useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const tones = {
    red: "bg-[var(--red)] text-white shadow-brut hover:shadow-brut-lg",
    ink: "bg-[var(--ink)] text-white shadow-brut-red hover:shadow-brut-lg",
    ghost: "bg-[var(--paper)] text-[var(--ink)] shadow-brut hover:shadow-brut-lg",
  };

  return (
    <a
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 border-[3px] border-[var(--ink)] px-7 py-3.5 font-mono text-sm font-bold uppercase tracking-widest transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none",
        tones[tone],
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}

/** Section wrapper with mono index label */
export function SectionLabel({
  index,
  title,
  tone = "ink",
}: {
  index: string;
  title: string;
  tone?: "ink" | "white";
}) {
  const color = tone === "white" ? "text-white" : "text-[var(--ink)]";
  return (
    <div className={cn("flex items-center gap-4", color)} data-reveal>
      <span className="font-mono text-sm font-bold tracking-widest opacity-60">
        {index}
      </span>
      <span
        className={cn(
          "h-[2px] w-14",
          tone === "white" ? "bg-white" : "bg-[var(--ink)]",
        )}
      />
      <span className="font-mono text-sm font-bold uppercase tracking-[0.3em]">
        {title}
      </span>
    </div>
  );
}

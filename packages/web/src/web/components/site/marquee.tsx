const logos = [
  "logo_aditya_birla",
  "logo_axis_bank",
  "logo_tata_power",
  "logo_kotak",
  "logo_hdfc_bank",
  "logo_reliance_digital",
  "logo_bandhan_bank",
  "logo_bajaj_finserv",
  "logo_mahindra_finance",
  "logo_asian_paints",
  "logo_adani_electricity",
  "logo_j_and_k_bank",
];

export function TrustMarquee() {
  const row = [...logos, ...logos];
  return (
    <section className="relative border-y-[3px] border-[var(--ink)] bg-[var(--ink)] py-5">
      <div className="mb-4 flex items-center justify-center gap-4 px-4">
        <span className="h-[2px] w-10 bg-[var(--red)]" />
        <span className="text-center font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-white/70">
          Trusted by enterprises moving billions of messages
        </span>
        <span className="h-[2px] w-10 bg-[var(--red)]" />
      </div>
      <div className="relative flex overflow-hidden">
        <div className="marquee-track flex shrink-0 items-center gap-12 pr-12">
          {row.map((l, i) => (
            <div
              key={i}
              className="grid h-12 w-28 shrink-0 place-items-center"
              title={l}
            >
              <img
                src={`/images/${l}.svg`}
                alt={l}
                className="max-h-8 max-w-full object-contain opacity-90 brightness-0 invert"
              />
            </div>
          ))}
        </div>
        <div className="marquee-track flex shrink-0 items-center gap-12 pr-12" aria-hidden>
          {row.map((l, i) => (
            <div key={`b${i}`} className="grid h-12 w-28 shrink-0 place-items-center">
              <img
                src={`/images/${l}.svg`}
                alt=""
                className="max-h-8 max-w-full object-contain opacity-90 brightness-0 invert"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

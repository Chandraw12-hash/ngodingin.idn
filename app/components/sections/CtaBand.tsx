"use client";

import { useLang } from "../../../lib/i18n";

const WA_HREF =
  "https://wa.me/6282319216326?text=Halo%2C%20saya%20ingin%20konsultasi%20gratis";

const GRID_BG = {
  backgroundColor: "#033a68",
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
  backgroundSize: "40px 40px",
};

export default function CtaBand() {
  const { t } = useLang();
  const c = t.cta;

  return (
    <section
      id="kontak"
      aria-labelledby={c.headingId}
      style={GRID_BG}
      className="scroll-mt-[72px] border-t border-white/15 text-white"
    >
      <div className="mx-auto max-w-[1080px] px-5 py-20 md:py-24 text-center">
        <h2
          id={c.headingId}
          className="mx-auto max-w-[720px] text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-white"
        >
          {c.title}
        </h2>

        <p className="mx-auto mt-6 max-w-[56ch] text-[16px] leading-relaxed text-white/85">{c.desc}</p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={WA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={c.waAria}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-white px-8 text-[16px] font-semibold text-[#033a68] hover:bg-[#f2f7fb] sm:w-auto"
          >
            {c.primary}
          </a>
          <a
            href="#harga"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] border border-white/60 px-8 text-[16px] font-semibold text-white hover:bg-white/10 sm:w-auto"
          >
            {c.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}

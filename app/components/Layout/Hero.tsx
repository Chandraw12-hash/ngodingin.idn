"use client";

import { useLang } from "../../../lib/i18n";

const WA_HREF =
  "https://wa.me/6282319216326?text=Halo%2C%20saya%20ingin%20konsultasi%20gratis";

const COPY = {
  id: {
    title: ["Bangun", "kredibilitas", "bisnis lewat", "website"],
    desc: "Desain dan pengembangan website untuk UMKM dan sekolah, dari konsultasi hingga online.",
    primary: "Konsultasi Gratis",
    secondary: "Lihat Portfolio",
  },
  en: {
    title: ["Build", "credibility", "with a better", "website"],
    desc: "Website design and development for small businesses and schools, from first consultation to launch.",
    primary: "Free Consultation",
    secondary: "View Portfolio",
  },
};

const line = (size: number, alpha: number) =>
  `linear-gradient(rgba(255,255,255,${alpha}) 1px, transparent 1px) 0 0 / 100% ${size}px,
   linear-gradient(90deg, rgba(255,255,255,${alpha}) 1px, transparent 1px) 0 0 / ${size}px 100%`;

const BACKGROUND = `${line(80, 0.18)}, ${line(16, 0.05)},
  radial-gradient(circle at 76% 38%, rgba(0,148,255,0.35) 0%, rgba(0,122,217,0.25) 25%, rgba(0,102,184,0.2) 50%, rgba(3,58,104,0) 100%),
  linear-gradient(180deg, #0066b8 0%, #033a68 100%)`;

export default function Hero() {
  const { lang } = useLang();
  const c = COPY[lang];
  const mark = "inline-block bg-white px-2 text-[#0066b8]";

  return (
    <section
      id="beranda"
      aria-labelledby="hero-heading"
      style={{ background: BACKGROUND }}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-24 pt-32 text-center text-white"
    >
      <svg
        aria-hidden
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMinYMax slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g fill="none" stroke="white" strokeOpacity="0.12">
          {[150, 300, 450].map((r) => (
            <path key={r} d={`M0 ${600 - r} A${r} ${r} 0 0 1 ${r} 600`} />
          ))}
          <path
            strokeDasharray="3 5"
            d="M0 600L1159 289M0 600L1039 0M0 600L849 -249M0 600L600 -439"
          />
        </g>
        <g fill="white" fillOpacity="0.35" fontSize="11">
          <text x="148" y="562">15°</text>
          <text x="133" y="524">30°</text>
          <text x="109" y="492">45°</text>
          <text x="78" y="468">60°</text>
        </g>
      </svg>

      <div className="relative mx-auto w-full max-w-[1080px]">
        <h1
          id="hero-heading"
          className="mx-auto max-w-[14ch] text-[clamp(2.25rem,7vw,4.5rem)] font-medium leading-[1.3] tracking-[-0.02em]"
        >
          {c.title[0]} <span className={mark}>{c.title[1]}</span> {c.title[2]}{" "}
          <span className={mark}>{c.title[3]}</span>
        </h1>

        <p className="mx-auto mt-6 max-w-[44ch] text-[16px] leading-relaxed text-white/90 md:text-[18px]">
          {c.desc}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={WA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-white px-8 text-[16px] font-semibold text-[#033a68] hover:bg-[#f2f7fb] sm:w-auto"
          >
            {c.primary}
          </a>
          <a
            href="#portfolio"
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[8px] border border-white/60 px-8 text-[16px] font-semibold text-white hover:bg-white/10 sm:w-auto"
          >
            {c.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}

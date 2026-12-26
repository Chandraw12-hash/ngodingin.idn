"use client";

import { useLang } from "../../../lib/i18n";
import { Section } from "../ui/Section";

const WA_HREF =
  "https://wa.me/6282319216326?text=Halo%2C%20saya%20ingin%20konsultasi%20gratis";

export default function About() {
  const { t } = useLang();
  const a = t.about;

  return (
    <Section id="tentang" tone="blue" labelledBy={a.headingId}>
      <div className="mx-auto max-w-[720px] text-center">
        <h2 id={a.headingId} className="text-[clamp(1.75rem,4vw,2.5rem)] font-semibold tracking-[-0.02em] text-white">
          {a.title}
        </h2>
        <p className="mt-4 text-[16px] leading-relaxed text-white/85">{a.subtitle}</p>
        <p className="mt-6 text-[16px] leading-relaxed text-white/85">{a.p1}</p>
        <p className="mt-4 text-[16px] leading-relaxed text-white/85">{a.p2}</p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href={WA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={a.cta2Aria}
            className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-white px-8 text-[16px] font-semibold text-[#033a68] hover:bg-[#f2f7fb]"
          >
            {a.cta2}
          </a>
          <a
            href="#harga"
            className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border border-white/60 px-8 text-[16px] font-semibold text-white hover:bg-white/10"
          >
            {a.cta1}
          </a>
        </div>
      </div>

      <ul
        aria-label={a.valuesAria}
        className="mt-12 grid gap-8 border-t border-white/15 pt-10 text-center sm:grid-cols-2 lg:grid-cols-4"
      >
        {a.values.map((value) => (
          <li key={value.title}>
            <h3 className="text-[18px] font-semibold text-white">{value.title}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-white/80">{value.desc}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

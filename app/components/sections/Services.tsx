"use client";

import { Check } from "lucide-react";
import { useLang } from "../../../lib/i18n";
import { Section, SectionHeading } from "../ui/Section";

export default function Services() {
  const { t, lang } = useLang();
  const s = t.services;
  const ask = lang === "id" ? "Tanya layanan ini" : "Ask about this";
  const greeting = lang === "id" ? "Halo, saya ingin tanya soal" : "Hi, I want to ask about";

  return (
    <Section id="layanan" tone="blue" labelledBy={s.headingId}>
      <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <SectionHeading id={s.headingId} title={s.title} subtitle={s.subtitle} tone="blue" align="left" />

          <p className="text-[14px] font-semibold text-white/80">{s.includedLabel}</p>
          <ul aria-label={s.includedAria} className="mt-4 space-y-3 text-[15px] text-white/90">
            {s.included.map((label) => (
              <li key={label} className="flex items-center gap-3">
                <Check size={16} aria-hidden className="shrink-0 text-[#0094ff]" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <ul aria-label={s.listLabel} className="divide-y divide-white/15 border-y border-white/15">
          {s.items.map((item) => (
            <li key={item.title} className="py-8">
              <h3 className="text-[20px] font-semibold text-white">{item.title}</h3>
              <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-white/85">{item.desc}</p>
              <a
                href={`https://wa.me/6282319216326?text=${encodeURIComponent(`${greeting} ${item.title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${ask}: ${item.title}`}
                className="mt-4 inline-flex min-h-[44px] items-center text-[15px] font-semibold text-white underline underline-offset-4"
              >
                {ask}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

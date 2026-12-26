"use client";

import { Plus } from "lucide-react";
import { useLang } from "../../../lib/i18n";
import { Section, SectionHeading } from "../ui/Section";

const WA_HREF =
  "https://wa.me/6282319216326?text=Halo%2C%20saya%20mau%20tanya%20lebih%20lanjut%20soal%20pembuatan%20website.";

export default function FAQ() {
  const { t } = useLang();
  const f = t.faq;

  return (
    <Section id="faq" tone="white" labelledBy={f.headingId} containerClassName="max-w-[1080px]">
      <SectionHeading id={f.headingId} title={f.title} subtitle={f.subtitle} tone="white" />

      <div className="mx-auto max-w-[760px]">
        <div className="overflow-hidden rounded-[12px] border border-[#d7e3f0] bg-white">
          {f.items.map((item, i) => (
            <details key={item.q} open={i === 0} className="group border-b border-[#d7e3f0] last:border-b-0">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-[16px] font-semibold text-[#033a68] [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <Plus size={20} aria-hidden className="shrink-0 text-[#0066b8] transition-transform group-open:rotate-45" />
              </summary>
              <p className="px-6 pb-5 text-[15px] leading-relaxed text-[#033a68]/80">{item.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={WA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={f.ctaAria}
            className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-[#033a68] px-8 text-[16px] font-semibold text-white hover:bg-[#0066b8]"
          >
            {f.cta}
          </a>
        </div>
      </div>
    </Section>
  );
}

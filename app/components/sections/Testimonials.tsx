"use client";

import { useLang } from "../../../lib/i18n";
import { Section, SectionHeading } from "../ui/Section";

export default function Testimonials() {
  const { t } = useLang();
  const c = t.testimonials;

  return (
    <Section id="testimoni" tone="white" labelledBy={c.headingId}>
      <SectionHeading id={c.headingId} title={c.title} subtitle={c.subtitle} tone="white" />

      <ul aria-label={c.listLabel} className="grid gap-6 md:grid-cols-3">
        {c.items.map((item) => (
          <li key={item.name} className="rounded-[12px] border border-[#d7e3f0] bg-white p-6 md:p-8">
            <p className="text-[13px] font-medium text-[#0066b8]">{item.role}</p>
            <h3 className="mt-3 text-[20px] font-semibold leading-snug text-[#033a68]">{item.name}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#033a68]/80">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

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
          <li key={item.name}>
            <figure className="flex h-full flex-col rounded-[12px] border border-[#d7e3f0] bg-white p-6 md:p-8">
              <blockquote className="flex-1 text-[16px] leading-relaxed text-[#033a68]/85">
                &ldquo;{item.text}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-[#d7e3f0] pt-4">
                <p className="text-[15px] font-semibold text-[#033a68]">{item.name}</p>
                <p className="mt-1 text-[14px] text-[#033a68]/70">{item.role}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}

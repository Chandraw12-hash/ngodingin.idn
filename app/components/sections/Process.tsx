"use client";

import { useLang } from "../../../lib/i18n";
import { Section, SectionHeading } from "../ui/Section";

const DURATION_NOTE = {
  id: [
    { label: "Mahasiswa", value: "≤ 1 minggu" },
    { label: "Standar", value: "≤ 3 minggu" },
    { label: "Profesional", value: "Tergantung fitur" },
  ],
  en: [
    { label: "Student", value: "≤ 1 week" },
    { label: "Standard", value: "≤ 3 weeks" },
    { label: "Professional", value: "Depends on features" },
  ],
};

export default function Process() {
  const { t, lang } = useLang();
  const p = t.process;

  return (
    <Section id="proses" tone="blue" labelledBy={p.headingId} containerClassName="max-w-[1080px]">
      <SectionHeading id={p.headingId} title={p.title} subtitle={p.subtitle} tone="blue" />

      <div className="mx-auto max-w-[720px]">
        <ul aria-label={p.listLabel} className="mb-10 grid gap-4 border border-white/15 rounded-[12px] p-6 sm:grid-cols-3">
          {DURATION_NOTE[lang].map((item) => (
            <li key={item.label} className="text-center">
              <p className="text-[14px] text-white/75">{item.label}</p>
              <p className="mt-1 text-[16px] font-semibold text-white">{item.value}</p>
            </li>
          ))}
        </ul>

        <ol aria-label={p.listLabel}>
          {p.steps.map((step, i) => (
            <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
              {i < p.steps.length - 1 && (
                <span aria-hidden className="absolute bottom-0 left-[19px] top-10 w-px bg-white/20" />
              )}

              <span
                aria-hidden
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[15px] font-semibold text-[#033a68]"
              >
                {i + 1}
              </span>

              <div className="pt-1">
                <h3 className="text-[20px] font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/85">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

"use client";

import { Check } from "lucide-react";
import { useLang } from "../../../lib/i18n";
import { Section, SectionHeading } from "../ui/Section";

const WA_NUMBER = "6282319216326";

const DURATION = {
  id: ["Selesai dalam ≤ 1 minggu", "Selesai dalam ≤ 3 minggu", "Lama pengerjaan tergantung fitur"],
  en: ["Completed in ≤ 1 week", "Completed in ≤ 3 weeks", "Timeline depends on features"],
};

const CUSTOM_NOTE = {
  id: "Makin banyak dan rumit fiturnya, makin lama waktunya. Estimasi waktu dan biaya kamu dapatkan setelah konsultasi, sebelum pengerjaan dimulai.",
  en: "More features and complexity need more time. You get a time and cost estimate after the consultation, before work begins.",
};

export default function Pricing() {
  const { t, lang } = useLang();
  const p = t.pricing;

  return (
    <Section id="harga" tone="white" labelledBy={p.headingId}>
      <SectionHeading id={p.headingId} title={p.title} subtitle={p.subtitle} tone="white" />

      <ul aria-label={p.listLabel} className="grid items-stretch gap-6 lg:grid-cols-3">
        {p.plans.map((plan, i) => {
          const isCustom = i === 2;
          const popular = plan.popular;

          return (
            <li
              key={plan.name}
              className={`flex flex-col rounded-[12px] border p-6 md:p-8 ${
                popular
                  ? "order-first border-[#033a68] bg-[#033a68] text-white lg:order-none"
                  : "border-[#d7e3f0] bg-white text-[#033a68]"
              }`}
            >
              <p className={`min-h-[20px] text-[13px] font-semibold ${popular ? "text-[#9fd3ff]" : "text-[#0066b8]"}`}>
                {popular ? p.popularNote : "\u00A0"}
              </p>
              <h3 className="mt-2 text-[20px] font-semibold">{plan.name}</h3>
              <p className={`mt-2 text-[15px] leading-relaxed ${popular ? "text-white/85" : "text-[#033a68]/75"}`}>
                {plan.description}
              </p>

              <div className="mt-6">
                <p className="text-[2.5rem] font-bold leading-none tracking-[-0.03em]">
                  {isCustom ? "Custom" : plan.price}
                  {!isCustom && (
                    <span className={`ml-1 text-[16px] font-medium tracking-normal ${popular ? "text-white/80" : "text-[#033a68]/70"}`}>
                      {plan.unit}
                    </span>
                  )}
                </p>
                <p className={`mt-3 text-[15px] font-semibold ${popular ? "text-white" : "text-[#033a68]"}`}>
                  {DURATION[lang][i]}
                </p>
                {isCustom && (
                  <p className={`mt-3 text-[14px] leading-relaxed ${popular ? "text-white/80" : "text-[#033a68]/75"}`}>
                    {CUSTOM_NOTE[lang]}
                  </p>
                )}
              </div>

              <ul className={`my-6 flex-1 space-y-3 border-t pt-6 text-[15px] ${popular ? "border-white/20" : "border-[#d7e3f0]"}`}>
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={16} className={`mt-0.5 shrink-0 ${popular ? "text-[#9fd3ff]" : "text-[#0066b8]"}`} aria-hidden />
                    <span className={popular ? "text-white/90" : "text-[#033a68]/85"}>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(plan.waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.ctaAria}: ${plan.name}`}
                className={`inline-flex min-h-[48px] items-center justify-center rounded-[8px] px-6 text-[15px] font-semibold transition-colors ${
                  popular
                    ? "bg-white text-[#033a68] hover:bg-[#f2f7fb]"
                    : "bg-[#033a68] text-white hover:bg-[#0066b8]"
                }`}
              >
                {isCustom ? (lang === "id" ? "Konsultasi Dulu" : "Talk to Us") : p.cta}
              </a>
            </li>
          );
        })}
      </ul>

      <p className="mt-8 text-center text-[14px] leading-relaxed text-[#033a68]/70">{p.footnote}</p>
    </Section>
  );
}

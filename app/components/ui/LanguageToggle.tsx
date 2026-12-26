"use client";

import { useLang } from "../../../lib/i18n";
import type { Lang } from "../../../lib/dict";

const OPTIONS: { code: Lang; label: string }[] = [
  { code: "id", label: "ID" },
  { code: "en", label: "EN" },
];

interface LanguageToggleProps {
  className?: string;
  size?: "sm" | "md";
  tone?: "light" | "dark";
}

export default function LanguageToggle({
  className = "",
  size = "md",
  tone = "light",
}: LanguageToggleProps) {
  const { lang, setLang, t } = useLang();
  const pad = size === "sm" ? "px-2" : "px-3";
  const activeClass = tone === "dark" ? "text-white" : "text-[#033a68]";
  const inactiveClass =
    tone === "dark" ? "text-white/65 hover:text-white" : "text-[#033a68]/55 hover:text-[#033a68]";
  const divider = tone === "dark" ? "bg-white/30" : "bg-[#033a68]/20";

  return (
    <div
      role="group"
      aria-label={t.nav.langGroup}
      className={`inline-flex items-center ${className}`}
    >
      {OPTIONS.map(({ code, label }, i) => {
        const active = lang === code;
        return (
          <span key={code} className="inline-flex items-center">
            {i > 0 && <span aria-hidden className={`mx-0.5 h-4 w-px ${divider}`} />}
            <button
              type="button"
              onClick={() => setLang(code)}
              aria-pressed={active}
              aria-label={code === "id" ? "Bahasa Indonesia" : "English"}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center ${pad} text-[13px] font-semibold tracking-[0.04em] transition-colors ${
                active ? activeClass : inactiveClass
              }`}
            >
              {label}
            </button>
          </span>
        );
      })}
    </div>
  );
}

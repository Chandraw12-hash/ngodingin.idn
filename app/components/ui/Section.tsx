/**
 * Shared section primitives.
 * - Backgrounds: "blue" (solid #033a68) | "white" (solid white) | "grid" (blue grid, for Hero/CTA only)
 * - Content width: max 1080px, centered
 * - Vertical padding: multiples of 8px
 */
export type SectionTone = "blue" | "white" | "grid";

export const sectionToneClass: Record<SectionTone, string> = {
  blue: "bg-[#033a68] text-white",
  white: "bg-white text-[#033a68]",
  grid: "text-white",
};

export const GRID_BG: React.CSSProperties = {
  backgroundColor: "#033a68",
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
  backgroundSize: "40px 40px",
};

export function Section({
  id,
  tone,
  labelledBy,
  children,
  className = "",
  containerClassName = "",
  border = true,
}: {
  id?: string;
  tone: SectionTone;
  labelledBy: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  border?: boolean;
}) {
  const borderClass =
    tone === "white" ? "border-t border-[#033a68]/10" : "border-t border-white/15";
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      style={tone === "grid" ? GRID_BG : undefined}
      className={[
        "scroll-mt-[72px]",
        sectionToneClass[tone],
        border ? borderClass : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={["mx-auto max-w-[1080px] px-5 py-16 md:py-24", containerClassName].filter(Boolean).join(" ")}>
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  id,
  title,
  subtitle,
  tone,
  align = "center",
}: {
  id: string;
  title: string;
  subtitle?: string;
  tone: SectionTone;
  align?: "center" | "left";
}) {
  const alignClass = align === "center" ? "text-center" : "text-left";
  const subtitleClass = align === "center" ? "mx-auto" : "";
  const muted = tone === "white" ? "text-[#033a68]/80" : "text-white/85";
  return (
    <header className={`mb-10 md:mb-12 ${alignClass}`}>
      <h2
        id={id}
        className="text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em]"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-4 max-w-[56ch] text-[16px] leading-relaxed ${muted} ${subtitleClass}`}>
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}

interface SectionHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
  id?: string;
}

export default function SectionHeader({ kicker, title, subtitle, id }: SectionHeaderProps) {
  return (
    <div className="mb-10 md:mb-12">
      <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0066b8]">
        {kicker}
      </p>
      <h2
        id={id}
        className="mt-3 max-w-[24ch] text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-tight tracking-[-0.02em] text-[#033a68]"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-[#033a68]/80">
          {subtitle}
        </p>
      )}
    </div>
  );
}

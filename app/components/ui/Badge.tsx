import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export default function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[8px] border border-[#d7e3f0] bg-[#f2f7fb] px-3 py-1 text-[13px] font-medium text-[#033a68] ${className || ""}`}
    >
      {children}
    </span>
  );
}

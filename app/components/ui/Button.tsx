import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline";
  href?: string;
  className?: string;
}

export default function Button({ children, variant = "primary", href, className }: ButtonProps) {
  const base = "inline-flex min-h-[48px] items-center justify-center rounded-[8px] px-6 text-[16px] font-semibold transition-colors";
  const variants = {
    primary: "bg-[#033a68] text-white hover:bg-[#0066b8]",
    outline: "border border-[#033a68] text-[#033a68] hover:bg-[#f2f7fb]",
  };

  const classes = `${base} ${variants[variant]} ${className || ""}`;

  if (href) {
    return <a href={href} className={classes}>{children}</a>;
  }

  return <button className={classes}>{children}</button>;
}


import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href: string;
  variant?: "dark" | "light";
}

export default function Button({
  children,
  href,
  variant = "dark",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5";

  const variantStyles =
    variant === "dark"
      ? "bg-[#14212d] !text-white hover:bg-[#34495c]"
      : "bg-[#f0efed] !text-[#30343a] hover:bg-[#e6e4e1]";

  return (
    <a
      href={href}
      className={`${baseStyles} ${variantStyles}`}
    >
      {children}
    </a>
  );
}

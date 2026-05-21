import { cn } from "@/lib/utils/cn";
import { type ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "solid" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  className?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "solid", className, children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-sans text-sm tracking-wider uppercase transition-colors duration-300 cursor-pointer disabled:opacity-40 disabled:pointer-events-none";

    const variants: Record<ButtonVariant, string> = {
      solid: [
        "px-8 py-3 rounded-sm",
        "bg-[oklch(0.75_0.12_82)] text-[oklch(0.13_0.025_145)]",
        "hover:bg-[oklch(0.84_0.10_85)]",
      ].join(" "),

      ghost: [
        "px-0 py-1",
        "text-[oklch(0.75_0.12_82)]",
        "btn-ghost",
      ].join(" "),
    };

    return (
      <button ref={ref} className={cn(base, variants[variant], className)} {...props}>
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";

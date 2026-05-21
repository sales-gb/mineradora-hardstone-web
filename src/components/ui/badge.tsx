import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block text-xs tracking-widest uppercase font-sans",
        "px-3 py-1 rounded-sm",
        "border border-stone-600",
        "text-[oklch(0.55_0.04_145)]",
        className,
      )}
    >
      {children}
    </span>
  );
}

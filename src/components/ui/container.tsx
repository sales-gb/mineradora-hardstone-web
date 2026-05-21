import { cn } from "@/lib/utils/cn";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("max-w-[1280px] mx-auto px-6 md:px-12 lg:px-16", className)}>
      {children}
    </div>
  );
}

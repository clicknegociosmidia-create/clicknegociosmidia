import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({ eyebrow, title, subtitle, align = "left", as = "h2", className }: Props) {
  const Tag = as;
  return (
    <div className={cn("max-w-3xl space-y-4", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className="text-balance font-display text-3xl font-extrabold uppercase leading-[1.02] md:text-5xl">
        {title}
      </Tag>
      {subtitle && <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

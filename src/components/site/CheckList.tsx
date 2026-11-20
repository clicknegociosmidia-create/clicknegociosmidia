import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function CheckList({ items, columns = 2, className }: { items: string[]; columns?: 1 | 2 | 3; className?: string }) {
  return (
    <ul className={cn("grid gap-3", columns === 2 && "sm:grid-cols-2", columns === 3 && "sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-card/60 px-4 py-3.5 text-sm font-medium">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
            <Check className="size-3" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

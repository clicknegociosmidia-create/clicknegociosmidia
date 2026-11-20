import { Info } from "lucide-react";
import type { ReactNode } from "react";

export function CustomQuoteNote({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-primary/30 bg-primary/10 p-5 text-sm leading-relaxed">
      <Info className="mt-0.5 size-5 shrink-0 text-primary" />
      <div>{children}</div>
    </div>
  );
}

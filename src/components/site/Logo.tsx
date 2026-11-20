import { Link } from "@tanstack/react-router";
import { MousePointerClick } from "lucide-react";

export function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="Click Negócios Mídia — início">
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-brand text-foreground shadow-glow transition-transform group-hover:rotate-[-8deg]">
        <MousePointerClick className="size-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-extrabold tracking-tight">click</span>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
          negócios mídia
        </span>
      </span>
    </Link>
  );
}

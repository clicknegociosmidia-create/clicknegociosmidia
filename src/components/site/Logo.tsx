import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { MEDIA } from "@/lib/media";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <Link to="/" className="shrink-0" aria-label="Click Negócios Mídia — início">
      <img
        src={MEDIA.logo}
        alt="Click Negócios Mídia"
        width={800}
        height={395}
        className={cn("w-auto transition-transform hover:scale-105", size === "md" ? "h-16" : "h-24")}
      />
    </Link>
  );
}

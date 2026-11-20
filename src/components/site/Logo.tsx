import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-click-negocios-midia.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <Link to="/" className="shrink-0" aria-label="Click Negócios Mídia — início">
      <img
        src={logo.url}
        alt="Click Negócios Mídia"
        width={738}
        height={528}
        className={cn("w-auto transition-transform hover:scale-105", size === "md" ? "h-16" : "h-24")}
      />
    </Link>
  );
}

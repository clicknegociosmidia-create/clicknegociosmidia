import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-click-negocios-midia-v2.png.asset.json";
import { cn } from "@/lib/utils";
import { assetUrl } from "@/lib/assets";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <Link to="/" className="shrink-0" aria-label="Click Negócios Mídia — início">
      <img
        src={assetUrl(logo)}
        alt="Click Negócios Mídia"
        width={722}
        height={512}
        className={cn("w-auto transition-transform hover:scale-105", size === "md" ? "h-16" : "h-24")}
      />
    </Link>
  );
}

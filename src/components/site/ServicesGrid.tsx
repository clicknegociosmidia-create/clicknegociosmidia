import { Link } from "@tanstack/react-router";
import { AppWindow, ArrowUpRight, Clapperboard, Globe, Megaphone, PanelsTopLeft, Smartphone, Sparkles, Users } from "lucide-react";
import { SERVICES, type ServiceKey } from "@/lib/site";

const ICONS: Record<ServiceKey, typeof Clapperboard> = {
  video: Clapperboard,
  reels: Smartphone,
  ads: Megaphone,
  ugc: Users,
  social: Sparkles,
  site: Globe,
  landing: PanelsTopLeft,
  app: AppWindow,
};

export function ServicesGrid() {
  return (
    <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
      {SERVICES.map((s) => {
        const Icon = ICONS[s.key];
        const main = s.key === "video";
        return (
          <Link key={s.key} to={s.to} className="group relative flex min-h-56 flex-col justify-between gap-6 bg-background p-6 transition-colors hover:bg-muted">
            <div className="flex items-start justify-between">
              <span className={main ? "grid size-12 place-items-center rounded-2xl bg-gradient-orange text-primary-foreground" : s.group === "digital" ? "grid size-12 place-items-center rounded-2xl bg-secondary text-secondary-foreground" : "grid size-12 place-items-center rounded-2xl bg-accent text-accent-foreground"}>
                <Icon className="size-6" />
              </span>
              <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
            </div>
            <div className="space-y-2">
              {main && <span className="inline-block rounded-full bg-primary/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">Carro-chefe</span>}
              <h3 className="font-display text-xl font-extrabold">{s.name}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.short}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

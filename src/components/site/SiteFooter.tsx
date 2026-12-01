import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, Youtube } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { EMAIL, NAV_LINKS, SERVICES, SOCIAL_PROFILES, type SocialKey } from "@/lib/site";
import { Logo } from "./Logo";
import { TikTokIcon } from "./TikTokIcon";

const SOCIAL_ICONS: Record<SocialKey, ComponentType<SVGProps<SVGSVGElement>>> = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  tiktok: TikTokIcon,
};

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm space-y-4">
          <Logo size="lg" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Produção audiovisual, marketing digital e desenvolvimento de soluções digitais para negócios.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {SOCIAL_PROFILES.map(({ key, label, href }) => {
              const Icon = SOCIAL_ICONS[key];
              return (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-110"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
            <a
              href={`mailto:${EMAIL}`}
              aria-label="E-mail"
              title="E-mail"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-110"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
        <div>
          <h3 className="eyebrow mb-4">Serviços</h3>
          <ul className="space-y-2 text-sm">
            {SERVICES.map((s) => (
              <li key={s.key}>
                <Link to={s.to} className="text-muted-foreground hover:text-foreground">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow mb-4">Navegação</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="text-muted-foreground hover:text-foreground">Início</Link></li>
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-muted-foreground hover:text-foreground">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-xs text-muted-foreground">
        <div className="container-site flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p>© {new Date().getFullYear()} Click Negócios Mídia. Todos os direitos reservados.</p>
          <nav className="flex items-center gap-5">
            <Link to="/privacidade" className="hover:text-foreground">
              Política de Privacidade
            </Link>
            <Link to="/termos" className="hover:text-foreground">
              Termos e Condições
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

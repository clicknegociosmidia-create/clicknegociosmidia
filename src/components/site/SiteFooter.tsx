import { Link } from "@tanstack/react-router";
import { NAV_LINKS, SERVICES } from "@/lib/site";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm space-y-4">
          <Logo size="lg" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Produção audiovisual, marketing digital e desenvolvimento de soluções digitais para negócios.
          </p>
          <SocialLinks />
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

import { Link } from "@tanstack/react-router";
import { NAV_LINKS, SERVICES, WA_MESSAGES, WHATSAPP_DISPLAY, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm space-y-4">
          <Logo size="lg" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Produção audiovisual, marketing digital e desenvolvimento de soluções digitais para negócios.
          </p>
          <a href={whatsappLink(WA_MESSAGES.geral)} target="_blank" rel="noopener noreferrer" className="inline-block font-display text-lg font-bold text-primary hover:underline">
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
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
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Click Negócios Mídia. Todos os direitos reservados.
      </div>
    </footer>
  );
}

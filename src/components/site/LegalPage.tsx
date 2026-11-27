import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

type Props = {
  title: string;
  updated: string;
  intro: ReactNode;
  children: ReactNode;
};

/** Shared shell for the site's legal pages (Privacy Policy, Terms). */
export function LegalPage({ title, updated, intro, children }: Props) {
  return (
    <section className="container-site py-16 md:py-24">
      <div className="mx-auto max-w-3xl space-y-10">
        <div className="space-y-4">
          <p className="eyebrow">Legal</p>
          <h1 className="text-balance font-display text-4xl font-extrabold uppercase leading-[1.02] md:text-5xl">
            {title}
          </h1>
          <p className="text-sm text-muted-foreground">Última atualização: {updated}</p>
          <p className="text-pretty leading-relaxed text-muted-foreground">{intro}</p>
        </div>
        <div className="space-y-10">{children}</div>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-6 text-sm">
          <Link to="/privacidade" className="font-semibold text-primary hover:underline">
            Política de Privacidade
          </Link>
          <Link to="/termos" className="font-semibold text-primary hover:underline">
            Termos e Condições
          </Link>
          <Link to="/contato" className="text-muted-foreground hover:text-foreground">
            Falar com a Click
          </Link>
        </nav>
      </div>
    </section>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-3">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <div className="space-y-3 text-[15px] leading-relaxed">{children}</div>
    </div>
  );
}

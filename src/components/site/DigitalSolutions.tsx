import { Link } from "@tanstack/react-router";
import { AppWindow, Globe, PanelsTopLeft } from "lucide-react";
import { WA_MESSAGES } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppButton } from "./WhatsAppButton";

const CARDS = [
  { icon: Globe, title: "Sites institucionais", text: "Apresente sua empresa com profissionalismo e tenha seu espaço próprio na internet.", cta: "Solicitar site", message: WA_MESSAGES.site, to: "/sites" as const },
  { icon: PanelsTopLeft, title: "Landing pages", text: "Transforme visitantes em oportunidades com páginas desenvolvidas para divulgar e vender.", cta: "Criar minha landing page", message: WA_MESSAGES.landing, to: "/landing-pages" as const },
  { icon: AppWindow, title: "Aplicativos", text: "Leve seu negócio para o próximo nível com soluções digitais desenvolvidas de acordo com suas necessidades.", cta: "Desenvolver meu aplicativo", message: WA_MESSAGES.app, to: "/aplicativos" as const },
];

export function DigitalSolutions() {
  return (
    <section className="surface-dark relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-glow" />
      <div className="container-site relative space-y-14">
        <SectionHeading
          align="center"
          eyebrow="Soluções digitais e desenvolvimento"
          title={<>Mais do que marketing. <span className="text-gradient-brand">Soluções digitais</span> para seu negócio.</>}
          subtitle="Além de destacar sua marca nas redes sociais, ajudamos sua empresa a construir uma presença digital profissional."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {CARDS.map((c, i) => (
            <article key={c.title} className="group flex flex-col justify-between gap-10 rounded-[1.75rem] border border-border bg-gradient-card p-8 shadow-card transition-all hover:-translate-y-1 hover:border-primary/50 md:p-10">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="grid size-14 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
                    <c.icon className="size-7" />
                  </span>
                  <span className="font-display text-5xl font-extrabold text-foreground/10">0{i + 1}</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold uppercase md:text-3xl">{c.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{c.text}</p>
              </div>
              <div className="flex flex-col gap-3">
                <WhatsAppButton message={c.message} className="w-full">{c.cta}</WhatsAppButton>
                <Link to={c.to} className="text-center text-sm font-semibold text-muted-foreground hover:text-primary">
                  Ver detalhes e preencher briefing →
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground">Sites, landing pages e aplicativos têm orçamento personalizado, conforme cada projeto.</p>
      </div>
    </section>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { AppWindow, ArrowRight, Clapperboard, Globe, Mail, PanelsTopLeft } from "lucide-react";
import { BriefingForm, CONTACT_FIELDS } from "@/components/site/BriefingForm";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/SectionHeading";
import { EMAIL, SERVICES, WHATSAPP_DISPLAY } from "@/lib/site";
import { canonicalLink, shareMeta } from "@/lib/seo";

export const Route = createFileRoute("/contato")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Contato — Click Negócios Mídia" },
      { name: "description", content: `Fale com a Click Negócios Mídia pelo WhatsApp ${WHATSAPP_DISPLAY} ou pelo e-mail ${EMAIL}, ou envie um resumo do seu projeto.` },
      { property: "og:title", content: "Fale com a Click Negócios Mídia" },
      { property: "og:description", content: "Conte sua ideia e receba atendimento rápido pelo WhatsApp (11) 92005-0061. Vídeos, sites, landing pages e aplicativos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareMeta("/contato"),
    ],
    links: canonicalLink("/contato"),
  }),
  component: ContactPage,
});

const BRIEFS = [
  { icon: Clapperboard, label: "Resumo de vídeo", to: "/videos" as const },
  { icon: Globe, label: "Resumo de site", to: "/sites" as const },
  { icon: PanelsTopLeft, label: "Resumo de landing page", to: "/landing-pages" as const },
  { icon: AppWindow, label: "Resumo de aplicativo", to: "/aplicativos" as const },
];

function ContactPage() {
  return (
    <section className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="space-y-8">
        <SectionHeading as="h1" eyebrow="Contato" title={<>Vamos conversar sobre <span className="text-gradient-brand">seu negócio.</span></>} subtitle="Chame no WhatsApp ou envie uma mensagem pelo formulário — respondemos por lá." />
        <div className="rounded-[1.75rem] border border-border bg-gradient-card p-8">
          <Mail className="size-8 text-primary" />
          <p className="mt-4 text-sm font-semibold text-muted-foreground">E-mail comercial</p>
          <p className="font-display text-2xl font-extrabold break-all">{EMAIL}</p>
          <Button asChild variant="hero" size="lg" className="mt-6">
            <a href={`mailto:${EMAIL}`}>
              <Mail />
              Enviar e-mail
            </a>
          </Button>
        </div>
        <div className="space-y-3">
          <p className="eyebrow">Projetos de sites e aplicativos</p>
          {BRIEFS.map((b) => (
            <Link key={b.to} to={b.to} className="group flex items-center justify-between rounded-2xl border border-border px-5 py-4 font-semibold transition-colors hover:border-primary/60 hover:bg-muted">
              <span className="flex items-center gap-3"><b.icon className="size-5 text-primary" /> {b.label}</span>
              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
      <BriefingForm
        title="Contato — Click Negócios Mídia"
        description="Diga o que você precisa e falamos com você."
        submitLabel="Enviar pelo WhatsApp"
        fields={[
          ...CONTACT_FIELDS,
          { type: "select", name: "servico", label: "Serviço de interesse", required: true, full: true, options: [...SERVICES.map((s) => `${s.name} — ${s.short}`), "Ainda não sei"] },
          { type: "textarea", name: "mensagem", label: "Mensagem", required: true, placeholder: "Conte um pouco sobre o seu negócio e o que você precisa." },
        ]}
      />
    </section>
  );
}

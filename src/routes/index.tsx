import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Play } from "lucide-react";
import heroImg from "@/assets/hero-studio.jpg";
import reelsImg from "@/assets/reels-filming.jpg";
import { Button } from "@/components/ui/button";
import { CheckList } from "@/components/site/CheckList";
import { ClickExpressOffer } from "@/components/site/ClickExpressOffer";
import { DigitalSolutions } from "@/components/site/DigitalSolutions";
import { FinalCTA } from "@/components/site/FinalCTA";
import { IntegratedSolutions } from "@/components/site/IntegratedSolutions";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ServicesGrid } from "@/components/site/ServicesGrid";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { WA_MESSAGES } from "@/lib/site";
import { canonicalLink, shareMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Click Negócios Mídia — Vídeos promocionais, sites e aplicativos" },
      { name: "description", content: "Da divulgação digital à presença online completa: vídeos promocionais, redes sociais, sites, landing pages e aplicativos para o seu negócio." },
      { property: "og:title", content: "Click Negócios Mídia — Sua empresa aparecendo e crescendo na internet" },
      { property: "og:description", content: "Vídeos que vendem, redes sociais que engajam e sites que convertem. Coloque seu negócio em destaque — fale com a Click pelo WhatsApp!" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareMeta("/"),
    ],
    links: canonicalLink("/"),
  }),
  component: Index,
});

const MARQUEE = ["Click Vídeo", "Click Reels", "Click Ads", "Click UGC", "Click Social", "Click Site", "Click Landing", "Click App"];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="surface-dark relative overflow-hidden">
        <img src={heroImg} alt="Câmera filmando um produto em estúdio com notebook exibindo um site" className="absolute inset-0 h-full w-full object-cover" width={1536} height={1024} fetchPriority="high" decoding="async" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="container-site relative flex min-h-[min(calc(100svh-4.5rem),52rem)] items-center py-24">
          <div className="max-w-3xl animate-rise space-y-7">
            <p className="eyebrow">Audiovisual · Marketing · Desenvolvimento</p>
            <h1 className="text-balance font-display text-5xl font-extrabold uppercase leading-[0.95] md:text-7xl">
              Da divulgação digital à <span className="text-gradient-brand">presença online completa.</span>
            </h1>
            <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
              Criamos soluções para sua empresa aparecer, apresentar seus produtos, conquistar clientes e crescer na internet.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <WhatsAppButton message={WA_MESSAGES.video} size="xl">Quero um vídeo promocional</WhatsAppButton>
              <Button asChild variant="glass" size="xl">
                <Link to="/sites">Sites, landing pages e apps <ArrowRight /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden bg-secondary py-5 text-secondary-foreground">
        <div className="flex w-max animate-marquee gap-12">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-2xl font-extrabold uppercase text-secondary-foreground/85">
              {m} <span className="size-2 rounded-full bg-primary" />
            </span>
          ))}
        </div>
      </div>

      <ClickExpressOffer />

      {/* Divisions */}
      <section className="container-site space-y-12 py-20 md:py-28">
        <SectionHeading
          eyebrow="Nossas divisões"
          title="Tudo o que seu negócio precisa para ser visto."
          subtitle="Produção audiovisual, marketing digital e desenvolvimento de soluções digitais — organizados em serviços fáceis de encontrar."
        />
        <ServicesGrid />
      </section>

      {/* Video highlight */}
      <section className="container-site pb-20 md:pb-28">
        <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] border border-border bg-gradient-card shadow-card lg:grid-cols-[1fr_0.8fr]">
          <div className="space-y-6 p-8 md:p-14">
            <p className="eyebrow">Click Vídeo · nosso carro-chefe</p>
            <h2 className="text-balance font-display text-3xl font-extrabold uppercase leading-[1.02] md:text-5xl">
              Vídeos promocionais que colocam sua empresa em movimento.
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              O jeito mais rápido de começar: um vídeo que apresenta seu negócio, seus produtos e seus diferenciais — pronto para redes sociais, anúncios e WhatsApp.
            </p>
            <CheckList items={["Vídeos promocionais e comerciais", "Vídeos institucionais", "Vídeos demonstrativos de produtos", "Reels, UGC e criativos para anúncios"]} />
            <div className="flex flex-wrap gap-3 pt-2">
              <WhatsAppButton message={WA_MESSAGES.video}>Pedir orçamento de vídeo</WhatsAppButton>
              <Button asChild variant="glass" size="lg">
                <Link to="/videos"><Play /> Conhecer os serviços de vídeo</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-80 lg:h-full lg:min-h-[36rem]">
            <img src={reelsImg} alt="Celular gravando vídeo vertical de uma vitrine" className="absolute inset-0 h-full w-full object-cover" loading="lazy" width={1024} height={1536} />
          </div>
        </div>
      </section>

      <DigitalSolutions />
      <IntegratedSolutions />

      {/* Portfolio teaser */}
      <section className="container-site py-20 md:py-28">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-border p-8 md:flex-row md:items-center md:p-12">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">Portfólio</p>
            <h2 className="font-display text-3xl font-extrabold uppercase md:text-4xl">Vídeos, sites, landing pages e apps em um só lugar.</h2>
            <p className="text-muted-foreground">Navegue pelos projetos por categoria.</p>
          </div>
          <Button asChild variant="glass" size="xl">
            <Link to="/portfolio">Ver portfólio <ArrowRight /></Link>
          </Button>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}

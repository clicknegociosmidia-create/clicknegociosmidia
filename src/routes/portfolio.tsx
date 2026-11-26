import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, FolderOpen, Play } from "lucide-react";
import { useState } from "react";
import { FinalCTA } from "@/components/site/FinalCTA";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { cn } from "@/lib/utils";
import { filterPortfolio, PORTFOLIO_FILTERS, PORTFOLIO_ITEMS, type PortfolioCategory } from "@/lib/portfolio";
import { WA_MESSAGES } from "@/lib/site";
import { canonicalLink, shareMeta } from "@/lib/seo";

export const Route = createFileRoute("/portfolio")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Portfólio — Click Negócios Mídia" },
      { name: "description", content: "Projetos da Click Negócios Mídia: vídeos promocionais, Reels e UGC, sites institucionais, landing pages e aplicativos." },
      { property: "og:title", content: "Portfólio da Click Negócios Mídia" },
      { property: "og:description", content: "Confira vídeos promocionais, Reels, UGC e projetos digitais criados pela Click Negócios Mídia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareMeta("/portfolio"),
    ],
    links: canonicalLink("/portfolio"),
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  const [filter, setFilter] = useState<PortfolioCategory | "todos">("todos");
  const items = filterPortfolio(PORTFOLIO_ITEMS, filter);
  const label = PORTFOLIO_FILTERS.find((f) => f.key === filter)?.label ?? "";

  return (
    <>
      <section className="container-site space-y-10 pt-20 md:pt-28">
        <SectionHeading as="h1" eyebrow="Portfólio" title={<>Projetos que fazem <span className="text-gradient-brand">negócios crescerem.</span></>} />
        <div role="tablist" aria-label="Filtrar portfólio" className="flex flex-wrap gap-2">
          {PORTFOLIO_FILTERS.map((f) => (
            <button
              key={f.key}
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                "rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors",
                filter === f.key ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      <section className="container-site py-12">
        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-5 rounded-[1.75rem] border border-dashed border-border px-6 py-20 text-center">
            <span className="grid size-16 place-items-center rounded-2xl bg-accent">
              <FolderOpen className="size-8 text-primary" />
            </span>
            <h2 className="font-display text-2xl font-extrabold">
              {filter === "todos" ? "Nossa galeria está sendo preparada" : `Em breve: ${label.toLowerCase()}`}
            </h2>
            <p className="max-w-md text-muted-foreground">
              Os projetos reais entram aqui em breve. Quer ver exemplos do nosso trabalho agora? Peça pelo WhatsApp.
            </p>
            <WhatsAppButton message="Olá, Click! Gostaria de ver exemplos de trabalhos de vocês.">Pedir exemplos</WhatsAppButton>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <article key={item.id} className="group overflow-hidden rounded-[1.5rem] border border-border bg-card">
                <div className={cn("relative bg-muted", item.video?.endsWith(".mp4") ? "aspect-[4/5]" : "aspect-[4/3]")}>
                  {item.video?.endsWith(".mp4") ? (
                    <video src={item.video} poster={item.image} controls playsInline preload="metadata" className="h-full w-full object-contain" />
                  ) : (
                    <>
                      {item.image && <img src={item.image} alt={item.title} width={1280} height={960} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />}
                      {item.video && (
                        <a href={item.video} target="_blank" rel="noopener noreferrer" aria-label={`Assistir ${item.title}`} className="absolute inset-0 grid place-items-center">
                          <span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow"><Play className="size-6" /></span>
                        </a>
                      )}
                    </>
                  )}
                </div>
                <div className="space-y-2 p-6">
                  <p className="eyebrow">{PORTFOLIO_FILTERS.find((f) => f.key === item.category)?.label}</p>
                  <h3 className="font-display text-xl font-bold">{item.title}</h3>
                  {item.description && <p className="text-sm text-muted-foreground">{item.description}</p>}
                  {item.link && (
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                      Ver projeto <ExternalLink className="size-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="container-site pb-4 text-center">
        <WhatsAppButton message={WA_MESSAGES.geral} variant="glass">Quero um projeto assim</WhatsAppButton>
      </section>
      <FinalCTA />
    </>
  );
}

import { Sparkles, Timer } from "lucide-react";
import { CLICK_EXPRESS, clickExpressMessage, whatsappLink } from "@/lib/site";
import { WhatsAppButton } from "./WhatsAppButton";

export function ClickExpressOffer() {
  return (
    <section id="click-express" className="container-site py-20 md:py-28">
      <div className="surface-dark relative overflow-hidden rounded-[2rem] shadow-card">
        <div className="absolute inset-0 bg-gradient-glow" />
        <div className="absolute -bottom-24 -right-16 size-80 rounded-full bg-primary/30 blur-3xl" />
        <div className="relative grid gap-10 p-8 md:p-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-6">
            <p className="eyebrow flex items-center gap-2"><Sparkles className="size-4" /> Oferta especial</p>
            <h2 className="text-balance font-display text-4xl font-extrabold uppercase leading-[0.98] md:text-6xl">
              {CLICK_EXPRESS.name}
            </h2>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {CLICK_EXPRESS.description}
            </p>
            <div className="space-y-3">
              <p className="font-semibold">O que você gostaria de divulgar?</p>
              <ul className="flex flex-wrap gap-2">
                {CLICK_EXPRESS.categories.map((c) => (
                  <li key={c}>
                    <a
                      href={whatsappLink(clickExpressMessage(c))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex rounded-full border border-border bg-card/60 px-4 py-2 text-sm font-semibold transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      {c}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[1.5rem] bg-gradient-orange p-8 text-center text-primary-foreground shadow-glow md:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em]">Por apenas</p>
            <p className="mt-2 whitespace-nowrap font-display text-5xl font-extrabold leading-none sm:text-6xl md:text-7xl">{CLICK_EXPRESS.price}</p>
            <p className="mt-4 flex items-center justify-center gap-2 font-semibold">
              <Timer className="size-5" /> Vídeo de até {CLICK_EXPRESS.maxSeconds} segundos
            </p>
            <p className="mt-1 text-sm opacity-90">Pronto para as redes sociais</p>
            <WhatsAppButton message={clickExpressMessage()} variant="paper" size="xl" className="mt-8 w-full">
              Quero meu vídeo
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}

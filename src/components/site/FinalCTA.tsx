import { WA_MESSAGES } from "@/lib/site";
import { WhatsAppButton } from "./WhatsAppButton";

export function FinalCTA() {
  return (
    <section className="container-site py-20 md:py-28">
      <div className="surface-dark relative overflow-hidden rounded-[2rem] bg-gradient-brand px-6 py-16 text-center md:px-16 md:py-24">
        <div className="absolute -left-20 -top-20 size-72 rounded-full bg-foreground/10 blur-3xl" />
        <div className="relative mx-auto max-w-3xl space-y-6">
          <h2 className="text-balance font-display text-4xl font-extrabold uppercase leading-[0.98] md:text-6xl">
            Seu negócio precisa aparecer, conectar e crescer.
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-foreground/90">
            Seja por meio de um vídeo promocional, um site profissional, uma página de vendas ou um aplicativo, a
            Click Negócios Mídia tem soluções para transformar suas ideias em projetos digitais.
          </p>
          <WhatsAppButton message={WA_MESSAGES.geral} variant="paper" size="xl">
            Converse com a Click
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

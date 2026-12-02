import { createFileRoute } from "@tanstack/react-router";
import { Clapperboard, Megaphone, Smartphone, Sparkles, Users } from "lucide-react";
import reelsImg from "@/assets/reels-filming.jpg";
import { BriefingForm, CONTACT_FIELDS } from "@/components/site/BriefingForm";
import { ClickExpressOffer } from "@/components/site/ClickExpressOffer";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PageHero } from "@/components/site/PageHero";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { WA_MESSAGES } from "@/lib/site";
import { canonicalLink, shareMeta } from "@/lib/seo";

export const Route = createFileRoute("/videos")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Vídeos promocionais, Reels e UGC — Click Negócios Mídia" },
      { name: "description", content: "Vídeos promocionais, institucionais, Reels, criativos para anúncios, UGC e conteúdo para redes sociais para o seu negócio." },
      { property: "og:title", content: "Vídeos que fazem seu negócio aparecer — Click Negócios Mídia" },
      { property: "og:description", content: "Vídeos promocionais, Reels, UGC e criativos para anúncios que fazem seu negócio ser visto. Click Vídeo Express: vídeo de até 15s por R$ 97,00!" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareMeta("/videos"),
    ],
    links: canonicalLink("/videos"),
  }),
  component: VideosPage,
});

const SERVICES = [
  { icon: Clapperboard, name: "Click Vídeo", text: "Produção de vídeos promocionais, institucionais, comerciais e demonstrativos.", message: WA_MESSAGES.video, main: true },
  { icon: Smartphone, name: "Click Reels", text: "Criação de vídeos verticais para redes sociais.", message: WA_MESSAGES.reels },
  { icon: Megaphone, name: "Click Ads", text: "Produção de criativos para campanhas publicitárias.", message: WA_MESSAGES.ads },
  { icon: Users, name: "Click UGC", text: "Roteiros e vídeos no estilo User Generated Content.", message: WA_MESSAGES.ugc },
  { icon: Sparkles, name: "Click Social", text: "Planejamento e criação de conteúdos para redes sociais.", message: WA_MESSAGES.social },
];

function VideosPage() {
  return (
    <>
      <PageHero
        title={<>Vídeos que fazem seu negócio <span className="text-gradient-brand">ser visto.</span></>}
        text="Do vídeo promocional ao conteúdo diário das redes sociais: produzimos o que sua empresa precisa para chamar atenção e vender mais."
        image={reelsImg}
        imageAlt="Celular gravando vídeo vertical de uma vitrine"
        actions={<WhatsAppButton message={WA_MESSAGES.video} size="xl">Pedir orçamento de vídeo</WhatsAppButton>}
      />

      <ClickExpressOffer />

      <section className="container-site space-y-12 pb-20 md:pb-28">
        <SectionHeading eyebrow="Serviços de vídeo e conteúdo" title="Escolha por onde começar." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article key={s.name} className={s.main ? "flex flex-col justify-between gap-8 rounded-[1.75rem] bg-gradient-orange p-8 text-primary-foreground md:col-span-2 lg:col-span-1 lg:row-span-2" : "flex flex-col justify-between gap-8 rounded-[1.75rem] border border-border bg-gradient-card p-8"}>
              <div className="space-y-4">
                <s.icon className="size-8" />
                {s.main && <p className="text-xs font-extrabold uppercase tracking-[0.2em]">Nosso carro-chefe</p>}
                <h3 className="font-display text-3xl font-extrabold">{s.name}</h3>
                <p className={s.main ? "text-lg leading-relaxed" : "leading-relaxed text-muted-foreground"}>{s.text}</p>
              </div>
              <WhatsAppButton message={s.message} variant={s.main ? "paper" : "glass"}>Quero {s.name}</WhatsAppButton>
            </article>
          ))}
        </div>
      </section>

      <section className="container-site space-y-12 pb-20 md:pb-28">
        <SectionHeading eyebrow="Como funciona" title="Do roteiro à entrega." />
        <ProcessSteps
          steps={[
            { title: "Conversa", text: "Entendemos seu negócio, seu público e o objetivo do vídeo." },
            { title: "Roteiro", text: "Planejamos a mensagem, o formato e onde o vídeo será usado." },
            { title: "Gravação", text: "Captamos imagens do seu negócio, produtos e equipe." },
            { title: "Edição e entrega", text: "Editamos e entregamos nos formatos certos para cada canal." },
          ]}
        />
      </section>

      <section id="briefing" className="container-site pb-10">
        <BriefingForm
          title="Contato"
          description="Conte um pouco sobre o vídeo que você precisa e receba uma proposta."
          fields={[
            ...CONTACT_FIELDS,
            { type: "checkboxes", name: "servicos", label: "Quais serviços te interessam?", options: ["Vídeo promocional", "Vídeo institucional", "Vídeo demonstrativo", "Reels", "Criativos para anúncios", "UGC", "Gestão de conteúdo"] },
            { type: "select", name: "objetivo", label: "Objetivo principal", options: ["Divulgar a empresa", "Vender um produto ou serviço", "Lançamento", "Campanha de anúncios", "Presença nas redes sociais"] },
            { type: "select", name: "quantidade", label: "Quantidade de vídeos", options: ["1 vídeo", "2 a 4 vídeos", "Pacote mensal", "Ainda não sei"] },
            { type: "textarea", name: "detalhes", label: "Conte mais sobre o que você imagina", placeholder: "Produtos, local de gravação, referências, prazo…" },
          ]}
        />
      </section>

      <FinalCTA />
    </>
  );
}

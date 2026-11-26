import { createFileRoute } from "@tanstack/react-router";
import devImg from "@/assets/digital-dev.jpg";
import { BriefingForm, CONTACT_FIELDS } from "@/components/site/BriefingForm";
import { CheckList } from "@/components/site/CheckList";
import { CustomQuoteNote } from "@/components/site/CustomQuoteNote";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { WA_MESSAGES } from "@/lib/site";
import { canonicalLink, shareMeta } from "@/lib/seo";

export const Route = createFileRoute("/landing-pages")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Landing pages e páginas de vendas — Click Landing" },
      { name: "description", content: "Landing pages para captura de leads, vendas e campanhas, com botões de conversão, formulários e WhatsApp. Orçamento personalizado." },
      { property: "og:title", content: "Click Landing — Páginas para divulgar e vender" },
      { property: "og:description", content: "Landing pages feitas para transformar visitantes em clientes: captura de contatos, vendas e campanhas. Fale com a Click!" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareMeta("/landing-pages"),
    ],
    links: canonicalLink("/landing-pages"),
  }),
  component: LandingPage,
});

const FEATURES = ["Páginas de apresentação comercial", "Página de captura de leads", "Página de vendas de produtos", "Página para campanhas publicitárias", "Botões de conversão", "Formulários", "Integração com WhatsApp", "Integração com ferramentas de pagamento, quando contratada", "Rastreamento de conversões"];

function LandingPage() {
  return (
    <>
      <PageHero
        title={<>Páginas feitas para <span className="text-gradient-brand">divulgar e vender.</span></>}
        text="Transforme visitantes em oportunidades com landing pages pensadas para campanhas, ofertas e captação de clientes."
        image={devImg}
        imageAlt="Notebook exibindo uma página de vendas"
        actions={<WhatsAppButton message={WA_MESSAGES.landing} size="xl">Criar minha landing page</WhatsAppButton>}
      />
      <section className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <SectionHeading eyebrow="Possibilidades" title="O que sua landing page pode ter." subtitle="Ideal para combinar com vídeos promocionais e anúncios." />
          <CustomQuoteNote>
            <strong>Orçamento personalizado.</strong> Integrações com ferramentas de pagamento e rastreamento são definidas e orçadas conforme o projeto contratado.
          </CustomQuoteNote>
        </div>
        <CheckList items={FEATURES} />
      </section>
      <section id="briefing" className="container-site pb-10">
        <BriefingForm
          title="Contato"
          description="Conte o objetivo da sua página e o que você quer oferecer."
          fields={[
            ...CONTACT_FIELDS,
            { type: "select", name: "objetivo", label: "Objetivo da página", required: true, options: ["Apresentação comercial", "Captura de leads", "Venda de produto ou serviço", "Campanha publicitária", "Outro"] },
            { type: "text", name: "oferta", label: "Produto, serviço ou oferta", placeholder: "O que será divulgado?" },
            { type: "checkboxes", name: "recursos", label: "Recursos desejados", options: ["Botões de conversão", "Formulário", "Integração com WhatsApp", "Pagamento online", "Rastreamento de conversões", "Vídeo promocional na página"] },
            { type: "select", name: "anuncios", label: "Vai usar com anúncios pagos?", options: ["Sim", "Não", "Ainda não sei"] },
            { type: "select", name: "prazo", label: "Prazo desejado", options: ["O quanto antes", "Em até 2 semanas", "Em até 1 mês", "Sem pressa"] },
            { type: "textarea", name: "detalhes", label: "Observações", placeholder: "Público, data da campanha, referências…" },
          ]}
        />
      </section>
      <FinalCTA />
    </>
  );
}

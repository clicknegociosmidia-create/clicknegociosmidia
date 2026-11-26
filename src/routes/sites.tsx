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

export const Route = createFileRoute("/sites")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Sites institucionais responsivos — Click Site" },
      { name: "description", content: "Desenvolvimento de sites institucionais responsivos com portfólio, galeria, formulário, WhatsApp e SEO básico. Orçamento personalizado." },
      { property: "og:title", content: "Click Site — Sites institucionais para sua empresa" },
      { property: "og:description", content: "Seu negócio com um site profissional, pronto para celular e com WhatsApp integrado. Solicite seu orçamento personalizado!" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareMeta("/sites"),
    ],
    links: canonicalLink("/sites"),
  }),
  component: SitesPage,
});

const FEATURES = ["Página inicial", "Apresentação da empresa", "Página de serviços", "Portfólio", "Galeria de imagens", "Formulário de contato", "Integração com WhatsApp", "Links para redes sociais", "SEO básico"];

function SitesPage() {
  return (
    <>
      <PageHero
        title={<>Seu espaço próprio <span className="text-gradient-brand">na internet.</span></>}
        text="Apresente sua empresa com profissionalismo em um site institucional responsivo, que funciona bem no celular, no tablet e no computador."
        image={devImg}
        imageAlt="Notebook e celular exibindo um site e um aplicativo"
        actions={<WhatsAppButton message={WA_MESSAGES.site} size="xl">Solicitar site</WhatsAppButton>}
      />
      <section className="container-site grid gap-12 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <SectionHeading eyebrow="O que pode ter no seu site" title="Funcionalidades possíveis." subtitle="Montamos o site de acordo com o que sua empresa realmente precisa." />
          <CustomQuoteNote>
            <strong>Orçamento personalizado.</strong> Cada site é orçado conforme as páginas e funcionalidades escolhidas. Preencha o briefing e receba uma proposta.
          </CustomQuoteNote>
        </div>
        <CheckList items={FEATURES} />
      </section>
      <section id="briefing" className="container-site pb-10">
        <BriefingForm
          title="Contato"
          description="Responda algumas perguntas para prepararmos sua proposta de site institucional."
          fields={[
            ...CONTACT_FIELDS,
            { type: "url", name: "site_atual", label: "Já tem site? Informe o endereço", placeholder: "https://", full: true },
            { type: "checkboxes", name: "paginas", label: "O que você quer no site?", options: FEATURES },
            { type: "select", name: "conteudo", label: "Você já tem textos e fotos?", options: ["Sim, tenho tudo", "Tenho parte", "Não, preciso de ajuda"] },
            { type: "select", name: "prazo", label: "Prazo desejado", options: ["O quanto antes", "Em até 1 mês", "Em até 3 meses", "Sem pressa"] },
            { type: "textarea", name: "referencias", label: "Referências e observações", placeholder: "Sites que você gosta, cores da marca, detalhes importantes…" },
          ]}
        />
      </section>
      <FinalCTA />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import devImg from "@/assets/digital-dev.jpg";
import { BriefingForm, CONTACT_FIELDS } from "@/components/site/BriefingForm";
import { CheckList } from "@/components/site/CheckList";
import { CustomQuoteNote } from "@/components/site/CustomQuoteNote";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PageHero } from "@/components/site/PageHero";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { WA_MESSAGES } from "@/lib/site";
import { canonicalLink, shareMeta } from "@/lib/seo";

export const Route = createFileRoute("/aplicativos")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Aplicativos e sistemas personalizados — Click App" },
      { name: "description", content: "Aplicativos para empresas, catálogos digitais, agendamento, painéis administrativos e sistemas de gestão personalizados, com análise de requisitos e orçamento sob medida." },
      { property: "og:title", content: "Click App — Soluções digitais sob medida" },
      { property: "og:description", content: "Aplicativos e sistemas sob medida para agendar, vender e organizar seu negócio. Conte sua ideia e receba uma proposta personalizada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareMeta("/aplicativos"),
    ],
    links: canonicalLink("/aplicativos"),
  }),
  component: AppsPage,
});

const POSSIBILITIES = ["Aplicativos para empresas", "Catálogos digitais", "Aplicativos de agendamento", "Sistemas de atendimento", "Aplicativos para clientes", "Painéis administrativos", "Sistemas de gestão personalizados", "Aplicações web responsivas"];

function AppsPage() {
  return (
    <>
      <PageHero
        title={<>Leve seu negócio para <span className="text-gradient-brand">o próximo nível.</span></>}
        text="Desenvolvemos aplicativos e soluções digitais personalizados, de acordo com a necessidade da sua empresa."
        image={devImg}
        imageAlt="Celular e notebook exibindo telas de aplicativo"
        actions={<WhatsAppButton message={WA_MESSAGES.app} size="xl">Desenvolver meu aplicativo</WhatsAppButton>}
      />
      <section className="container-site space-y-12 py-20 md:py-28">
        <SectionHeading eyebrow="Possibilidades" title="O que podemos desenvolver." />
        <CheckList items={POSSIBILITIES} columns={3} />
      </section>
      <section className="container-site space-y-10 pb-20 md:pb-28">
        <SectionHeading eyebrow="Como cada projeto acontece" title="Planejamento antes do código." />
        <ProcessSteps
          steps={[
            { title: "Análise de requisitos", text: "Entendemos o problema, os usuários e o que a solução precisa resolver." },
            { title: "Funcionalidades", text: "Definimos juntos as telas e funções da primeira versão." },
            { title: "Orçamento e prazo", text: "Você recebe uma proposta personalizada com escopo, valor e prazo." },
            { title: "Desenvolvimento", text: "Construímos, testamos e entregamos conforme o escopo contratado." },
          ]}
        />
        <CustomQuoteNote>
          <strong>Importante:</strong> publicação em lojas de aplicativos, integrações com outros sistemas e funcionalidades específicas dependem de análise técnica e contratação específica.
        </CustomQuoteNote>
      </section>
      <section id="briefing" className="container-site pb-10">
        <BriefingForm
          title="Contato"
          description="Quanto mais detalhes, melhor será a análise do seu projeto."
          fields={[
            ...CONTACT_FIELDS,
            { type: "select", name: "tipo", label: "Tipo de solução", required: true, options: [...POSSIBILITIES, "Ainda não sei"] },
            { type: "select", name: "usuarios", label: "Quem vai usar?", options: ["Minha equipe", "Meus clientes", "Equipe e clientes"] },
            { type: "checkboxes", name: "plataformas", label: "Onde precisa funcionar?", options: ["Navegador (computador)", "Celular", "Tablet", "Ainda não sei"] },
            { type: "select", name: "sistema_atual", label: "Já usa algum sistema hoje?", options: ["Não", "Sim, planilhas", "Sim, outro sistema"] },
            { type: "textarea", name: "funcionalidades", label: "Principais funcionalidades", required: true, placeholder: "Ex.: cadastro de clientes, agenda, catálogo, pagamentos, relatórios…" },
            { type: "select", name: "prazo", label: "Prazo desejado", options: ["O quanto antes", "Em até 3 meses", "Em até 6 meses", "Sem pressa"] },
          ]}
        />
      </section>
      <FinalCTA />
    </>
  );
}

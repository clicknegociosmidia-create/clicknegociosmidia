import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/site/LegalPage";
import { BRAND, CLICK_EXPRESS, WHATSAPP_DISPLAY } from "@/lib/site";
import { canonicalLink, shareMeta } from "@/lib/seo";

export const Route = createFileRoute("/termos")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Termos e Condições — Click Negócios Mídia" },
      {
        name: "description",
        content:
          "Regras de uso do site da Click Negócios Mídia: orçamentos, oferta Click Express IA, propriedade intelectual, responsabilidade e contato.",
      },
      { property: "og:title", content: "Termos e Condições — Click Negócios Mídia" },
      {
        property: "og:description",
        content:
          "O que você precisa saber antes de contratar: como funcionam os orçamentos, o que é de propriedade da Click e como falar com a gente.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareMeta("/termos"),
    ],
    links: canonicalLink("/termos"),
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage
      title="Termos e Condições"
      updated="27 de novembro de 2026"
      intro="Estes termos regem o uso do site da Click Negócios Mídia. Ao navegar por aqui, você concorda com as regras abaixo."
    >
      <LegalSection title="Sobre o site">
        <p>
          Este é o site institucional da {BRAND}, que apresenta os serviços da empresa: produção
          audiovisual, marketing digital e desenvolvimento de sites, landing pages e aplicativos.
          O conteúdo tem caráter informativo e não substitui um orçamento formal.
        </p>
      </LegalSection>

      <LegalSection title="Orçamentos e contratação">
        <p>
          Os preços de sites, landing pages e aplicativos são definidos projeto a projeto, após
          análise técnica e alinhamento das necessidades do cliente.
        </p>
        <p>
          A oferta {CLICK_EXPRESS.name} ({CLICK_EXPRESS.price}, vídeo promocional de até{" "}
          {CLICK_EXPRESS.maxSeconds} segundos) é um preço real divulgado no site, sujeito a
          disponibilidade e confirmação pela equipe.
        </p>
        <p>
          O site não processa pagamentos. A contratação de qualquer serviço só se concretiza após
          acordo confirmado com a empresa pelo WhatsApp {WHATSAPP_DISPLAY}.
        </p>
      </LegalSection>

      <LegalSection title="Uso do site">
        <p>
          Use o site apenas para fins lícitos. Não envie conteúdo falso, abusivo ou em massa pelos
          formulários, e não tente interferir no funcionamento do site ou copiar sua estrutura em
          larga escala.
        </p>
      </LegalSection>

      <LegalSection title="Propriedade intelectual">
        <p>
          A logomarca, os textos, o layout, os vídeos e as imagens deste site pertencem à{" "}
          {BRAND} ou aos seus respectivos proprietários. A reprodução sem autorização prévia é
          proibida.
        </p>
      </LegalSection>

      <LegalSection title="Portfólio">
        <p>
          Os projetos exibidos no portfólio são realizações reais. Eles servem como exemplo do
          trabalho da empresa e não constituem promessa de resultado específico para outros
          clientes.
        </p>
      </LegalSection>

      <LegalSection title="Limitação de responsabilidade">
        <p>
          O site é fornecido "como está", sem garantia de disponibilidade ininterrupta. Não nos
          responsabilizamos pelo conteúdo de sites externos alcançados por links (WhatsApp,
          Facebook, Instagram ou projetos de terceiros).
        </p>
      </LegalSection>

      <LegalSection title="Alterações destes termos">
        <p>
          Podemos atualizar estes termos a qualquer momento. A versão publicada nesta página vale
          a partir da data de atualização indicada no topo.
        </p>
      </LegalSection>

      <LegalSection title="Contato e legislação">
        <p>
          Dúvidas sobre estes termos: clicknegociosmidia@gmail.com ou WhatsApp {WHATSAPP_DISPLAY}.
          Estes termos são regidos pelas leis da República Federativa do Brasil.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

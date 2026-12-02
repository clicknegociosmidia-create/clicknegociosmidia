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
          "Regras de uso do site da Click Negócios Mídia: orçamentos, oferta Click Vídeo Express, propriedade intelectual, responsabilidade e contato.",
      },
      { property: "og:title", content: "Termos e Condições — Click Negócios Mídia" },
      {
        property: "og:description",
        content:
          "Entenda as regras de uso do site, a solicitação de propostas, os direitos sobre os materiais e os canais de atendimento da Click Negócios Mídia.",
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
      intro="Estes termos apresentam as regras de uso do site da Click Negócios Mídia e as informações gerais sobre nossos serviços. A navegação ou o envio de um formulário não representa contratação nem autorização para cobrança."
    >
      <LegalSection title="Sobre o site">
        <p>
          Este é o site institucional da {BRAND}, que apresenta os serviços da empresa: produção
          audiovisual, marketing digital e desenvolvimento de sites, landing pages e aplicativos.
          As informações gerais não substituem a proposta específica de cada projeto, sem
          prejuízo das condições das ofertas divulgadas e dos direitos previstos em lei.
        </p>
      </LegalSection>

      <LegalSection title="Orçamentos e contratação">
        <p>
          Os preços de sites, landing pages e aplicativos são definidos projeto a projeto, após
          análise técnica e alinhamento das necessidades do cliente.
        </p>
        <p>
          A oferta {CLICK_EXPRESS.name} ({CLICK_EXPRESS.price}, vídeo promocional de até{" "}
          {CLICK_EXPRESS.maxSeconds} segundos) destina-se à divulgação de produtos ou serviços
          nas redes sociais. Os detalhes de produção e entrega são alinhados no atendimento,
          respeitando as condições anunciadas.
        </p>
        <p>
          O site não processa pagamentos. A contratação de qualquer serviço só se concretiza após
          acordo confirmado com a empresa pelo WhatsApp {WHATSAPP_DISPLAY}. Escopo, prazo,
          pagamento, revisões e condições de cancelamento devem ser definidos na proposta ou
          no acordo de contratação, observada a legislação aplicável.
        </p>
      </LegalSection>

      <LegalSection title="Uso do site">
        <p>
          Use o site apenas para fins lícitos. Não envie conteúdo falso, abusivo ou em massa pelos
          formulários. Não tente acessar informações de outras pessoas, comprometer a segurança
          ou prejudicar o funcionamento do site. Ao solicitar atendimento, forneça informações
          corretas e apenas materiais que você tenha autorização para utilizar.
        </p>
      </LegalSection>

      <LegalSection title="Propriedade intelectual">
        <p>
          A logomarca, os textos, o layout, os vídeos e as imagens deste site pertencem à{" "}
          {BRAND} ou aos seus respectivos proprietários. A reprodução sem autorização prévia é
          proibida, ressalvadas as utilizações permitidas por lei. O envio de um formulário não
          transfere direitos sobre esses materiais. Os direitos de uso dos materiais produzidos
          em um projeto serão definidos na contratação.
        </p>
      </LegalSection>

      <LegalSection title="Portfólio">
        <p>
          O portfólio apresenta projetos e vídeos de demonstração identificados em cada item.
          Esses exemplos não implicam vínculo com marcas além do indicado nem garantem
          resultados comerciais, vendas ou desempenho iguais para outros negócios.
        </p>
      </LegalSection>

      <LegalSection title="Disponibilidade e links externos">
        <p>
          O site pode apresentar interrupções por manutenção ou falhas técnicas. Se um
          formulário não funcionar, entre em contato pelo WhatsApp ou e-mail. Links para
          WhatsApp, Facebook, Instagram, YouTube, TikTok e projetos externos levam a serviços com regras próprias,
          cujo conteúdo e disponibilidade não estão sob nosso controle.
        </p>
        <p>
          Estes termos não afastam responsabilidades previstas em lei nem limitam direitos
          assegurados pelo Código de Defesa do Consumidor, quando aplicável, incluindo o
          direito de arrependimento nas hipóteses legais.
        </p>
      </LegalSection>

      <LegalSection title="Alterações destes termos">
        <p>
          Podemos atualizar estes termos para refletir mudanças no site. A data no início da
          página identifica a versão vigente. Alterações não modificam automaticamente os
          acordos já celebrados nem retiram direitos previstos em lei.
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

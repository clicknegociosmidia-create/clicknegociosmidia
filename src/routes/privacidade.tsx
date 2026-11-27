import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/site/LegalPage";
import { WHATSAPP_DISPLAY } from "@/lib/site";
import { canonicalLink, shareMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacidade")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Política de Privacidade — Click Negócios Mídia" },
      {
        name: "description",
        content:
          "Como a Click Negócios Mídia trata seus dados: o que os formulários registram, estatísticas de visita sem cookies, cookie de hospedagem e seus direitos na LGPD.",
      },
      { property: "og:title", content: "Política de Privacidade — Click Negócios Mídia" },
      {
        property: "og:description",
        content:
          "O que este site registra, como usamos as informações dos formulários e como fazer um pedido sobre seus dados. Sem cookies de rastreamento.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareMeta("/privacidade"),
    ],
    links: canonicalLink("/privacidade"),
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage
      title="Política de Privacidade"
      updated="27 de novembro de 2026"
      intro="Esta política explica, em linguagem simples, quais informações este site registra e como elas são usadas. Ao usar o site, você concorda com o que está descrito aqui."
    >
      <LegalSection title="Informações que você nos envia">
        <p>
          Quando você preenche um formulário do site (Contato, Vídeos, Sites, Landing Pages ou
          Aplicativos), registramos no banco de dados do próprio projeto as informações que você
          digitou: nome, empresa, WhatsApp, segmento e suas respostas sobre o projeto.
        </p>
        <p>
          Esses dados servem apenas para responder ao seu contato e preparar o orçamento. Não
          vendemos nem compartilhamos suas informações com terceiros para fins de publicidade.
        </p>
        <p>
          Depois de salvar, o formulário abre uma conversa no WhatsApp com o resumo do que você
          enviou. A partir daí, a conversa acontece no WhatsApp, serviço fornecido pela Meta, e
          segue a política de privacidade do próprio WhatsApp.
        </p>
      </LegalSection>

      <LegalSection title="Estatísticas de visita (sem cookies)">
        <p>
          Este site usa as estatísticas de visitantes da Lovable. Essa ferramenta não usa cookies,
          não guarda nada no seu dispositivo, não mantém endereços de IP e não identifica
          visitantes.
        </p>
        <p>Ela registra: as páginas visitadas, de onde os visitantes vieram, o país, o navegador, o sistema operacional e o tipo de dispositivo, quanto tempo ficam no site, quão rápido as páginas carregam, erros, e quais botões e links são clicados.</p>
        <p>
          Registramos cliques e outras ações de todos os visitantes, a menos que o seu navegador
          envie um sinal de Global Privacy Control.
        </p>
        <p>
          Contamos estatísticas básicas de visita para todos os visitantes: páginas visitadas,
          tempo na página, velocidade de carregamento e erros. Isso não usa cookies e não
          identifica você.
        </p>
        <p>
          Os dados detalhados são mantidos por 90 dias. Resumos diários — contagem de visitas e de
          visualizações de páginas e, para cada visita, as páginas vistas e a origem do visitante —
          são mantidos por 1 ano.
        </p>
        <p>
          A Lovable coleta esses dados para nós.{" "}
          <a
            href="https://lovable.dev/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary hover:underline"
          >
            A política de privacidade da Lovable
          </a>{" "}
          explica como ela os trata.
        </p>
      </LegalSection>

      <LegalSection title="Cookie estritamente necessário de hospedagem">
        <p>
          Nossa hospedagem define um único cookie estritamente necessário. Ele garante que todas as
          páginas que você carrega venham da mesma versão do site. Não guarda informações sobre
          você e expira em até 7 dias.
        </p>
      </LegalSection>

      <LegalSection title="Redes sociais e links externos">
        <p>
          O site contém links para Facebook, Instagram, WhatsApp e e-mail. Ao clicar nesses links,
          você passa a interagir diretamente com esses serviços, e seus dados são tratados conforme
          as políticas de privacidade de cada um.
        </p>
      </LegalSection>

      <LegalSection title="Seus direitos">
        <p>
          Nos termos da LGPD (Lei Geral de Proteção de Dados — Lei nº 13.709/2018), você pode
          solicitar o acesso, a correção ou a exclusão dos dados que nos enviou, e revogar o
          consentimento a qualquer momento.
        </p>
        <p>
          Para fazer um pedido, escreva para{" "}
          <a
            href="mailto:clicknegociosmidia@gmail.com"
            className="font-semibold text-primary hover:underline"
          >
            clicknegociosmidia@gmail.com
          </a>{" "}
          e se identifique.
        </p>
        <p>
          As regras de privacidade variam conforme o país. Em caso de dúvida, consulte um
          profissional que conheça a legislação aplicável.
        </p>
      </LegalSection>

      <LegalSection title="Contato">
        <p>
          Dúvidas sobre esta política? Fale com a gente: clicknegociosmidia@gmail.com ou WhatsApp{" "}
          {WHATSAPP_DISPLAY}.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

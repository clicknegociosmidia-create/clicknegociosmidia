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
          "Saiba como a Click Negócios Mídia usa os dados dos formulários, protege suas informações e atende solicitações de privacidade conforme a LGPD.",
      },
      { property: "og:title", content: "Política de Privacidade — Click Negócios Mídia" },
      {
        property: "og:description",
        content:
          "Conheça o uso dos seus dados, os serviços externos presentes no site e os canais para exercer seus direitos de privacidade.",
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
      intro="A Click Negócios Mídia é responsável pelo tratamento das informações recebidas em seus formulários. Esta política explica quais dados usamos, para quais finalidades e como você pode exercer seus direitos. A simples navegação pelo site não representa consentimento para qualquer uso dos seus dados."
    >
      <LegalSection title="Informações que você nos envia">
        <p>
          Quando você preenche um formulário do site (Contato, Vídeos, Sites, Landing Pages ou
          Aplicativos), recebemos nome, empresa, WhatsApp, segmento e as respostas sobre seu
          projeto. O registro inclui também a página de origem, a data do envio e o resumo da
          solicitação. As informações são armazenadas na Lovable Cloud.
        </p>
        <p>
          Usamos essas informações para responder ao contato, entender suas necessidades,
          preparar propostas e dar continuidade ao atendimento. Não vendemos seus dados nem
          os fornecemos a terceiros para publicidade. Evite informar dados sensíveis, senhas
          ou informações pessoais de outras pessoas nos campos livres.
        </p>
        <p>
          O formulário tenta salvar a solicitação antes de abrir o WhatsApp com uma mensagem
          preenchida. Você confirma o envio da mensagem no próprio WhatsApp. Se o registro no
          site falhar, a opção de contato pelo WhatsApp permanece disponível. A conversa nesse
          serviço segue também a política de privacidade do WhatsApp, fornecido pela Meta.
        </p>
      </LegalSection>

      <LegalSection title="Finalidades e bases legais">
        <p>
          O atendimento e a preparação de uma proposta solicitada por você podem envolver
          procedimentos preliminares à contratação. Conforme a finalidade, o tratamento também
          pode se apoiar na execução de contrato, no cumprimento de obrigações legais ou no
          legítimo interesse, respeitando seus direitos. Quando um uso exigir consentimento,
          ele deverá ser solicitado de forma específica e poderá ser revogado.
        </p>
      </LegalSection>

      <LegalSection title="Armazenamento, segurança e compartilhamento">
        <p>
          Os registros dos formulários não ficam disponíveis para consulta pública. Adotamos
          controles de acesso e comunicação segura para reduzir o risco de acesso indevido,
          sem prometer segurança absoluta.
        </p>
        <p>
          Prestadores de hospedagem e armazenamento, incluindo a Lovable Cloud, processam
          informações para viabilizar o site e o atendimento. Esses serviços podem envolver
          processamento fora do Brasil, sujeito às regras aplicáveis de proteção de dados.
          Informações também poderão ser fornecidas quando houver obrigação legal.
        </p>
        <p>
          Mantemos os dados pelo tempo necessário ao atendimento e às finalidades descritas,
          considerando obrigações legais e o exercício regular de direitos. Você pode solicitar
          informações sobre a retenção ou pedir a exclusão; eventual necessidade de conservação
          será informada no atendimento.
        </p>
      </LegalSection>

      <LegalSection title="Estatísticas de visita (sem cookies)">
        <p>
          Na versão hospedada na Lovable, usamos suas estatísticas de visitantes. Essa ferramenta não usa cookies,
          não guarda nada no seu dispositivo, não mantém endereços de IP e não identifica
          visitantes.
        </p>
        <p>
          Ela registra as páginas visitadas, a origem das visitas, o país, o navegador, o sistema
          operacional, o tipo de dispositivo, o tempo de permanência, a velocidade de carregamento,
          erros e cliques em botões e links.
        </p>
        <p>
          Registramos cliques em botões e links de todos os visitantes, a menos que o seu navegador
          envie um sinal de Global Privacy Control.
        </p>
        <p>
          Contamos estatísticas básicas de visita para todos os visitantes: páginas visitadas,
          tempo na página, velocidade de carregamento e erros. Isso não usa cookies e não
          identifica você.
        </p>
        <p>
          Os dados detalhados são mantidos por 90 dias. Resumos diários — contagem de visitas e de
          visualizações de páginas, páginas vistas e origem das visitas —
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
        <p>
          Essa descrição se refere à hospedagem na Lovable e não pressupõe que a mesma ferramenta
          esteja ativa em versões hospedadas em outros serviços, como a Vercel.
        </p>
      </LegalSection>

      <LegalSection title="Cookie estritamente necessário de hospedagem">
        <p>
          Na versão hospedada na Lovable, o provedor define um cookie estritamente necessário. Ele garante que todas as
          páginas que você carrega venham da mesma versão do site. Não guarda informações sobre
          você e expira em até 7 dias.
        </p>
      </LegalSection>

      <LegalSection title="Fontes e serviços externos">
        <p>
          O site carrega fontes do Google Fonts. Ao solicitar esses arquivos, seu navegador se
          conecta ao Google e transmite dados técnicos, como endereço IP e informações do
          navegador. Consulte a{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
            Política de Privacidade do Google
          </a>{" "}
          para conhecer o tratamento realizado por esse serviço.
        </p>
      </LegalSection>

      <LegalSection title="Redes sociais e links externos">
        <p>
          O site contém links para Facebook, Instagram, YouTube, TikTok, WhatsApp e e-mail. Ao clicar nesses links,
          você passa a interagir diretamente com esses serviços, e seus dados são tratados conforme
          as políticas de privacidade de cada um.
        </p>
      </LegalSection>

      <LegalSection title="Seus direitos">
        <p>
          Nos termos da LGPD (Lei Geral de Proteção de Dados — Lei nº 13.709/2018), você pode
          solicitar confirmação de tratamento, acesso e correção, além de informações sobre
          compartilhamento. Conforme as condições previstas na lei, também pode pedir
          anonimização, bloqueio, exclusão ou portabilidade, opor-se a um tratamento e revogar
          consentimento quando essa for a base utilizada. A revogação não invalida tratamentos
          anteriores realizados de forma legítima.
        </p>
        <p>
          Para fazer um pedido, escreva para{" "}
          <a
            href="mailto:clicknegociosmidia@gmail.com"
            className="font-semibold text-primary hover:underline"
          >
            clicknegociosmidia@gmail.com
          </a>{" "}
          indicando seu pedido. Poderemos solicitar apenas as informações necessárias para
          confirmar sua identidade e evitar que seus dados sejam entregues a outra pessoa.
        </p>
        <p>
          Alguns pedidos podem ter limites legais, como a conservação de informações para
          cumprimento de uma obrigação. Quando isso ocorrer, explicaremos o motivo. Você
          também pode apresentar uma petição à Autoridade Nacional de Proteção de Dados (ANPD),
          conforme as regras aplicáveis.
        </p>
      </LegalSection>

      <LegalSection title="Atualizações desta política">
        <p>
          Esta política pode ser atualizada para refletir mudanças no site ou nas práticas de
          tratamento. A data no início da página identifica a versão vigente. Uma atualização
          não substitui a obtenção de consentimento específico quando ele for necessário.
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

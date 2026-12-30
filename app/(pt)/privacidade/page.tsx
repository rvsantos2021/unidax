import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import Link from "next/link";

export const metadata = {
  title: "Política de Privacidade | UNIDAX",
  description: "Saiba como a UNIDAX coleta, usa e protege seus dados pessoais em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).",
  alternates: { canonical: "/privacidade" },
};

export default function Privacidade() {
  return (
    <main>
      <PageHero
        eyebrow="Privacidade"
        title="Respeito aos seus dados faz parte da nossa arquitetura."
        text="Transparência sobre como coletamos, usamos e protegemos suas informações, em conformidade com a LGPD."
        image="/assets/img/juridico-hero.webp"
      />

      <section className="section">
        <div className="container content-intro">

          {/* 1. Identificação do controlador */}
          <Reveal>
            <div className="eyebrow">Controlador de dados</div>
            <h2>Quem é responsável pelo tratamento.</h2>
            <p>
              O controlador dos dados pessoais coletados neste site é a <strong>UNIDAX Tecnologia Ltda.</strong>,
              empresa com sede no Brasil, responsável por definir as finalidades e os meios de tratamento
              das informações. Para exercer seus direitos ou tirar dúvidas sobre esta política, entre em
              contato pelo e-mail <a href="mailto:contato@unidax.com.br">contato@unidax.com.br</a>.
            </p>
          </Reveal>

          {/* 2. Dados coletados */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Quais dados coletamos e como.</h2>
            <p>
              A UNIDAX coleta apenas os dados estritamente necessários para cada finalidade descrita nesta
              política. Não comercializamos informações pessoais e não realizamos perfilamento automatizado
              para decisões que produzam efeitos jurídicos sobre os titulares.
            </p>

            <h3 style={{ marginTop: 32, fontSize: 18 }}>Formulário de contato</h3>
            <p>
              Ao preencher o formulário disponível no site, coletamos: nome completo, empresa, endereço
              de e-mail, telefone (opcional), área de interesse e mensagem. Esses dados são fornecidos
              voluntariamente pelo titular e são necessários para que possamos responder à solicitação.
            </p>
            <p>
              Coletamos também dados de atribuição de marketing — parâmetros UTM (fonte, mídia, campanha,
              conteúdo, termo), identificadores de clique de plataformas de anúncio (gclid, fbclid),
              URL da página de origem e endereço de referência (referrer) — com a finalidade exclusiva
              de entender como o usuário chegou ao site e medir a efetividade das nossas comunicações.
            </p>

            <h3 style={{ marginTop: 32, fontSize: 18 }}>Cookies e armazenamento local</h3>
            <p>
              Utilizamos o <code>localStorage</code> do navegador para armazenar sua preferência em
              relação ao uso de cookies de analytics. Essa informação permanece exclusivamente no seu
              dispositivo e não é transmitida a servidores da UNIDAX.
            </p>
            <p>
              Não utilizamos cookies de rastreamento, publicidade comportamental ou qualquer mecanismo
              de identificação persistente sem o seu consentimento prévio.
            </p>

            <h3 style={{ marginTop: 32, fontSize: 18 }}>Analytics (Google Analytics 4)</h3>
            <p>
              O Google Analytics 4 (GA4) é carregado <strong>somente após consentimento explícito</strong>
              do usuário, concedido pelo banner de privacidade exibido na primeira visita. Caso você
              recuse ou não interaja com o banner, nenhum script de analytics é executado.
            </p>
            <p>
              Quando habilitado, o GA4 coleta dados de navegação de forma agregada e anonimizada
              (com <code>anonymize_ip: true</code>), incluindo páginas visitadas, tempo de sessão,
              dispositivo e localização aproximada. Esses dados são processados pelo Google LLC
              nos termos da política de privacidade do Google Analytics.
            </p>

            <h3 style={{ marginTop: 32, fontSize: 18 }}>Chat ao vivo (tawk.to)</h3>
            <p>
              O widget de chat ao vivo do tawk.to é carregado <strong>somente após consentimento explícito</strong>
              do usuário. Caso você recuse ou não interaja com o banner de privacidade, nenhum script
              do tawk.to é executado.
            </p>
            <p>
              Quando habilitado, o tawk.to pode coletar o conteúdo das mensagens trocadas no chat,
              endereço IP, dados de comportamento de navegação na página e informações do dispositivo.
              Os dados são processados pelo tawk.to conforme sua política de privacidade.
            </p>

            <h3 style={{ marginTop: 32, fontSize: 18 }}>Dados técnicos de acesso</h3>
            <p>
              Os servidores podem registrar automaticamente informações técnicas como endereço IP,
              tipo de navegador, sistema operacional e horário de acesso, exclusivamente para fins
              de segurança, prevenção de abusos e estabilidade operacional do site.
            </p>
          </Reveal>

          {/* 3. Finalidades e bases legais */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Para que usamos seus dados.</h2>
            <p>
              Cada finalidade está fundamentada em uma base legal prevista na LGPD
              (Lei nº 13.709/2018, art. 7º):
            </p>

            <div className="detail-grid" style={{ marginTop: 28 }}>
              {[
                {
                  num: "01",
                  title: "Responder à sua solicitação",
                  text: "Usamos nome, empresa, e-mail, telefone e mensagem para retornar o contato iniciado por você. Base legal: execução de diligências pré-contratuais a pedido do titular (art. 7º, V).",
                },
                {
                  num: "02",
                  title: "Medir o desempenho do site",
                  text: "Usamos dados de analytics agregados para entender o uso do site e melhorar a experiência. Base legal: consentimento (art. 7º, I) — coletado exclusivamente após aceite explícito.",
                },
                {
                  num: "03",
                  title: "Atribuição de marketing",
                  text: "Parâmetros UTM e identificadores de clique são usados para avaliar a efetividade de campanhas e canais de aquisição. Base legal: legítimo interesse da UNIDAX (art. 7º, IX), proporcional e não invasivo.",
                },
                {
                  num: "04",
                  title: "Segurança e prevenção de abusos",
                  text: "Dados técnicos de acesso e endereço IP são usados para rate limiting, detecção de bots e proteção contra envios maliciosos. Base legal: legítimo interesse (art. 7º, IX).",
                },
                {
                  num: "05",
                  title: "Encaminhamento a CRM",
                  text: "Quando configurado, os dados do formulário são encaminhados ao sistema de gestão de relacionamento da UNIDAX para acompanhamento comercial. Base legal: execução de diligências pré-contratuais (art. 7º, V).",
                },
                {
                  num: "06",
                  title: "Cumprimento de obrigação legal",
                  text: "Podemos reter ou compartilhar dados quando exigido por lei, regulação, ordem judicial ou autoridade competente. Base legal: cumprimento de obrigação legal (art. 7º, II).",
                },
              ].map((item) => (
                <div key={item.num} className="detail-card">
                  <span className="number">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* 4. Compartilhamento */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Com quem compartilhamos.</h2>
            <p>
              A UNIDAX não vende, aluga nem cede dados pessoais a terceiros para fins comerciais.
              O compartilhamento ocorre apenas nas situações abaixo, sempre limitado ao mínimo
              necessário:
            </p>
            <ul style={{ paddingLeft: 20, lineHeight: 2, marginTop: 12, fontSize: 14, color: "var(--muted)" }}>
              <li>
                <strong style={{ color: "var(--text)" }}>Resend</strong> — plataforma de envio de e-mail transacional utilizada
                para encaminhar o conteúdo do formulário à equipe da UNIDAX. Os dados não são
                usados pelo Resend para fins próprios.
              </li>
              <li>
                <strong style={{ color: "var(--text)" }}>Google Analytics 4</strong> — somente quando o usuário concede
                consentimento. Dados anonimizados de navegação são processados pelo Google LLC.
              </li>
              <li>
                <strong style={{ color: "var(--text)" }}>tawk.to</strong> — plataforma de chat ao vivo utilizada para
                atendimento em tempo real aos visitantes do site. Ativada somente após consentimento
                explícito do usuário. Base legal: consentimento (art. 7º, I da LGPD). Dados processados
                conforme a{" "}
                <a href="https://www.tawk.to/privacy-policy/" target="_blank" rel="noopener noreferrer">
                  Política de Privacidade do tawk.to
                </a>.
              </li>
              <li>
                <strong style={{ color: "var(--text)" }}>CRM interno</strong> — quando configurado, os dados do formulário
                são encaminhados ao sistema de relacionamento da própria UNIDAX para gestão
                do processo comercial.
              </li>
              <li>
                <strong style={{ color: "var(--text)" }}>Autoridades públicas</strong> — quando exigido por lei, regulação
                ou ordem judicial válida.
              </li>
            </ul>
          </Reveal>

          {/* 5. Retenção */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Por quanto tempo guardamos.</h2>
            <p>
              Os dados coletados pelo formulário de contato são retidos pelo tempo necessário para
              responder à solicitação e, caso haja relacionamento comercial, pelo prazo exigido pela
              legislação aplicável (em especial o Código Civil, que prevê prescrição de até 10 anos
              para obrigações gerais).
            </p>
            <p>
              Dados de analytics são retidos conforme a política de retenção configurada no Google
              Analytics (padrão: 14 meses). Dados técnicos de acesso são retidos pelo tempo mínimo
              necessário para fins de segurança e podem ser excluídos a qualquer momento.
            </p>
            <p>
              A preferência de consentimento armazenada em <code>localStorage</code> permanece no
              dispositivo do usuário e pode ser removida limpando os dados de navegação do browser.
            </p>
          </Reveal>

          {/* 6. Direitos dos titulares */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Seus direitos como titular.</h2>
            <p>
              A LGPD (art. 18) garante aos titulares os seguintes direitos, que podem ser exercidos
              a qualquer momento mediante solicitação ao e-mail <a href="mailto:contato@unidax.com.br">contato@unidax.com.br</a>:
            </p>
            <div className="bullet-list" style={{ marginTop: 24 }}>
              {[
                ["Confirmação e acesso", "Saber se tratamos seus dados e obter uma cópia das informações que mantemos sobre você."],
                ["Correção", "Solicitar a atualização de dados incompletos, inexatos ou desatualizados."],
                ["Anonimização, bloqueio ou eliminação", "Pedir a anonimização, o bloqueio ou a exclusão de dados desnecessários ou tratados em desconformidade com a lei."],
                ["Portabilidade", "Solicitar a transferência dos seus dados a outro fornecedor de serviço ou produto, quando aplicável."],
                ["Revogação do consentimento", "Retirar o consentimento dado para tratamentos baseados nessa base legal, sem prejuízo dos tratamentos realizados anteriormente."],
                ["Oposição", "Opor-se a tratamento realizado com fundamento em hipótese diversa do consentimento, em caso de descumprimento da lei."],
                ["Informação sobre compartilhamento", "Saber com quais entidades públicas e privadas seus dados são compartilhados."],
                ["Revisão de decisões automatizadas", "Solicitar revisão de decisões tomadas com base unicamente em tratamento automatizado, quando aplicável."],
              ].map(([title, text]) => (
                <div key={title as string} className="bullet">
                  <strong>{title as string}</strong>
                  <p>{text as string}</p>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 24 }}>
              Responderemos às solicitações em até 15 dias corridos. Para solicitações que exijam
              verificação de identidade, podemos pedir documentação complementar.
            </p>
          </Reveal>

          {/* 7. Segurança */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Como protegemos seus dados.</h2>
            <p>
              O site é servido exclusivamente via HTTPS com HSTS habilitado. As APIs de backend
              implementam validação de entrada com esquemas tipados, rate limiting por IP, proteção
              contra bots (campo honeypot) e limite de tamanho de requisição. Os dados em trânsito
              são criptografados por TLS. O acesso às credenciais de serviços de terceiros (Resend,
              Google Analytics, CRM) é restrito ao ambiente de servidor e nunca exposto ao cliente.
            </p>
            <p>
              Em caso de incidente de segurança que envolva dados pessoais, a UNIDAX notificará
              a Autoridade Nacional de Proteção de Dados (ANPD) e os titulares afetados nos prazos
              previstos na LGPD e nas regulamentações da ANPD.
            </p>
          </Reveal>

          {/* 8. Cookies e como gerenciar */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Gerenciando suas preferências de cookies.</h2>
            <p>
              Na sua primeira visita ao site, exibimos um banner de privacidade com as opções
              &ldquo;Aceitar&rdquo; e &ldquo;Recusar&rdquo;. Sua escolha é registrada no <code>localStorage</code>{" "}
              do seu navegador com a chave <code>unidax-analytics-consent</code>.
            </p>
            <p>
              Para alterar sua preferência a qualquer momento, limpe os dados de site do seu
              navegador (Configurações → Privacidade → Limpar dados de navegação → Dados de sites)
              e recarregue a página. O banner será exibido novamente.
            </p>
            <p>
              Você também pode instalar extensões de bloqueio de rastreadores ou configurar seu
              navegador para bloquear scripts de terceiros. O site funciona normalmente sem o
              Google Analytics habilitado.
            </p>
          </Reveal>

          {/* 9. Transferência internacional */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Transferência internacional de dados.</h2>
            <p>
              Os serviços de terceiros utilizados (Resend, Google Analytics e tawk.to) processam dados em
              infraestrutura que pode estar localizada fora do Brasil, incluindo os Estados Unidos.
              Essas transferências são realizadas com base nas salvaguardas previstas no art. 33 da
              LGPD, incluindo cláusulas contratuais padrão e conformidade com as políticas das
              respectivas autoridades de proteção de dados.
            </p>
          </Reveal>

          {/* 10. Atualizações */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Atualizações desta política.</h2>
            <p>
              Esta política pode ser atualizada periodicamente para refletir mudanças na legislação,
              em nossos serviços ou nas práticas de tratamento de dados. A data da última revisão
              é indicada no rodapé desta página. Alterações relevantes serão comunicadas no próprio
              site. Recomendamos a consulta periódica.
            </p>
            <p>
              A continuidade do uso do site após uma atualização implica a ciência das novas condições.
              Para tratamentos que dependam de consentimento, solicitaremos nova manifestação quando
              as condições forem materialmente alteradas.
            </p>
          </Reveal>

          {/* 11. Contato e DPO */}
          <Reveal>
            <h2 style={{ marginTop: 56 }}>Contato e encarregado de dados.</h2>
            <p>
              Para exercer seus direitos, esclarecer dúvidas ou registrar uma reclamação sobre o
              tratamento dos seus dados pessoais, entre em contato:
            </p>
            <ul style={{ paddingLeft: 20, lineHeight: 2.2, marginTop: 12, fontSize: 14 }}>
              <li><strong>E-mail:</strong> <a href="mailto:contato@unidax.com.br">contato@unidax.com.br</a></li>
              <li><strong>Site:</strong> <Link href="/contato">unidax.com.br/contato</Link></li>
            </ul>
            <p style={{ marginTop: 16 }}>
              Caso não obtenha resposta satisfatória, você pode apresentar reclamação à{" "}
              <strong>Autoridade Nacional de Proteção de Dados (ANPD)</strong>, por meio dos
              canais disponíveis em <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">gov.br/anpd</a>.
            </p>
            <p style={{ marginTop: 16, fontSize: 13, color: "var(--muted)" }}>
              Última revisão: junho de 2025.
            </p>
          </Reveal>

        </div>
      </section>
    </main>
  );
}

import { useEffect } from "react";
import "./preview-home.css";
import { SiteFooter, SiteHeader } from "./SiteChrome";

const PRIVACY_EMAIL = "mailto:rodrigorico312@gmail.com";

export default function PrivacyPolicyPage() {
  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;

    document.title = "Política de Privacidade | Polla Coelho Contabilidade Boutique";
    if (description) {
      description.content =
        "Saiba como a Polla Coelho Contabilidade Boutique trata dados pessoais, contatos, formulários e tecnologias de medição em seu site.";
    }

    return () => {
      document.title = previousTitle;
      if (description && previousDescription) description.content = previousDescription;
    };
  }, []);

  return (
    <main className="preview-home privacy-page">
      <SiteHeader navigationId="privacy-navigation" />

      <section className="privacy-hero">
        <div className="preview-container">
          <p className="preview-kicker">Transparência e proteção de dados</p>
          <h1>Política de Privacidade</h1>
          <p>
            Esta política explica, em linguagem direta, quais dados podem ser
            tratados pela Polla Coelho Contabilidade Boutique quando você acessa o site ou
            entra em contato conosco.
          </p>
        </div>
      </section>

      <section className="privacy-content">
        <div className="preview-container privacy-content__grid">
          <aside>
            <strong>Polla Coelho Contabilidade Boutique</strong>
            <p>CNPJ 62.560.654/0001-27</p>
            <p>CRC/PA 024335</p>
            <a href="mailto:rodrigorico312@gmail.com">rodrigorico312@gmail.com</a>
          </aside>
          <article>
            <section>
              <h2>1. Quais dados podem ser coletados</h2>
              <p>
                Podemos receber os dados que você informa em formulários, no
                WhatsApp ou por email, como nome, telefone, cidade, dados da
                empresa, segmento, faturamento aproximado e a descrição da sua
                necessidade. Também podem ser registrados dados técnicos de
                navegação, como endereço IP, navegador, dispositivo, páginas
                acessadas e eventos de interação.
              </p>
              <p>
                Ao informar o CNPJ na solicitação de atendimento, o número é
                consultado automaticamente na BrasilAPI para localizar dados
                públicos da empresa. Exibimos nome empresarial, nome fantasia,
                município/UF, situação cadastral e atividade principal para sua
                confirmação. Essa base pode estar desatualizada e não substitui
                uma análise fiscal. Você pode continuar sem informar o CNPJ.
              </p>
            </section>
            <section>
              <h2>2. Para que usamos esses dados</h2>
              <p>
                Os dados são usados para responder contatos, realizar avaliações
                iniciais, preparar propostas, prestar serviços contratados,
                manter a segurança do site, cumprir obrigações legais e entender
                quais conteúdos e serviços são mais úteis ao público.
              </p>
            </section>
            <section>
              <h2>3. Cookies e tecnologias de medição</h2>
              <p>
                A medição opcional com Meta Pixel e Google Analytics depende da sua escolha no aviso de privacidade. Você pode recusá-la e alterar a escolha em “Preferências de cookies”, no rodapé. Não enviamos nome, telefone, e-mail, respostas do formulário ou valores da calculadora aos eventos de medição. A recusa não impede o atendimento.
                A calculadora processa seus valores no próprio navegador. Para relacionar uma solicitação à sua origem, conservamos na sessão os parâmetros de campanha, a página inicial e o domínio de referência, sem dados de contato. O formulário encaminha essa origem junto à solicitação para os canais operacionais do escritório.
              </p>
              <p>
                Saiba <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR" target="_blank" rel="noreferrer">como o Google usa informações de sites e apps que utilizam seus serviços</a>, incluindo cookies e tecnologias semelhantes empregados na medição autorizada.
              </p>
            </section>
            <section>
              <h2>4. Compartilhamento e armazenamento</h2>
              <p>
                Os dados podem ser processados por fornecedores necessários ao
                funcionamento do site, hospedagem, formulários, comunicação e
                análise de desempenho. Não comercializamos dados pessoais. O
                acesso é limitado ao necessário e as informações são mantidas
                pelo período compatível com a finalidade ou com exigências legais.
              </p>
            </section>
            <section>
              <h2>5. Guia gratuito pelo Instagram</h2>
              <p>
                Ao comentar a palavra GUIA em uma publicação habilitada da
                Polla Coelho Contabilidade Boutique, você solicita o envio do material no
                Direct. Usamos os identificadores do comentário e da publicação,
                o texto e os dados públicos retornados pela Meta para reconhecer
                esse pedido, enviar uma resposta privada com o link e publicar
                a confirmação quando a API aceitar o envio.
              </p>
              <p>
                O processamento utiliza a plataforma Meta e uma automação própria
                hospedada em servidor da Nacional. No fluxo ativo, o texto do
                comentário é conservado por até 14 dias; os identificadores e
                estados operacionais, por até 90 dias, para controlar duplicidade,
                falhas e confirmações. A aceitação pela API é registrada
                separadamente de eventual confirmação de entrega ou leitura.
              </p>
              <p>
                O guia pode ser acessado sem cadastro. Para pedir a interrupção
                desse tratamento ou a eliminação dos registros quando cabível,
                utilize o canal de contato indicado nesta política.
              </p>
            </section>
            <section>
              <h2>6. Seus direitos</h2>
              <p>
                Nos termos da Lei Geral de Proteção de Dados, você pode solicitar
                confirmação do tratamento, acesso, correção, eliminação quando
                cabível, informação sobre compartilhamentos e revogação do
                consentimento. Algumas informações poderão ser conservadas para
                cumprimento de obrigações legais ou defesa de direitos.
              </p>
            </section>
            <section>
              <h2>7. Como falar conosco</h2>
              <p>
                Para dúvidas ou solicitações relacionadas a dados pessoais,
                escreva para <a href="mailto:rodrigorico312@gmail.com">rodrigorico312@gmail.com</a>
                ou envie sua solicitação pelo e-mail institucional.
              </p>
              <a className="preview-button preview-button--primary" href={PRIVACY_EMAIL}>
                Enviar solicitação por e-mail
              </a>
            </section>
          </article>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

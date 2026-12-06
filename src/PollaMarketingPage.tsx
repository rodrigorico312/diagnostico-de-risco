import { OperatingChart } from "./PollaHome";
import { diagnosticUrl, Faq, PremiumFooter, PremiumHeader } from "./PremiumSite";
import { premiumMetadata, serviceDetails } from "./premium-content";
import { usePageSeo } from "./usePageSeo";
import "./polla-flowbite-preview.css";

export const consultingHref = "/consultoria-financeira-tributaria";

const services = [
  { title: "Contabilidade empresarial", text: "Impostos, folha e obrigações em uma rotina que acompanha a sua operação.", href: "/contabilidade-empresarial" },
  { title: "Consultoria de gestão financeira", text: "Organize entradas, saídas e custos para tomar decisões com os números da empresa.", href: consultingHref },
  { title: "Regularização de empresas", text: "Entenda as pendências da empresa e o que precisa ser resolvido primeiro.", href: "/solucoes/regularizar-cnpj-inscricao" },
];

const deliverables = [
  { title: "Diagnóstico da operação", text: "Mapeamos como você vende, recebe e paga para identificar os pontos que precisam de atenção primeiro." },
  { title: "Controles de caixa", text: "Organizamos contas a pagar e a receber com sua equipe, definindo responsáveis e frequência de atualização." },
  { title: "Acompanhamento", text: "Lemos os números com você e combinamos o que acompanhar a partir das decisões que a empresa precisa tomar." },
];

const questions = [
  ["Já tenho contador. Posso contratar a consultoria?", "Sim. A consultoria pode ter escopo próprio, focado nos controles e nas decisões financeiras da empresa."],
  ["O que preciso levar para a primeira conversa?", "Conte como acompanha entradas e saídas hoje e qual decisão está difícil de tomar. A partir dessa conversa, orientamos quais informações reunir."],
  ["O atendimento pode ser online?", "Sim. O escritório fica em Santarém, no Pará, e atende empresas de todo o Brasil online."],
];

function ContactBand({ consulting = false }: { consulting?: boolean }) {
  return <section className="pf-contact pf-section" aria-labelledby="pf-contact-title">
    <div className="pf-wrap pf-contact-inner">
      <div>
        <h2 id="pf-contact-title">{consulting ? "Qual decisão está difícil de tomar?" : "Vamos conversar sobre sua empresa?"}</h2>
        <p>{consulting ? "Conte como você acompanha o financeiro hoje e o que gostaria de entender." : "Conte o que você precisa resolver. A gente orienta por onde começar."}</p>
      </div>
      <a className="nc-button" href={diagnosticUrl(consulting ? "Consultoria financeira" : "Página inicial")}>Solicitar atendimento <span aria-hidden="true">↗</span></a>
    </div>
  </section>;
}

function Home() {
  return <>
    <section className="pf-home-hero" aria-labelledby="pf-home-title">
      <div className="pf-wrap pf-home-opening">
        <div className="pf-home-copy">
          <p className="pf-label">Santarém · Atendimento em todo o Brasil</p>
          <h1 id="pf-home-title">Contabilidade e gestão financeira</h1>
          <p>Da rotina contábil às decisões de caixa, a Polla Coelho ajuda você a organizar os números e entender o que eles mostram sobre a operação.</p>
          <div className="pf-actions">
            <a className="nc-button" href={diagnosticUrl("Página inicial")}>Solicitar atendimento <span aria-hidden="true">↗</span></a>
            <a className="pf-link" href="#solucoes">Conhecer os serviços <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <img className="pf-home-image" src="/assets/polla/mesa-analise.webp" width="1280" height="1040" fetchPriority="high" alt="" />
      </div>
    </section>

    <section id="solucoes" className="pf-section pf-services" aria-labelledby="pf-services-title">
      <div className="pf-wrap">
        <h2 id="pf-services-title">Como podemos ajudar</h2>
        <ul className="pf-service-grid">
          {services.map(({ title, text, href }) => <li key={href}>
            <a href={href}>
              <h3>{title}</h3>
              <p>{text}</p>
              <span aria-hidden="true">↗</span>
            </a>
          </li>)}
        </ul>
        <a className="pf-link" href="/mei-em-crescimento">Veja o que muda quando o MEI cresce <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section className="pf-section pf-example" aria-labelledby="pf-example-title">
      <div className="pf-wrap pf-split">
        <div>
          <h2 id="pf-example-title">As vendas subiram. E os custos?</h2>
          <p>No exemplo, a empresa vendeu mais em março. Como os custos cresceram ainda mais que as vendas, a diferença entre receita e custos passou de R$ 9 mil para R$ 6 mil.</p>
          <p>Esse sinal ajuda a localizar o que a empresa precisa investigar antes de decidir o que mudar.</p>
          <a className="pf-link" href={consultingHref}>Conhecer a consultoria financeira <span aria-hidden="true">↗</span></a>
        </div>
        <OperatingChart showInsight={false} />
      </div>
    </section>

    <section className="pf-section pf-resources" aria-labelledby="pf-resources-title">
      <div className="pf-wrap pf-split">
        <h2 id="pf-resources-title">Ferramentas e orientações</h2>
        <nav aria-label="Recursos para empresas">
          <a href="/calculadora-mei">Calcular o faturamento do MEI <span aria-hidden="true">↗</span></a>
          <a href="/conteudos-e-ferramentas">Explorar guias e ferramentas <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </section>

    <ContactBand />
  </>;
}

function Consulting() {
  return <>
    <section className="pf-section pf-consult" aria-labelledby="pf-consult-title">
      <div className="pf-wrap pf-split">
        <div>
          <p className="pf-label">Consultoria de gestão financeira</p>
          <h1 id="pf-consult-title">Sua empresa vende. O que fica no caixa?</h1>
          <p>Organizamos com a sua equipe a rotina de contas a pagar, contas a receber e fluxo de caixa. Assim, você enxerga o que pode comprometer com as próximas decisões.</p>
          <div className="pf-actions">
            <a className="nc-button" href={diagnosticUrl("Consultoria financeira")}>Solicitar atendimento <span aria-hidden="true">↗</span></a>
            <a className="pf-link" href="#entregas">Ver as entregas <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <OperatingChart />
      </div>
    </section>

    <section className="pf-section pf-analysis" aria-labelledby="pf-analysis-title">
      <div className="pf-wrap pf-split">
        <h2 id="pf-analysis-title">Onde a análise começa</h2>
        <div>
          <p>No gráfico, a receita subiu R$ 3 mil de fevereiro a março. No mesmo período, os custos subiram R$ 6 mil. A primeira pergunta é quais despesas explicam esse aumento.</p>
          <p>Pra entender o efeito no caixa, também é preciso olhar quando os clientes pagaram e quando as contas venceram. Essa leitura ajuda a decidir onde agir primeiro.</p>
        </div>
      </div>
    </section>

    <section id="entregas" className="pf-section pf-services" aria-labelledby="pf-deliverables-title">
      <div className="pf-wrap">
        <h2 id="pf-deliverables-title">O que a consultoria entrega</h2>
        <ul className="pf-service-grid pf-deliverables">
          {deliverables.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ul>
      </div>
    </section>

    <section className="pf-section pf-questions" aria-labelledby="pf-questions-title">
      <div className="pf-wrap pf-split">
        <h2 id="pf-questions-title">Antes de começar</h2>
        <Faq items={questions} />
      </div>
    </section>

    <section className="pf-section pf-resources" aria-labelledby="pf-related-title">
      <div className="pf-wrap pf-split">
        <h2 id="pf-related-title">Serviços relacionados</h2>
        <nav aria-label="Serviços relacionados">
          {serviceDetails[consultingHref].related.map(([label, href]) => <a key={href} href={href}>{label}<span aria-hidden="true">↗</span></a>)}
        </nav>
      </div>
    </section>
    <ContactBand consulting />
  </>;
}

export default function PollaMarketingPage({ consulting = false }: { consulting?: boolean }) {
  const path = consulting ? consultingHref : "/";
  usePageSeo({ ...premiumMetadata[path], path });

  return <div className="nc-site pf-preview">
    <PremiumHeader />
    <main id="conteudo">{consulting ? <Consulting /> : <Home />}</main>
    <PremiumFooter />
  </div>;
}

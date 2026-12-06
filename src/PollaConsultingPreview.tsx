import { useEffect } from "react";
import { OperatingChart } from "./PollaHome";
import { diagnosticUrl, PremiumFooter, PremiumHeader } from "./PremiumSite";
import "./polla-consulting-preview.css";

const deliverables = [
  {
    title: "Diagnóstico da operação",
    description: "Conferimos como a empresa vende, recebe e paga. Você entende onde faltam informações e quais pontos merecem atenção primeiro.",
  },
  {
    title: "Controles financeiros",
    description: "Montamos com sua equipe a rotina de contas a pagar, contas a receber e fluxo de caixa, com responsáveis e frequência de atualização.",
  },
  {
    title: "Leitura dos números com a equipe",
    description: "Mostramos como acompanhar caixa, custos e resultado. A partir dessa leitura, combinamos o que fazer primeiro e o que acompanhar depois.",
  },
];

export default function PollaConsultingPreview() {
  useEffect(() => {
    document.title = "Consultoria de gestão financeira | Polla Coelho";
  }, []);

  return (
    <div className="nc-site">
      <PremiumHeader />
      <main id="conteudo" className="pc-consulting">
        <section className="pc-consulting-hero" aria-labelledby="consulting-heading">
          <div className="nc-container">
            <p className="pc-consulting-label">Consultoria de gestão financeira</p>
            <div className="pc-consulting-intro">
              <h1 id="consulting-heading">Sua empresa vende.<br />O que fica no caixa?</h1>
              <p>Organizamos o financeiro com a sua equipe para você enxergar o que entra, o que sai e quanto pode comprometer com as próximas decisões.</p>
            </div>
            <a className="pc-consulting-button pc-consulting-button-outline" href="#analise">Ver uma análise na prática <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section id="analise" className="pc-consulting-analysis" aria-labelledby="analysis-heading">
          <div className="nc-container pc-consulting-analysis-grid">
            <div className="pc-consulting-analysis-copy">
              <h2 id="analysis-heading">O mês vendeu mais. Por que a diferença caiu?</h2>
              <p>Em março, a receita subiu R$ 3 mil e os custos aumentaram R$ 6 mil. A diferença entre os dois encolheu mesmo com mais vendas.</p>
              <dl>
                <div><dt>Fevereiro</dt><dd>R$ 9 mil</dd></div>
                <div><dt>Março</dt><dd>R$ 6 mil</dd></div>
              </dl>
              <p>Com esse sinal, investigamos o que puxou os custos. Pra entender o efeito no caixa, também precisamos olhar quando os clientes pagaram e quando as contas venceram.</p>
            </div>
            <OperatingChart showInsight={false} />
          </div>
        </section>

        <section className="pc-consulting-deliverables" aria-labelledby="deliverables-heading">
          <div className="nc-container pc-consulting-deliverables-grid">
            <h2 id="deliverables-heading">O que fica na sua empresa</h2>
            <ul>
              {deliverables.map(({ title, description }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pc-consulting-contact" aria-labelledby="consulting-contact-heading">
          <div className="nc-container pc-consulting-contact-grid">
            <div>
              <h2 id="consulting-contact-heading">Vamos olhar o financeiro da sua empresa?</h2>
              <p>Conte como você acompanha as entradas e saídas hoje e qual decisão está difícil de tomar.</p>
            </div>
            <a className="pc-consulting-button" href={diagnosticUrl("Consultoria financeira")}>Solicitar atendimento <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
      <PremiumFooter />
    </div>
  );
}

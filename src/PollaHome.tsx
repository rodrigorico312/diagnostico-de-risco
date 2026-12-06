import { type ComponentType, useEffect, useRef, useState } from "react";
import { premiumServices } from "./premium-content";
import type { OperatingPlotProps } from "./PollaOperatingPlot";
import "./polla-home.css";

const periods = [
  { name: "Jan", revenue: 36, cost: 29 },
  { name: "Fev", revenue: 43, cost: 34 },
  { name: "Mar", revenue: 46, cost: 40 },
  { name: "Abr", revenue: 48, cost: 39 },
];

export function OperatingChart({ showInsight = true }: { showInsight?: boolean } = {}) {
  const [series, setSeries] = useState<"both" | "result">("both");
  const showBoth = series === "both";
  const chartFrame = useRef<HTMLDivElement>(null);
  const [Plot, setPlot] = useState<ComponentType<OperatingPlotProps> | null>(null);
  const [plotFailed, setPlotFailed] = useState(false);

  useEffect(() => {
    const target = chartFrame.current;
    if (!target) return;
    let active = true;
    const loadPlot = () => {
      import("./PollaOperatingPlot").then(
        module => { if (active) setPlot(() => module.default); },
        () => { if (active) setPlotFailed(true); },
      );
    };
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      loadPlot();
    }, { rootMargin: "160px" });
    observer.observe(target);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, []);

  return (
    <figure className="pc-chart" aria-labelledby="pc-chart-heading">
      <figcaption>
        <p className="pc-overline">Exemplo ilustrativo</p>
        <h2 id="pc-chart-heading">Receita e custos da operação</h2>
        <p>Valores em milhares de reais</p>
      </figcaption>
      <div className="pc-chart-controls" role="group" aria-label="Série do gráfico">
        <button type="button" disabled={!Plot} aria-pressed={showBoth} onClick={() => setSeries("both")}>Receita e custos</button>
        <button type="button" disabled={!Plot} aria-pressed={!showBoth} onClick={() => setSeries("result")}>Diferença</button>
      </div>
      <div className="pc-chart-legend" aria-hidden="true">
        {showBoth ? <><span>Receita</span><span className="pc-legend-cost">Custos</span></> : <span>Receita menos custos</span>}
      </div>
      <div ref={chartFrame}>
        {Plot
          ? <Plot periods={periods} showBoth={showBoth} />
          : <div className="pc-chart-plot pc-chart-placeholder" role="status">
            {plotFailed ? "O gráfico não carregou. Consulte os valores na tabela abaixo." : "Carregando gráfico…"}
          </div>}
      </div>
      {showInsight && <p className="pc-chart-insight">Em março, a receita subiu. Como os custos cresceram mais, a diferença caiu de R$ 9 mil para R$ 6 mil.</p>}
      <details className="pc-chart-details">
        <summary>Ver valores do gráfico</summary>
        <table aria-label="Exemplo de receita e custos em milhares de reais">
          <thead><tr><th scope="col">Mês</th><th scope="col">Receita</th><th scope="col">Custos</th><th scope="col">Diferença</th></tr></thead>
          <tbody>{periods.map(item => <tr key={item.name}><th scope="row">{item.name}</th><td>{item.revenue}</td><td>{item.cost}</td><td>{item.revenue - item.cost}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}

export default function PollaHome({ contactHref }: { contactHref: string }) {
  return (
    <>
      <section className="pc-hero">
        <div className="nc-container pc-hero-grid">
          <div className="pc-hero-copy">
            <p className="pc-overline">Santarém · Atendimento em todo o Brasil</p>
            <h1>Contabilidade e gestão financeira para a sua empresa</h1>
            <p className="pc-hero-lead">Entendemos como sua empresa vende, recebe, gasta e cumpre suas obrigações. A partir daí, organizamos a rotina contábil e os controles financeiros que você precisa para decidir.</p>
            <div className="pc-hero-actions">
              <a className="nc-button" href={contactHref}>Solicitar atendimento</a>
              <a className="pc-inline-link" href="#solucoes">Conhecer os serviços</a>
            </div>
          </div>
          <OperatingChart />
        </div>
      </section>

      <section id="solucoes" className="pc-section">
        <div className="nc-container pc-editorial-grid">
          <div><h2>Como podemos ajudar sua empresa</h2><p>Escolha a situação mais próxima do que você está vivendo.</p></div>
          <div>
            <ul className="pc-service-list">
              <li><a href="/contabilidade-empresarial"><div><h3>Contabilidade empresarial</h3><p>Organize apurações, folha e obrigações e entenda o que as demonstrações dizem sobre a empresa.</p></div></a></li>
              <li><a href="/consultoria-financeira-tributaria"><div><h3>Consultoria de gestão financeira</h3><p>Identifique onde os números deixam de explicar a operação e implante os controles com quem vai usá-los.</p></div></a></li>
              <li><a href={contactHref}><div><h3>Projeto integrado de contabilidade e gestão</h3><p>Reúna as duas frentes quando o problema envolve tanto o financeiro quanto a rotina contábil.</p></div></a></li>
            </ul>
            <nav className="pc-secondary-links" aria-label="Situações específicas">
              {premiumServices.filter(service => ["/mei-em-crescimento", "/desenquadramento-mei", "/solucoes/regularizar-cnpj-inscricao"].includes(service.href)).map(service => (
                <a className="pc-inline-link" href={service.href} key={service.href}>{service.title}</a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section className="pc-section pc-method">
        <div className="nc-container pc-editorial-grid">
          <div><h2>Como funciona o atendimento</h2><p>O primeiro atendimento ajuda a entender o seu caso e a identificar por onde começar.</p></div>
          <ol className="pc-method-list">
            <li><h3>Entendemos sua situação</h3><p>Você conta como a empresa opera, o que já tem organizado e qual dúvida trouxe você até aqui.</p></li>
            <li><h3>Explicamos o que merece atenção</h3><p>A orientação inicial aponta o que precisa ser conferido e quais decisões podem depender dessa análise.</p></li>
            <li><h3>Combinamos o trabalho</h3><p>Se houver necessidade de regularização, consultoria ou contabilidade mensal, você recebe uma proposta antes de contratar.</p></li>
          </ol>
        </div>
      </section>

      <section className="pc-section">
        <div className="nc-container pc-editorial-grid">
          <div><h2>Recursos para começar</h2><p>Use as ferramentas para chegar à conversa com perguntas mais claras.</p></div>
          <ul className="pc-service-list">
            <li><a href="/calculadora-mei"><div><h3>Calculadora do MEI</h3><p>Compare sua receita acumulada com o limite aplicável ao seu ano.</p></div></a></li>
            <li><a href="/conteudos-e-ferramentas"><div><h3>Guias e ferramentas</h3><p>Encontre recursos para começar a organizar as informações da sua empresa.</p></div></a></li>
            <li><a href="/blog"><div><h3>Artigos e orientações</h3><p>Entenda o que muda quando o negócio cresce ou a rotina fiscal pede uma revisão.</p></div></a></li>
          </ul>
        </div>
      </section>
    </>
  );
}

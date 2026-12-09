// Adapted from Shadcn Space Footer 02 (MIT).
// Source blob 2024c7ea18e6818f174d44a617e59be8aed166a1; see LICENSES/Shadcn-Space.md.
import "./nacional-footer.css";

type Props = { diagnosticHref?: string; homeHref?: string };

const footerLinks = [
  { label: "Soluções contábeis", href: "/#solucoes" },
  { label: "MEI em crescimento", href: "/mei-em-crescimento" },
  { label: "Calculadora do MEI", href: "/calculadora-mei" },
  { label: "Conteúdos e ferramentas", href: "/conteudos-e-ferramentas" },
  { label: "Área do cliente", href: "/area-do-cliente" },
  { label: "Área da equipe", href: "/area-da-equipe" },
];

export default function NacionalFooter({ diagnosticHref, homeHref = "/" }: Props) {
  return (
    <footer className="nf-footer" id="rodape">
      <div className="nc-container nf-container">
        <div className="nf-brand-row">
          <a className="nf-logo" href={homeHref} aria-label="Polla Coelho Contabilidade Boutique — início">
            <img src="/assets/polla/logo-horizontal-branco.svg" width="1428" height="348" alt="Polla Coelho Contabilidade Boutique" loading="lazy"/>
          </a>
          <a className="nf-email" href="mailto:atendimento@pollacoelho.com.br">atendimento@pollacoelho.com.br</a>
        </div>

        <div className={`nf-main${diagnosticHref ? " nf-with-cta" : ""}`}>
          <div className="nf-intro">
            {diagnosticHref ? <>
              <h2>Vamos conversar sobre sua empresa?</h2>
              <p>Conte o que precisa resolver para orientarmos o primeiro passo.</p>
              <a className="nc-button nc-button-gold nf-cta" href={diagnosticHref}>Solicitar atendimento</a>
            </> : <p className="nf-location">Santarém, Pará.<br/>Atendimento em todo o Brasil.</p>}
          </div>

          <div className="nf-navigation">
            <nav className="nf-group" aria-label="Soluções no rodapé">
              <h3>Para sua empresa</h3>
              <ul>{footerLinks.slice(0,3).map(link => <li key={link.href}><a href={link.href === "/#solucoes" ? `${homeHref}#solucoes` : link.href}>{link.label}</a></li>)}</ul>
            </nav>
            <nav className="nf-group" aria-label="Acessos no rodapé">
              <h3>Acessos e conteúdos</h3>
              <ul>{footerLinks.slice(3).map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
            </nav>
          </div>
        </div>

        <div className="nf-bottom">
          <p>© {new Date().getFullYear()} Polla Coelho Contabilidade Boutique</p>
          <nav aria-label="Privacidade e cookies">
            <a href="/politica-de-privacidade">Política de Privacidade</a>
            <button type="button" onClick={() => window.dispatchEvent(new Event("nc:privacy-settings"))}>Alterar escolha de cookies</button>
          </nav>
        </div>
        <div className="nf-identification">
          <p>O Gestor do Lucro Consultoria Ltda.</p>
          <p>CNPJ 62.560.654/0001-27 <span aria-hidden="true">·</span> CRC/PA 024335</p>
          {diagnosticHref && <p>Santarém, Pará · Atendimento em todo o Brasil</p>}
        </div>
      </div>
    </footer>
  );
}

import { type FormEvent, useEffect, useState } from "react";
import "./approved-client-access-page.css";
import { portalApi } from "./portal-api";

const WHATSAPP_SUPPORT_URL =
  "https://wa.me/5593992101980?text=Ol%C3%A1%2C%20preciso%20de%20ajuda%20para%20acessar%20a%20%C3%A1rea%20do%20cliente%20da%20Polla%20Coelho.";

export default function ApprovedClientAccessPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Área do cliente | Polla Coelho Contabilidade Boutique";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    setBusy(true);
    setNotice("");
    try {
        await portalApi("login", { email: fields.get("email"), password: fields.get("password") });
        form.reset();
        window.location.replace("/area-do-cliente/painel");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Não foi possível concluir o acesso.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="approved-client-access">
      <header className="approved-client-access__header">
        <div className="approved-client-access__container approved-client-access__header-inner">
          <a className="approved-client-access__logo" href="/" aria-label="Polla Coelho Contabilidade Boutique — início">
            <img src="/assets/polla/logo-horizontal-marinho.svg" alt="Polla Coelho Contabilidade Boutique" />
          </a>
          <a
            className="approved-client-access__support-link"
            href={WHATSAPP_SUPPORT_URL}
            target="_blank"
            rel="noreferrer"
            data-whatsapp-kind="client"
          >
            Precisa de ajuda?
          </a>
        </div>
      </header>

      <section className="approved-client-access__main" aria-labelledby="client-access-title">
        <div className="approved-client-access__container approved-client-access__layout">
          <div className="approved-client-access__copy">
            <a className="approved-client-access__back" href="/">
              <span aria-hidden="true">←</span> Voltar para o site
            </a>
            <h1 id="client-access-title">Área do cliente</h1>
            <p className="approved-client-access__lead">
              Entre com o e-mail cadastrado para consultar documentos,
              solicitações e informações da sua empresa.
            </p>
          </div>

          <div className="approved-client-access__panel">
            <div className="approved-client-access__panel-heading">
              <h2>Entrar na área do cliente</h2>
            </div>

            <form className="approved-client-access__form" onSubmit={handleSubmit} aria-busy={busy}>
              <label htmlFor="client-email">E-mail</label>
              <input
                id="client-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="seuemail@empresa.com.br"
                required
              />

              <div className="approved-client-access__password-heading">
                <label htmlFor="client-password">Senha</label>
                <button
                  type="button"
                  aria-controls="client-password"
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? "Ocultar" : "Mostrar"}
                </button>
              </div>
              <input
                id="client-password"
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                placeholder="Digite sua senha"
                required
              />

              <button className="approved-client-access__submit" type="submit" disabled={busy}>
                {busy ? "Aguarde…" : "Entrar"}
              </button>

              {notice && (
                <p className="approved-client-access__notice" role="status" aria-live="polite">
                  {notice}
                </p>
              )}
            </form>
            <div className="pc-client-access-links">
              <a href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noreferrer">Esqueci minha senha</a>
              {import.meta.env.VITE_PREVIEW_MODE === "true" && (
                <a href="/area-do-cliente/painel">Ver demonstração do painel</a>
              )}
            </div>

            <div className="approved-client-access__paths">
              <a href={WHATSAPP_SUPPORT_URL} target="_blank" rel="noreferrer">
                <span>Cliente sem acesso</span>
                <strong>Solicitar ou recuperar acesso</strong>
              </a>
              <a href="/solicitar-atendimento?origem=Area%20do%20cliente">
                <span>Ainda não é cliente</span>
                <strong>Solicitar atendimento</strong>
              </a>
            </div>

            <p className="approved-client-access__security-note">
              Seu acesso é individual. Nunca compartilhe sua senha.
            </p>
          </div>
        </div>
      </section>

      <footer className="approved-client-access__footer">
        <div className="approved-client-access__container">
          <span>© 2026 Polla Coelho Contabilidade Boutique</span>
          <span>CRC/PA 024335 · CNPJ 62.560.654/0001-27</span>
          <a href="/politica-de-privacidade">Política de Privacidade</a>
        </div>
      </footer>
    </main>
  );
}

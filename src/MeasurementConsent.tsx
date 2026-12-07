import { useEffect, useRef, useState } from "react";
import { hasMeasurementChoice, measurementAllowed, setMeasurementConsent } from "./analytics";
import "./measurement-consent.css";

type ConsentView = "notice" | "preferences" | "closed";

export default function MeasurementConsent() {
  const [view, setView] = useState<ConsentView>("closed");
  const [allowMeasurement, setAllowMeasurement] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const preferencesButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const focusNoticeButton = useRef(false);

  useEffect(() => {
    if (!hasMeasurementChoice()) setView("notice");

    const openPreferences = () => {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setAllowMeasurement(measurementAllowed());
      setView("preferences");
    };
    window.addEventListener("nc:privacy-settings", openPreferences);
    return () => window.removeEventListener("nc:privacy-settings", openPreferences);
  }, []);

  useEffect(() => {
    if (view === "preferences") heading.current?.focus();
    if (view === "notice" && focusNoticeButton.current) {
      focusNoticeButton.current = false;
      preferencesButton.current?.focus();
    }
  }, [view]);

  function close() {
    setView("closed");
    returnFocus.current?.focus();
    returnFocus.current = null;
  }

  function choose(accepted: boolean) {
    setMeasurementConsent(accepted);
    close();
  }

  function cancelPreferences() {
    if (returnFocus.current) {
      close();
      if (!hasMeasurementChoice()) setView("notice");
      return;
    }
    focusNoticeButton.current = true;
    setView("notice");
  }

  if (view === "closed") return null;

  return (
    <aside className="nc-cookie-banner" aria-labelledby="nc-cookie-title">
      <div className="nc-cookie-copy">
        <h2 id="nc-cookie-title" ref={heading} tabIndex={-1}>
          {view === "preferences" ? "Preferências de cookies" : "Cookies neste site"}
        </h2>
        {view === "notice" && (
          <p>Usamos cookies essenciais para o site funcionar. Com sua permissão, também medimos visitas e resultados de campanhas.</p>
        )}
        <a href="/politica-de-privacidade">Política de Privacidade</a>
      </div>

      {view === "preferences" && (
        <div className="nc-cookie-options">
          <div className="nc-cookie-option">
            <div>
              <strong>Essenciais</strong>
              <p>Mantêm funções do site e guardam sua escolha.</p>
            </div>
            <span>Sempre ativos</span>
          </div>
          <label className="nc-cookie-option">
            <span>
              <strong>Medição de visitas e campanhas</strong>
              <span className="nc-cookie-option-description">Usa Google Analytics e Meta Pixel.</span>
            </span>
            <input type="checkbox" checked={allowMeasurement} onChange={(event) => setAllowMeasurement(event.target.checked)} />
          </label>
        </div>
      )}

      <div className="nc-cookie-actions">
        <button type="button" onClick={() => choose(false)}>Rejeitar opcionais</button>
        <button type="button" onClick={() => choose(true)}>Aceitar todos</button>
        {view === "notice" ? (
          <button type="button" ref={preferencesButton} onClick={() => {
            setAllowMeasurement(measurementAllowed());
            setView("preferences");
          }}>Personalizar</button>
        ) : (
          <>
            <button type="button" onClick={() => choose(allowMeasurement)}>Salvar preferências</button>
            <button type="button" onClick={cancelPreferences}>Voltar</button>
          </>
        )}
      </div>
    </aside>
  );
}

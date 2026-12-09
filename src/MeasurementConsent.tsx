import { useEffect, useRef, useState } from "react";
import { hasMeasurementChoice, setMeasurementConsent } from "./analytics";
import "./measurement-consent.css";

export default function MeasurementConsent() {
  const [visible, setVisible] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!hasMeasurementChoice()) setVisible(true);

    function reopen() {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setVisible(true);
      heading.current?.focus();
    }

    window.addEventListener("nc:privacy-settings", reopen);
    return () => window.removeEventListener("nc:privacy-settings", reopen);
  }, []);

  useEffect(() => {
    if (visible && returnFocus.current) heading.current?.focus();
  }, [visible]);

  function choose(accepted: boolean) {
    setMeasurementConsent(accepted);
    setVisible(false);
    returnFocus.current?.focus();
    returnFocus.current = null;
  }

  if (!visible) return null;

  return (
    <aside className="nc-cookie-banner" aria-labelledby="nc-cookie-title">
      <div className="nc-cookie-copy">
        <h2 id="nc-cookie-title" ref={heading} tabIndex={-1}>Cookies neste site</h2>
        <p>Com sua autorização, usamos cookies opcionais para medir visitas e campanhas.</p>
        <a href="/politica-de-privacidade">Política de Privacidade</a>
      </div>

      <div className="nc-cookie-actions">
        <button type="button" onClick={() => choose(true)}>Aceito</button>
        <button type="button" onClick={() => choose(false)}>Não aceito</button>
      </div>
    </aside>
  );
}

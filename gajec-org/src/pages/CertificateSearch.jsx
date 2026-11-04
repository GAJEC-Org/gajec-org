import { useEffect, useRef, useState } from "react";
import "../assets/styles/components/CertificatePages.css";
import SectionTitle from "../components/UI/SectionTitle";
import Button from "../components/UI/Button";
import Icon from "../components/UI/Icon";
import {
  checkName,
  extractCertificateId,
  getCertificate,
  searchCertificates,
} from "../lib/certificates";
import useTurnstile from "../hooks/useTurnstile";

const SITE_KEY =
  import.meta.env.VITE_TURNSTILE_SITE_KEY ||
  (import.meta.env.DEV ? "1x00000000000000000000AA" : "");

const CertificateSearch = () => {
  const [name, setName] = useState("");
  const [state, setState] = useState({ status: "idle" });
  const pending = useRef(null);
  const turnstileRef = useRef(null);
  const { token, reset: resetTurnstile, enabled: turnstileOn } = useTurnstile(turnstileRef, SITE_KEY);

  useEffect(() => {
    document.title = "Find your certificate · GAJEC";
    return () => pending.current?.abort();
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    const query = name.trim().replace(/\s+/g, " ");

    const code = extractCertificateId(query);
    if (!code) {
      const problem = checkName(query);
      if (problem) return setState({ status: "invalid", message: problem });
      if (turnstileOn && !token) {
        return setState({ status: "invalid", message: "Please wait for the human check to finish, then try again." });
      }
    }

    pending.current?.abort();
    const ctrl = new AbortController();
    pending.current = ctrl;
    setState({ status: "loading" });

    const lookup = code
      ? getCertificate(code, ctrl.signal).then((cert) => [cert])
      : searchCertificates(query, token, ctrl.signal);

    lookup
      .then((results) => setState({ status: "done", query, results }))
      .catch((err) => {
        if (err.name === "AbortError") return;
        if (code && err.status === 404) setState({ status: "done", query, results: [] });
        else setState({ status: "error", message: err.message });
      })
      .finally(() => {
        if (!code) resetTurnstile();
      });
  };

  const busy = state.status === "loading";

  return (
    <section className="section certsearch">
      <div className="container">
        <SectionTitle
          index="—"
          label="Certificates"
          title="Find Your Certificate"
          subtitle="Search by name or certificate code."
        />

        <form className="certsearch__form" onSubmit={onSubmit} noValidate role="search">
          <label htmlFor="cert-name" className="certsearch__label mono">
            Name or certificate code
          </label>
          <div className="certsearch__row">
            <input
              id="cert-name"
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Juan Dela Cruz, or a certificate code"
              autoComplete="name"
              maxLength={80}
              spellCheck={false}
              aria-invalid={state.status === "invalid"}
              aria-describedby="cert-name-hint"
              required
            />
            <Button type="submit" icon="arrow" disabled={busy}>
              {busy ? "Searching…" : "Search"}
            </Button>
          </div>
          <p id="cert-name-hint" className="certsearch__hint">
            Type your name, or paste a certificate code from your certificate link. Name searches show
            certificates that contain every word you type, up to 5 an hour; code lookups are unlimited.
          </p>
          {turnstileOn && <div ref={turnstileRef} className="certsearch__turnstile" />}
        </form>

        <div className="certsearch__results" aria-live="polite">
          {(state.status === "invalid" || state.status === "error") && (
            <p className="certsearch__message certsearch__message--error">{state.message}</p>
          )}

          {state.status === "done" && state.results.length === 0 && (
            <p className="certsearch__message">
              No certificates found for &ldquo;{state.query}&rdquo;. Check the spelling, or use your name as it
              was written when you registered.
            </p>
          )}

          {state.status === "done" && state.results.length > 0 && (
            <>
              <p className="certsearch__count mono">
                {state.results.length} certificate{state.results.length === 1 ? "" : "s"} found
              </p>
              <ul className="certsearch__list">
                {state.results.map((c) => (
                  <li key={c.id}>
                    <a className="certsearch__item" href={`/certificate/${c.id}`}>
                      <span className="certsearch__item-main">
                        <strong>{c.name}</strong>
                        <span>{c.course}</span>
                      </span>
                      <span className="certsearch__item-meta mono">
                        <span>{c.issuedOn}</span>
                        <span>No. {c.number}</span>
                      </span>
                      <Icon name="right" size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default CertificateSearch;

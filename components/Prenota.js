'use client';

import { useRef, useState } from 'react';
import { useSite, Titolo, Occhiello, Link, NavLink } from './base';
import { Campi } from './Hero';
import { CONTATTI } from '@/lib/ui';

/* Il widget WuBook si carica solo su richiesta, per non portare script esterni a chi non prenota. */
function Online() {
  const { t, lang, conConsenso } = useSite();
  const P = t.prenota_;
  const box = useRef(null);
  const [stato, setStato] = useState('no');
  const carica = () => {
    setStato('attesa');
    const s = document.createElement('script');
    s.src = 'https://wubook.net/js/nebk/bwidget.jgz';
    s.className = 'kas_online_reception';
    s.dataset.wid = CONTATTI.wubook;
    window.__KW_LANG__ = lang;
    // il widget parte su DOMContentLoaded, già passato: va avviato a mano
    s.onload = () => {
      window.kw_init_all?.();
      setStato('si');
    };
    s.onerror = () => {
      s.remove();
      setStato('no');
    };
    box.current.appendChild(s);
  };
  return (
    <div className="online">
      {stato === 'no' && <Link onClick={() => conConsenso(carica)}>{P.onlineBtn}</Link>}
      {stato === 'attesa' && <p role="status">{P.onlineAttesa}</p>}
      <div ref={box} className="wubook" />
    </div>
  );
}

export default function Prenota() {
  const { t, lang, richiesta, setRichiesta } = useSite();
  const P = t.prenota_;
  const form = useRef(null);
  const [stato, setStato] = useState('fermo'); // fermo | invio | ok | errore

  const messaggio = () => {
    const d = Object.fromEntries(new FormData(form.current));
    const data = d.arrivo ? d.arrivo.split('-').reverse().join('/') : '';
    return [
      `${P.richiesta} — Cortona Charme`,
      `${t.barra.arrivo}: ${data}`,
      `${t.barra.notti}: ${d.notti}`,
      `${t.barra.ospiti}: ${d.ospiti}`,
      `${t.barra.appartamento}: ${d.appartamento || t.barra.indifferente}`,
      `${P.nome}: ${d.nome} ${d.cognome}`,
      `${P.telefono}: ${d.telefono}`,
      `${P.email}: ${d.email}`,
      d.messaggio ? `${P.messaggio}: ${d.messaggio}` : '',
    ].filter(Boolean).join('\n');
  };

  const invia = async (e) => {
    e.preventDefault();
    const via = e.nativeEvent.submitter?.value;
    if (via === 'mail' || via === 'wa') {
      const m = encodeURIComponent(messaggio());
      if (via === 'mail') window.location.href = `mailto:${CONTATTI.email}?subject=${encodeURIComponent(P.richiesta)}&body=${m}`;
      else window.open(`${CONTATTI.wa}?text=${m}`, '_blank', 'noopener');
      return;
    }
    setStato('invio');
    try {
      const d = Object.fromEntries(new FormData(form.current));
      const r = await fetch('/api/richiesta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...d, lang, privacy: !!d.privacy }),
      });
      if (!r.ok) throw new Error();
      setStato('ok');
      form.current.reset();
    } catch {
      setStato('errore');
    }
  };

  return (
    <section className="prenota" id="prenota" data-flush="">
      <div className="griglia centrata">
        <Occhiello>{P.occhiello}</Occhiello>
        <Titolo righe={P.titolo} />
      </div>
      <div className="prenota-due">
        <div className="pannello" data-reveal="">
          <h3>{P.online}</h3>
          <p>{P.onlineTesto}</p>
          <Online />
          <div className="contatti-rapidi">
            <a href={CONTATTI.telHref}>{CONTATTI.tel}</a>
            <a href={`mailto:${CONTATTI.email}`}>{CONTATTI.email}</a>
          </div>
        </div>
        <form ref={form} className="pannello modulo" onSubmit={invia} data-reveal="">
          <h3>{P.richiesta}</h3>
          <p>{P.richiestaTesto}</p>
          <fieldset className="gruppo tre">
            <legend>{P.soggiorno}</legend>
            <Campi t={t} richiesta={richiesta} setRichiesta={setRichiesta} />
          </fieldset>
          <fieldset className="gruppo due">
            <legend>{P.dati}</legend>
            <label><span>{P.nome}</span><input name="nome" autoComplete="given-name" required /></label>
            <label><span>{P.cognome}</span><input name="cognome" autoComplete="family-name" required /></label>
            <label><span>{P.telefono}</span><input name="telefono" type="tel" autoComplete="tel" required /></label>
            <label><span>{P.email}</span><input name="email" type="email" autoComplete="email" required /></label>
            <label className="lungo"><span>{P.messaggio}</span><textarea name="messaggio" rows="3" /></label>
          </fieldset>
          <label className="spunta">
            <input type="checkbox" name="privacy" required />
            <span>{P.privacy} <a href={P.privacyHref} target="_blank" rel="noopener noreferrer">{P.privacyLink}</a></span>
          </label>
          <input name="sito" tabIndex={-1} autoComplete="off" aria-hidden="true" className="trappola" />
          <div className="invii">
            <button type="submit" value="invia" disabled={stato === 'invio'}>{stato === 'invio' ? P.invio : P.invia}</button>
          </div>
          {stato === 'ok' && <p className="esito" role="status">{P.inviato}</p>}
          {stato === 'errore' && <p className="esito" role="alert">{P.errore}</p>}
          <p className="altro">
            <span>{P.altro}</span>
            <button type="submit" value="wa">{P.wa}</button>
            <button type="submit" value="mail">{P.mail}</button>
          </p>
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  const { t, vai, setRiapri } = useSite();
  const F = t.footer;
  return (
    <footer className="piede scuro" id="contatti">
      <div className="piede-alto">
        <div className="piede-marchio">
          <span className="logo">
            <img src="/logo/stemma.png" alt="" width="71" height="73" />
            <img src="/logo/scritta-chiara.png" alt="Cortona Charme — Luxury Apartments & Suites" width="289" height="46" />
          </span>
          <address>
            <a href={CONTATTI.mappa} target="_blank" rel="noopener noreferrer">{CONTATTI.indirizzo}</a>
          </address>
        </div>
        <nav aria-label={F.esplora}>
          <h4>{F.esplora}</h4>
          <ul>
            {t.menu.map((m) => <li key={m.page}><NavLink page={m.page}>{m.label}</NavLink></li>)}
            <li><NavLink page="prenota">{t.prenota}</NavLink></li>
          </ul>
        </nav>
        <div>
          <h4>{F.contatti}</h4>
          <ul>
            <li><a href={CONTATTI.telHref}>{CONTATTI.tel}</a></li>
            <li><a href={CONTATTI.wa} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href={`mailto:${CONTATTI.email}`}>{CONTATTI.email}</a></li>
          </ul>
        </div>
        <div>
          <h4>{F.seguici}</h4>
          <ul>
            <li><a href={CONTATTI.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href={CONTATTI.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="piede-basso">
        <p>© {new Date().getFullYear()} Cortona Charme B&amp;B di Magini Giulia · P.IVA 02212450510</p>
        <p>
          <a href={F.cookieHref} target="_blank" rel="noopener noreferrer">{F.cookie}</a>
          <button type="button" onClick={() => setRiapri(true)}>{F.preferenze}</button>
          <a href={t.prenota_.privacyHref} target="_blank" rel="noopener noreferrer">{F.privacy}</a>
          <button type="button" onClick={() => vai('top')}>{F.su}</button>
        </p>
      </div>
    </footer>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSite, Img, Titolo, Occhiello, TestaPagina, Link, Accordion } from './base';
import { GALLERIA } from '@/lib/ui';

export function Galleria({ completa = false }) {
  const { t, setOverlay } = useSite();
  const apri = (i) => setOverlay({ tipo: 'foto', foto: GALLERIA, i, titolo: t.galleria.occhiello });
  const colonne = [0, 1, 2].map((c) => GALLERIA.slice(0, completa ? GALLERIA.length : 12).map((f, i) => [f, i]).filter(([, i]) => i % 3 === c));
  return (
    <section className="galleria" id="galleria">
      <TestaPagina img="tetti" occhiello={t.galleria.occhiello} righe={t.galleria.titolo} />
      <div className="mosaico">
        {colonne.map((col, c) => (
          <div className="colonna" key={c}>
            <div data-par={c === 1 ? '-5' : '3'}>
              {col.map(([f, i]) => (
                <button type="button" key={f} onClick={() => apri(i)} aria-label={`${t.galleria.occhiello} ${i + 1}`} data-reveal="">
                  <Img n={f} sizes="(max-width: 800px) 50vw, 32vw" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {!completa && (
        <div className="galleria-piede">
          <Link onClick={() => apri(0)}>{t.galleria.tutte} ({GALLERIA.length})</Link>
        </div>
      )}
    </section>
  );
}

export function Regole() {
  const { t, x } = useSite();
  const [aperto, setAperto] = useState(0);
  const r = x.regole;

  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 800);
    return () => clearTimeout(id);
  }, [aperto]);

  const voce = (i, titolo, corpo) => (
    <Accordion id={`regola-${i}`} titolo={titolo} aperto={aperto === i} onToggle={() => setAperto(aperto === i ? -1 : i)}>
      {corpo}
    </Accordion>
  );

  return (
    <section className="regole fondo-pietra" id="prezzi">
      <div className="regole-testa">
        <Occhiello>{t.soggiorno.occhiello}</Occhiello>
        <Titolo righe={t.soggiorno.titolo} />
      </div>
      <div className="lista">
        {voce(0, t.soggiorno.generali, <div className="testo">{r.generali.map((p, i) => <p key={i}>{p}</p>)}</div>)}
        {voce(1, t.soggiorno.prezzo, (
          <div className="due">
            <div><h4>{r.comprendeT}</h4><ul>{r.comprende.map((p) => <li key={p}>{p}</li>)}</ul></div>
            <div><h4>{r.noT}</h4><ul>{r.no.map((p) => <li key={p}>{p}</li>)}</ul></div>
          </div>
        ))}
        {voce(2, r.pagamentoT, <div className="testo">{r.pagamento.map((p, i) => <p key={i}>{p}</p>)}</div>)}
        {voce(3, r.annulloT, <div className="testo">{r.annullo.map((p, i) => <p key={i}>{p}</p>)}</div>)}
      </div>
    </section>
  );
}

'use client';

import { useSite, Img, Titolo, Occhiello, NavLink } from './base';
import { APPARTAMENTI } from '@/lib/ui';

/* Home: i due appartamenti, due metà a tutta altezza */
export function AppartamentiHome() {
  const { t } = useSite();
  const L = t.appartamenti;
  return (
    <section className="metadue" id="appartamenti">
      <div className="griglia centrata">
        <Occhiello>{L.occhiello}</Occhiello>
        <Titolo righe={L.titolo} />
      </div>
      <div className="meta-coppia">
        {APPARTAMENTI.map((a) => (
          <NavLink key={a.id} page="appartamenti" id={a.id} className="meta">
            <Img n={a.foto[0]} sizes="(max-width: 800px) 100vw, 50vw" />
            <span className="meta-testo">
              <strong>{a.nome}</strong>
              <span className="cifre">
                <span>2 {L.camere.toLowerCase()}</span>
                <span>2 {L.bagni.toLowerCase()}</span>
                <span>{a.mq} m²</span>
              </span>
              <span className="azione"><span>{t.scopri}</span><i aria-hidden="true" /></span>
            </span>
          </NavLink>
        ))}
      </div>
    </section>
  );
}

/* Pagine interne: invito a prenotare in fondo */
export function Invito() {
  const { t } = useSite();
  return (
    <section className="invito-fine" id="invito">
      <Titolo righe={t.prenota_.titolo} />
      <NavLink page="prenota" className="azione forte"><span>{t.barra.verifica}</span><i aria-hidden="true" /></NavLink>
    </section>
  );
}

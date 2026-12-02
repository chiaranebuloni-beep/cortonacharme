'use client';

import { useState } from 'react';
import { useSite, Titolo, Occhiello, TestaPagina } from './base';

const CLIP = ['arrivo', 'aperitivo', 'chef', 'benessere', 'risveglio', 'passeggiata'];

/* Home: striscia di video che si apre al passaggio */
export function Momenti() {
  const { t } = useSite();
  const [attivo, setAttivo] = useState(0);
  return (
    <section className="momenti scuro" id="momenti">
      <div className="griglia">
        <Occhiello>{t.momenti.occhiello}</Occhiello>
        <Titolo righe={t.momenti.titolo} />
      </div>
      <ul className="striscia" data-lenis-prevent-touch="">
        {CLIP.map((c, i) => (
          <li key={c} data-on={attivo === i ? '1' : '0'} onMouseEnter={() => setAttivo(i)} onFocus={() => setAttivo(i)} tabIndex={0}>
            <video src={`/video/${c}.mp4`} poster={`/video/${c}.jpg`} muted loop playsInline preload="none" data-auto="" aria-label={t.momenti.voci[i]} />
            <p><b>0{i + 1}</b><span>{t.momenti.voci[i]}</span></p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const VIDEO_SERVIZI = ['chef', 'risveglio', 'benessere'];

/* Servizi su richiesta: tre video con il loro testo */
export function Servizi() {
  const { t, x } = useSite();
  return (
    <section className="servizi" id="servizi">
      <TestaPagina img="chef" occhiello={t.servizi.occhiello} righe={t.servizi.titolo} />
      <div className="servizi-tre">
        {x.servizi.voci.map((s, i) => (
          <article key={s.nome} data-reveal="">
            <video src={`/video/${VIDEO_SERVIZI[i]}.mp4`} poster={`/video/${VIDEO_SERVIZI[i]}.jpg`} muted loop playsInline preload="none" data-auto="" aria-label={s.nome} />
            <h3>{s.nome}</h3>
            <p>{s.testo}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

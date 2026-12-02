'use client';

import { useState } from 'react';
import { useSite, Img, Titolo, Occhiello, TestaPagina, Link } from './base';
import { CONTATTI } from '@/lib/ui';

const FOTO = { 120: 'firenze', 30: 'arezzo', 35: 'montepulciano', 45: 'pienza', 65: 'montalcino', 18: 'trasimeno', 50: 'perugia' };
const fotoDi = (l) => (l.nome === 'Siena' ? 'siena' : l.nome === 'Assisi' ? null : FOTO[l.km]);

/* Elenco delle città per distanza: passando sopra cambia la fotografia. */
function Dintorni() {
  const { t, x, setOverlay } = useSite();
  const luoghi = [...x.dintorni.luoghi].sort((a, b) => a.km - b.km);
  const [i, setI] = useState(0);
  const apri = (l) => setOverlay({ tipo: 'testo', titolo: l.nome, sotto: `${l.km} ${t.cortona.km}`, testi: l.testi, foto: fotoDi(l) });
  const attivo = luoghi[i];

  return (
    <div className="dintorni" id="dintorni">
      <TestaPagina img="lago" occhiello={t.cortona.occhiello} righe={t.cortona.titolo} />
      <div className="dest">
        <ol className="dest-lista">
          {luoghi.map((l, k) => (
            <li key={l.nome} data-on={k === i ? '1' : '0'}>
              <button type="button" onMouseEnter={() => setI(k)} onFocus={() => setI(k)} onClick={() => apri(l)} aria-haspopup="dialog">
                <span className="dest-km"><b>{l.km}</b>{t.cortona.km}</span>
                <span className="dest-nome">{l.nome}</span>
                <span className="dest-leggi">{t.cortona.scopri}</span>
              </button>
            </li>
          ))}
        </ol>
        <figure className="dest-foto" aria-hidden="true">
          <div className="dest-quadro">
            {luoghi.map((l, k) => {
              const f = fotoDi(l);
              return f ? <Img key={l.nome} n={f} sizes="(max-width: 900px) 100vw, 40vw" data-on={k === i ? '1' : '0'} /> : null;
            })}
            <p className="dest-senza" data-on={fotoDi(attivo) ? '0' : '1'}>{attivo.nome}</p>
          </div>
          <figcaption>{attivo.testi[0]}</figcaption>
        </figure>
      </div>
    </div>
  );
}

/* Eventi: un semplice elenco, nome a sinistra e testo a destra */
function Eventi() {
  const { t, x } = useSite();
  return (
    <div className="eventi fondo-pietra" id="eventi">
      <div className="griglia centrata">
        <Occhiello>{t.cortona.eventi}</Occhiello>
        <Titolo righe={t.cortona.eventiT} />
      </div>
      <div className="eventi-intro" data-reveal="">
        {x.eventi.intro.map((p, k) => <p key={k}>{p}</p>)}
      </div>
      <dl className="eventi-lista">
        {x.eventi.voci.map((e) => (
          <div key={e.nome} data-reveal="">
            <dt>{e.nome}</dt>
            <dd>{e.testo}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Arrivare() {
  const { t, x } = useSite();
  const a = x.arrivo;
  const link = (s) => {
    const parti = s.split(/(www\.[\w.-]+[a-z])/i);
    return parti.map((p, i) => (/^www\./i.test(p) ? <a key={i} href={`https://${p}`} target="_blank" rel="noopener noreferrer">{p}</a> : p));
  };
  return (
    <div className="arrivare" id="arrivare">
      <figure className="fascia" data-reveal=""><Img n="cortona-panorama" sizes="100vw" /></figure>
      <div className="griglia centrata">
        <Occhiello>{t.cortona.arrivare}</Occhiello>
        <Titolo righe={t.cortona.arrivareT} />
      </div>
      <p className="arrivare-intro" data-reveal="">{a.intro}</p>
      <div className="mezzi">
        {[a.auto, a.treno, a.aereo].map((m) => (
          <div key={m.nome} data-reveal="">
            <h3>{m.nome.replace(':', '')}</h3>
            {m.testi.map((p, i) => <p key={i}>{link(p)}</p>)}
          </div>
        ))}
      </div>
      <div className="gps" data-reveal="">
        <h3>{a.gps.nome.replace(':', '')}</h3>
        {a.gps.testi.map((p) => {
          const c = p.match(/(\d+\.\d+),\s*(\d+\.\d+)/);
          return <a key={p} href={c ? `https://www.google.com/maps/search/?api=1&query=${c[1]},${c[2]}` : CONTATTI.mappa} target="_blank" rel="noopener noreferrer">{p}</a>;
        })}
        <Link href={CONTATTI.mappa} target="_blank" rel="noopener noreferrer">{t.cortona.mappa}</Link>
      </div>
    </div>
  );
}

export default function Cortona() {
  return (
    <section className="cortona" id="cortona">
      <Dintorni />
      {/* sezione «Eventi» tolta su richiesta: <Eventi /> */}
      {/* sezione «Arrivare» tolta su richiesta: <Arrivare /> */}
    </section>
  );
}

'use client';

import { useSite, Img, Titolo, TestaPagina, Link } from './base';
import { APPARTAMENTI, TOUR_TERRAZZA } from '@/lib/ui';

/* Ogni appartamento: prima le fotografie, poi la descrizione */
function Scheda({ a, n }) {
  const { t, x, ir, setOverlay, setRichiesta, conConsenso } = useSite();
  const dati = x.appartamenti[a.key];
  const testo = Array.isArray(dati.testo) ? dati.testo : [dati.testo];
  const L = t.appartamenti;
  const apri = (k) => setOverlay({ tipo: 'foto', foto: a.foto, i: k, titolo: a.nome });
  const visibili = a.foto.slice(0, 7);
  const altre = a.foto.length - visibili.length;

  return (
    <article className={`scheda ${n % 2 ? 'inversa' : ''}`} id={a.id}>
      <div className="scheda-testa">
        <p className="num">0{n + 1}</p>
        <Titolo as="h3" righe={[a.nome]} className="scheda-nome" />
        <dl className="dati" data-reveal="">
          <div><dt>{L.camere}</dt><dd>2</dd></div>
          <div><dt>{L.bagni}</dt><dd>2</dd></div>
          <div><dt>{L.piano}</dt><dd>{L.secondo}</dd></div>
          <div><dt>{L.superficie}</dt><dd>{a.mq}<small>m²</small></dd></div>
        </dl>
      </div>

      <div className="mosaico-app">
        {visibili.map((f, k) => (
          <button type="button" key={f} className={`m${k + 1}`} onClick={() => apri(k)} aria-label={`${a.nome} ${k + 1}`} data-reveal="">
            <Img n={f} sizes={k === 0 ? '(max-width: 800px) 100vw, 60vw' : '(max-width: 800px) 50vw, 30vw'} />
            {k === visibili.length - 1 && altre > 0 && <span className="altre">+{altre}</span>}
          </button>
        ))}
      </div>

      <div className="scheda-testo">
        <div className="descrizione" data-reveal="">
          {testo.map((p, k) => <p key={k}>{p}</p>)}
        </div>
        <div className="dotazioni-box" data-reveal="">
          <h4>{L.servizi}</h4>
          <ul className="dotazioni">{dati.servizi.map((s) => <li key={s}>{s}</li>)}</ul>
          <div className="azioni">
            <Link
              className="forte"
              onClick={() => {
                setRichiesta((r) => ({ ...r, appartamento: a.nome }));
                ir('prenota');
              }}
            >
              {L.richiedi}
            </Link>
            <Link onClick={() => apri(0)}>{L.foto} ({a.foto.length})</Link>
            {a.tour && <Link onClick={() => conConsenso(() => setOverlay({ tipo: 'frame', src: TOUR_TERRAZZA, titolo: `${L.tour} — ${a.nome}` }))}>{L.tour}</Link>}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Appartamenti() {
  const { t, vai } = useSite();
  const L = t.appartamenti;
  return (
    <section className="appartamenti" id="appartamenti">
      <TestaPagina img="terrazza" occhiello={L.occhiello} righe={L.titolo}>
        <ol className="indice-app">
          {APPARTAMENTI.map((a, n) => (
            <li key={a.id}>
              <a href={`#${a.id}`} onClick={(e) => { e.preventDefault(); vai(a.id); }}>
                <b>0{n + 1}</b>
                <span className="nome">{a.nome}</span>
                <span className="cifre">{a.mq} m² · 2 {L.camere.toLowerCase()} · 2 {L.bagni.toLowerCase()}</span>
              </a>
            </li>
          ))}
        </ol>
      </TestaPagina>
      {APPARTAMENTI.map((a, n) => <Scheda a={a} n={n} key={a.id} />)}
    </section>
  );
}

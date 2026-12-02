'use client';

import { useSite } from './base';

/* Avviso cookie: il sito usa solo cookie tecnici; i servizi esterni (WuBook, Google) si caricano solo con il consenso. */
export default function Cookie() {
  const { t, consenso, setConsenso, chiede, setChiede, riapri, setRiapri } = useSite();
  const C = t.cookie_;

  if (chiede) {
    return (
      <div className="cookie" role="dialog" aria-label="Cookie">
        <p>{t.prenota_.esterno}</p>
        <div>
          <button type="button" onClick={() => { const f = chiede.fn; setConsenso('si'); setChiede(null); f?.(); }}>{t.prenota_.consenti}</button>
          <button type="button" className="secondo" onClick={() => setChiede(null)}>{t.chiudi}</button>
        </div>
      </div>
    );
  }

  if (consenso !== null && !riapri) return null;
  return (
    <div className="cookie" role="dialog" aria-label="Cookie">
      <p>{C.testo} <a href={t.footer.cookieHref} target="_blank" rel="noopener noreferrer">{C.info}</a></p>
      <div>
        <button type="button" onClick={() => { setConsenso('si'); setRiapri(false); }}>{C.accetta}</button>
        <button type="button" className="secondo" onClick={() => { setConsenso('no'); setRiapri(false); }}>{C.rifiuta}</button>
      </div>
    </div>
  );
}

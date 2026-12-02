'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useSite, Img } from './base';

export default function Overlay() {
  const { t, overlay, setOverlay } = useSite();
  const ref = useRef(null);
  const tocco = useRef(null);

  const passo = useCallback(
    (d) => setOverlay((o) => (o?.tipo === 'foto' ? { ...o, i: (o.i + d + o.foto.length) % o.foto.length } : o)),
    [setOverlay]
  );

  useEffect(() => {
    const d = ref.current;
    if (overlay && !d.open) d.showModal();
    if (!overlay && d.open) d.close();
  }, [overlay]);

  const tasti = (e) => {
    if (e.key === 'ArrowRight') passo(1);
    if (e.key === 'ArrowLeft') passo(-1);
  };

  return (
    <dialog
      ref={ref}
      className={`finestra ${overlay?.tipo || ''}`}
      onClose={() => setOverlay(null)}
      onKeyDown={tasti}
      data-lenis-prevent=""
      aria-label={overlay?.titolo || ''}
    >
      {overlay && (
        <>
          <div className="finestra-testa">
            <p>{overlay.titolo}{overlay.tipo === 'foto' ? <span>{overlay.i + 1} / {overlay.foto.length}</span> : null}</p>
            <button type="button" onClick={() => setOverlay(null)}>{t.chiudi}</button>
          </div>
          {overlay.tipo === 'foto' && (
            <div
              className="finestra-foto"
              onPointerDown={(e) => (tocco.current = e.clientX)}
              onPointerUp={(e) => {
                const dx = e.clientX - (tocco.current ?? e.clientX);
                if (Math.abs(dx) > 50) passo(dx < 0 ? 1 : -1);
              }}
            >
              <Img key={overlay.foto[overlay.i]} n={overlay.foto[overlay.i]} eager draggable="false" />
              <button type="button" className="prima" onClick={() => passo(-1)} aria-label="Foto precedente">←</button>
              <button type="button" className="dopo" onClick={() => passo(1)} aria-label="Foto successiva">→</button>
            </div>
          )}
          {overlay.tipo === 'frame' && (
            <div className="finestra-frame">
              <iframe src={overlay.src} title={overlay.titolo} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
            </div>
          )}
          {overlay.tipo === 'testo' && (
            <div className="finestra-testo">
              {overlay.foto && <Img n={overlay.foto} sizes="(max-width: 800px) 100vw, 760px" eager />}
              <p className="occhiello">{overlay.sotto}</p>
              <h3>{overlay.titolo}</h3>
              {overlay.testi.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          )}
        </>
      )}
    </dialog>
  );
}

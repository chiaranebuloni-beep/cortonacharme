'use client';

import { useEffect, useRef, useState } from 'react';
import { useSite } from './base';

/* Musica di sottofondo: parte appena il browser lo consente (al primo tocco o clic),
   resta in pausa se il visitatore la spegne. La scelta si ricorda in localStorage `cc-musica`. */
export default function Musica() {
  const { t } = useSite();
  const audio = useRef(null);
  const [suona, setSuona] = useState(false);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.volume = 0;
    let voluto = true;
    try { voluto = localStorage.getItem('cc-musica') !== 'no'; } catch {}
    let fade;
    const sale = () => {
      clearInterval(fade);
      fade = setInterval(() => {
        a.volume = Math.min(0.35, a.volume + 0.02);
        if (a.volume >= 0.35) clearInterval(fade);
      }, 120);
    };
    const parti = () => a.play().then(() => { setSuona(true); sale(); return true; }).catch(() => false);
    const eventi = ['pointerdown', 'keydown', 'touchend'];
    const alPrimoGesto = () => {
      parti().then((ok) => { if (ok) eventi.forEach((e) => window.removeEventListener(e, alPrimoGesto)); });
    };
    if (voluto) {
      parti().then((ok) => { if (!ok) eventi.forEach((e) => window.addEventListener(e, alPrimoGesto)); });
    }
    return () => { clearInterval(fade); eventi.forEach((e) => window.removeEventListener(e, alPrimoGesto)); };
  }, []);

  const commuta = () => {
    const a = audio.current;
    if (a.paused) {
      a.volume = 0.35;
      a.play().then(() => setSuona(true)).catch(() => {});
      try { localStorage.setItem('cc-musica', 'si'); } catch {}
    } else {
      a.pause();
      setSuona(false);
      try { localStorage.setItem('cc-musica', 'no'); } catch {}
    }
  };

  return (
    <>
      <audio ref={audio} src="/audio/musica.m4a" loop preload="auto" />
      <button type="button" className="musica" onClick={commuta} aria-pressed={suona} aria-label={suona ? t.musica.spegni : t.musica.accendi} title={suona ? t.musica.spegni : t.musica.accendi}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" d="M4 9.5h3.5L12 6v12l-4.500-3.500H4z" />
          {suona ? (
            <>
              <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" d="M15.500 9.500a3.500 3.500 0 0 1 0 5" />
              <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" d="M18 7.500a7 7 0 0 1 0 9" />
            </>
          ) : (
            <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" d="M16 9.500l4 5M20 9.500l-4 5" />
          )}
        </svg>
        <span>{suona ? t.musica.corto[1] : t.musica.corto[0]}</span>
      </button>
    </>
  );
}

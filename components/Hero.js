'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useSite } from './base';
import { APPARTAMENTI } from '@/lib/ui';

export function Campi({ t, richiesta, setRichiesta }) {
  const set = (k) => (e) => setRichiesta((r) => ({ ...r, [k]: e.target.value }));
  return (
    <>
      <label>
        <span>{t.barra.arrivo}</span>
        <input type="date" name="arrivo" value={richiesta.arrivo} onChange={set('arrivo')} />
      </label>
      <label className="corto">
        <span>{t.barra.notti}</span>
        <input type="number" name="notti" min="1" max="60" inputMode="numeric" value={richiesta.notti} onChange={set('notti')} />
      </label>
      <label className="corto">
        <span>{t.barra.ospiti}</span>
        <input type="number" name="ospiti" min="1" max="8" inputMode="numeric" value={richiesta.ospiti} onChange={set('ospiti')} />
      </label>
      <label>
        <span>{t.barra.appartamento}</span>
        <select name="appartamento" value={richiesta.appartamento} onChange={set('appartamento')}>
          <option value="">{t.barra.indifferente}</option>
          {APPARTAMENTI.map((a) => <option key={a.id} value={a.nome}>{a.nome}</option>)}
        </select>
      </label>
    </>
  );
}

const CLIP = ['hero-arrivo', 'hero-aperitivo', 'hero-passeggiata'];

export default function Hero() {
  const { t, ir, richiesta, setRichiesta } = useSite();
  const ref = useRef(null);
  const [largo, setLargo] = useState(false);

  // su telefono basta un video: gli altri due non si scaricano
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 800px)');
    const f = () => setLargo(mq.matches);
    f();
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);

  useEffect(() => {
    const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const video = [...ref.current.querySelectorAll('video')];
    if (calma) video.forEach((v) => v.pause());
    if (calma) return;
    const ctx = gsap.context(() => {
      const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-video', { yPercent: 14, ease: 'none', scrollTrigger: st });
      gsap.to('.hero-corpo', { yPercent: -10, opacity: 0.2, ease: 'none', scrollTrigger: st });
    }, ref);
    return () => ctx.revert();
  }, [largo]);

  return (
    <section className="hero" id="top" ref={ref} data-flush="">
      <div className="hero-video" aria-hidden="true">
        {(largo ? CLIP : CLIP.slice(0, 1)).map((c) => (
          <video key={c} src={`/video/${c}.mp4`} poster={`/video/${c}.jpg`} autoPlay muted loop playsInline preload="auto" />
        ))}
      </div>
      <div className="hero-corpo">
        <p className="hero-sopra">{t.hero.sopra}</p>
        <h1 className="hero-titolo">
          <span className="riga"><span className="riga-in" style={{ '--i': 0 }}>Cortona</span></span>{' '}
          <span className="riga"><span className="riga-in" style={{ '--i': 1 }}>Charme</span></span>
        </h1>
        <div className="hero-testi">
          <p className="hero-sotto">{t.hero.sotto}</p>
        </div>
      </div>
      <form
        className="barra"
        onSubmit={(e) => {
          e.preventDefault();
          ir('prenota');
        }}
      >
        <Campi t={t} richiesta={richiesta} setRichiesta={setRichiesta} />
        <button type="submit">{t.barra.verifica}</button>
      </form>
    </section>
  );
}

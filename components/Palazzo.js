'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSite, Img, Titolo, Occhiello, TestaPagina, Link } from './base';

/* Home: apertura sul territorio, scritta a righe e fotografie fitte. */
export function Intro() {
  const { t, x } = useSite();
  const ref = useRef(null);
  const [primo, ...altri] = x.home;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.parola', { opacity: 0.16 }, {
        opacity: 1, ease: 'none', stagger: 0.1,
        scrollTrigger: { trigger: '.manifesto', start: 'top 82%', end: 'bottom 48%', scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="intro" id="cortona-intro" ref={ref}>
      <div className="intro-testa">
        <Occhiello>{t.intro.occhiello}</Occhiello>
        <p className="manifesto">
          {primo.split(' ').map((p, i) => <span className="parola" key={i}>{p} </span>)}
        </p>
      </div>
      <div className="intro-corpo">
        <div className="intro-testo" data-reveal="">
          {altri.slice(0, 2).map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <figure className="intro-video" data-reveal="">
          <video src="/video/passeggiata.mp4" poster="/video/passeggiata.jpg" muted loop playsInline preload="none" data-auto="" />
        </figure>
        <div className="intro-testo" data-reveal="">
          {altri.slice(2).map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>
    </section>
  );
}

export function Palazzo() {
  const { t, x } = useSite();
  const [storia, setStoria] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 900);
    return () => clearTimeout(id);
  }, [storia]);

  return (
    <section className="palazzo" id="palazzo">
      <TestaPagina img="scala" occhiello={t.palazzo.occhiello} righe={t.palazzo.titolo} />

      <div className="palazzo-corpo">
        <div className="palazzo-lato" data-reveal=""><h2>{t.palazzo.occhiello}</h2></div>
        <div className="palazzo-testo" data-reveal="">
          <p>{x.palazzo.intro[0]}</p>
        </div>
      </div>

      <ul className="numeri">
        {t.palazzo.numeri.map(([n, unita, testo]) => (
          <li key={n} data-reveal="">
            <strong>{n}</strong>
            <span>{unita}</span>
            <p>{testo}</p>
          </li>
        ))}
      </ul>

      <div className="quattro">
        <figure data-reveal=""><video src="/video/affreschi.mp4" poster="/video/affreschi.jpg" muted loop playsInline preload="none" data-auto="" /></figure>
        <figure data-reveal=""><Img n="scalone" sizes="(max-width: 800px) 50vw, 25vw" /></figure>
        <figure data-reveal=""><Img n="affresco" sizes="(max-width: 800px) 50vw, 25vw" /></figure>
      </div>

      <div className="storia" id="storia">
        <Link onClick={() => setStoria(!storia)} aria-expanded={storia}>{storia ? t.palazzo.storiaChiudi : t.palazzo.storia}</Link>
        <div className="storia-corpo" data-open={storia ? '1' : '0'} inert={!storia}>
          <div>
            <div className="colonne">
              {x.palazzo.intro.slice(1).map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <h3>{x.palazzo.storiaTitolo}</h3>
            <div className="colonne">
              {x.palazzo.storia.filter((p) => p.length > 80).map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

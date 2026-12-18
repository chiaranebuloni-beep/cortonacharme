'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Ctx } from './base';
import Header from './Header';
import { Footer } from './Prenota';
import Overlay from './Overlay';
import Cookie from './Cookie';
import Musica from './Musica';
import { CONTATTI } from '@/lib/ui';
import { href, paginaDa } from '@/lib/rotte';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

/* Cornice comune a tutte le pagine: scorrimento morbido, testata, piede, finestre. */
export default function Shell({ lang, t, x, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const pagina = paginaDa(lang, pathname);
  const lenis = useRef(null);
  const [overlay, setOverlay] = useState(null); // {tipo:'foto'|'frame'|'testo', ...}
  const [menu, setMenu] = useState(false);
  // consenso ai servizi esterni: null = non ancora scelto
  const [consenso, setConsensoS] = useState(undefined);
  const [chiede, setChiede] = useState(null);
  const [riapri, setRiapri] = useState(false);
  useEffect(() => {
    let v = null;
    try { v = localStorage.getItem('cc-cookie'); } catch {}
    setConsensoS(v === 'si' || v === 'no' ? v : null);
  }, []);
  const setConsenso = useCallback((v) => {
    setConsensoS(v);
    try { localStorage.setItem('cc-cookie', v); } catch {}
  }, []);
  // esegue f subito se c'è il consenso, altrimenti lo chiede
  const conConsenso = useCallback((f) => (consenso === 'si' ? f() : setChiede({ fn: f })), [consenso]);
  const [richiesta, setRichiesta] = useState({ arrivo: '', notti: '3', ospiti: '2', appartamento: '' });

  // scorre fino a un punto della pagina in cui ci si trova
  const vai = useCallback((id, immediate = false) => {
    setMenu(false);
    const el = id === 'top' ? 0 : document.getElementById(id);
    if (el === null) return;
    const testa = document.querySelector('.testata')?.offsetHeight || 0;
    // le sezioni con molto respiro in cima si raggiungono vicino al titolo
    const respiro = el ? parseFloat(getComputedStyle(el).paddingTop) || 0 : 0;
    const offset = el && el.dataset && el.dataset.flush !== undefined ? 0 : -testa + 1 + Math.max(0, respiro - 48);
    if (lenis.current) {
      lenis.current.start();
      lenis.current.scrollTo(el, { offset: el ? offset : 0, immediate, duration: 1.6, force: true });
    } else if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, []);

  // va a una pagina (e a un punto della pagina), restando nella stessa se è già quella
  const ir = useCallback(
    (page, id) => {
      setMenu(false);
      if (page === pagina) {
        vai(id || 'top');
        return;
      }
      router.push(href(lang, page, id), { scroll: false });
    },
    [lang, pagina, router, vai]
  );

  useEffect(() => {
    const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tick;
    if (!calma) {
      const l = new Lenis({ lerp: 0.09, anchors: false });
      lenis.current = l;
      l.on('scroll', ScrollTrigger.update);
      tick = (time) => l.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    return () => {
      if (tick) gsap.ticker.remove(tick);
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, []);

  // a ogni pagina nuova: ricomparsa dei testi, ricalcolo degli effetti, posizione di partenza
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.dataset.in = '1';
          io.unobserve(e.target);
        }
      }),
      { rootMargin: '0px 0px -8% 0px' }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

    const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vio = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting && !calma) e.target.play().catch(() => {});
        else e.target.pause();
      }),
      { threshold: 0.2 }
    );
    document.querySelectorAll('video[data-auto]').forEach((el) => vio.observe(el));
    const ctx = gsap.context(() => {
      if (calma) return;
      document.querySelectorAll('[data-par]').forEach((el) => {
        const k = parseFloat(el.dataset.par);
        gsap.fromTo(el, { yPercent: -k }, { yPercent: k, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    });

    let timer;
    let annullato = false;
    const pronto = async () => {
      await document.fonts?.ready;
      if (annullato) return;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      const id = window.location.hash.slice(1);
      if (id) timer = setTimeout(() => vai(id, true), 120);
      else if (lenis.current) lenis.current.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    };
    pronto();

    return () => {
      annullato = true;
      clearTimeout(timer);
      io.disconnect();
      vio.disconnect();
      ctx.revert();
    };
  }, [pathname, vai]);

  // blocco dello scorrimento con menu o finestre aperte
  useEffect(() => {
    const fermo = menu || overlay;
    document.documentElement.classList.toggle('fermo', !!fermo);
    if (fermo) lenis.current?.stop();
    else lenis.current?.start();
  }, [menu, overlay]);

  const value = useMemo(
    () => ({ lang, t, x, pagina, vai, ir, menu, setMenu, overlay, setOverlay, richiesta, setRichiesta, consenso, setConsenso, chiede, setChiede, riapri, setRiapri, conConsenso }),
    [lang, t, x, pagina, vai, ir, menu, overlay, richiesta, consenso, setConsenso, chiede, riapri, conConsenso]
  );

  return (
    <Ctx.Provider value={value}>
      <div className="velo" aria-hidden="true"><img src="/logo/stemma.png" alt="" width="71" height="73" /><span /></div>
      <Header />
      <main className={pagina === 'home' ? undefined : 'interna'}>{children}</main>
      <Footer />
      <Overlay />
      <Musica />
      {consenso !== undefined && <Cookie />}
      <a className="wa" href={CONTATTI.wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" d="M16 4a12 12 0 0 0-10.3 18.1L4 28l6.1-1.6A12 12 0 1 0 16 4Z" />
          <path fill="currentColor" d="M12.2 10.5c.3 0 .6 0 .8.5l1.1 2.6c.1.3.1.5-.1.8l-.8 1c-.2.2-.2.4 0 .7a9.500 9.500 0 0 0 4.500 3.900c.3.100.500.100.700-.100l1-1.200c.200-.300.500-.300.800-.200l2.500 1.200c.400.200.500.300.500.600 0 .4-.200 1.500-1 2.200-.700.700-1.700 1-2.800.8-1.300-.200-3-.8-5.200-2.700-2.600-2.300-4.200-5.100-4.300-6.900-.100-1.500.700-2.500 1.100-2.900.3-.300.700-.3 1.200-.3Z" />
        </svg>
      </a>
    </Ctx.Provider>
  );
}

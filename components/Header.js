'use client';

import { useEffect, useState } from 'react';
import { useSite, Img, NavLink } from './base';
import { CONTATTI } from '@/lib/ui';
import { href, SLUG } from '@/lib/rotte';
import NextLink from 'next/link';

export default function Header() {
  const { t, lang, pagina, ir, menu, setMenu } = useSite();
  const [solida, setSolida] = useState(false);
  const [tendina, setTendina] = useState(null);
  const [anteprima, setAnteprima] = useState(0);

  useEffect(() => {
    const f = () => setSolida(window.scrollY > 40);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, [pagina]);

  useEffect(() => {
    setTendina(null);
  }, [pagina]);

  useEffect(() => {
    const f = (e) => {
      if (e.key === 'Escape') {
        setMenu(false);
        setTendina(null);
      }
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [setMenu]);

  const altra = lang === 'it' ? 'en' : 'it';
  const altraHref = href(altra, pagina);
  const chiudi = () => setTendina(null);

  const voce = (m, i) => (
    <li key={m.page} onMouseEnter={() => setTendina(m.sub.length ? i : null)} onFocus={() => setTendina(m.sub.length ? i : null)}>
      <NavLink page={m.page} onClick={chiudi} aria-expanded={m.sub.length ? tendina === i : undefined} aria-current={pagina === m.page ? 'page' : undefined}>
        {m.label}
      </NavLink>
    </li>
  );

  const chiara = pagina !== 'prenota' && !solida && tendina === null && !menu;
  const aperta = tendina !== null ? t.menu[tendina] : null;

  return (
    <>
      <header
        className={`testata ${chiara ? 'chiara' : 'piena'}`}
        onMouseLeave={chiudi}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && chiudi()}
      >
        <div className="testata-riga">
          <NavLink page="home" className="marchio" onClick={chiudi} aria-label="Cortona Charme — Luxury Apartments & Suites">
            <img className="stemma" src="/logo/stemma.png" alt="" width="71" height="73" />
            <span>
              <img className="scritta scura" src="/logo/scritta.png" alt="" width="242" height="38" />
              <img className="scritta bianca" src="/logo/scritta-chiara.png" alt="" width="289" height="46" />
            </span>
          </NavLink>
          <div className="nav dx">
            <ul>{t.menu.map((m, i) => voce(m, i))}</ul>
            <NextLink className="lingua" href={altraHref} hrefLang={altra} aria-label={t.altraLinguaNome} onMouseEnter={chiudi}>{t.altraLingua}</NextLink>
            <NavLink page="prenota" className="bottone" onClick={chiudi}>{t.prenota}</NavLink>
            <button type="button" className="burger" aria-expanded={menu} onClick={() => setMenu(!menu)}>
              <i aria-hidden="true" />
              <span>{menu ? t.chiudi : t.apri}</span>
            </button>
          </div>
        </div>
        <div className="tendina" data-open={aperta ? '1' : '0'}>
          {aperta && (
            <div className="tendina-in" key={aperta.page}>
              <ul>
                {aperta.sub.map(([page, id, label]) => (
                  <li key={id}><NavLink page={page} id={id} onClick={chiudi}>{label}</NavLink></li>
                ))}
              </ul>
              <figure><Img n={aperta.img} sizes="360px" eager /></figure>
            </div>
          )}
        </div>
      </header>

      <div className="menu" data-open={menu ? '1' : '0'} inert={!menu} data-lenis-prevent="">
        <div className="menu-foto" aria-hidden="true">
          {t.menu.map((m, i) => (
            <Img key={m.page} n={m.img} sizes="45vw" data-on={anteprima === i ? '1' : '0'} />
          ))}
        </div>
        <nav className="menu-voci">
          <ol>
            {t.menu.map((m, i) => (
              <li key={m.page} style={{ '--i': i }} onMouseEnter={() => setAnteprima(i)}>
                <NavLink page={m.page} className="grande">{m.label}</NavLink>
                {m.sub.length > 0 && (
                  <ul>
                    {m.sub.map(([page, id, label]) => (
                      <li key={id}><NavLink page={page} id={id}>{label}</NavLink></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
          <div className="menu-piede">
            <NavLink page="prenota" className="azione"><span>{t.barra.verifica}</span><i aria-hidden="true" /></NavLink>
            <a href={CONTATTI.telHref}>{CONTATTI.tel}</a>
            <NextLink href={altraHref} hrefLang={altra}>{t.altraLinguaNome}</NextLink>
          </div>
        </nav>
      </div>
    </>
  );
}

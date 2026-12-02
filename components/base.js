'use client';

import { createContext, useContext } from 'react';
import NextLink from 'next/link';
import dims from '@/lib/img.json';
import { href } from '@/lib/rotte';

export const Ctx = createContext(null);
export const useSite = () => useContext(Ctx);

export function Img({ n, alt = '', sizes = '100vw', eager = false, ...p }) {
  const [w, h] = dims[n] || [1600, 1067];
  return (
    <img
      src={`/img/${n}.webp`}
      srcSet={`/img/${n}-s.webp ${Math.min(900, w)}w, /img/${n}.webp ${w}w`}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...p}
    />
  );
}

/* Titolo a righe: ogni riga sale da dietro la sua linea. */
export function Titolo({ righe, as: Tag = 'h2', className = '' }) {
  return (
    <Tag className={`titolo ${className}`} data-reveal="">
      {righe.map((r, i) => (
        <span className={/[gjpqy]/i.test(r) ? 'riga intera' : 'riga'} key={i}>
          <span className="riga-in" style={{ '--i': i }}>{r}</span>
          {i < righe.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  );
}

/* Inizio di ogni pagina interna: immagine di sfondo, titolo bianco sopra */
export function TestaPagina({ img, occhiello, righe, children }) {
  return (
    <header className="testa-pagina">
      <Img n={img} sizes="100vw" eager alt="" />
      <div className="testa-corpo">
        <p className="occhiello">{occhiello}</p>
        <Titolo righe={righe} />
        {children}
      </div>
    </header>
  );
}

export function Occhiello({ children }) {
  return <p className="occhiello" data-reveal="">{children}</p>;
}

export function Link({ children, onClick, href, className = '', ...p }) {
  const inner = (
    <>
      <span>{children}</span>
      <i aria-hidden="true" />
    </>
  );
  return href ? (
    <a className={`azione ${className}`} href={href} onClick={onClick} {...p}>{inner}</a>
  ) : (
    <button type="button" className={`azione ${className}`} onClick={onClick} {...p}>{inner}</button>
  );
}

/* Collegamento a una pagina (e a un punto): se è la pagina in cui ci si trova, scorre soltanto. */
export function NavLink({ page, id, children, className, onClick, ...p }) {
  const { lang, pagina, ir } = useSite();
  return (
    <NextLink
      href={href(lang, page, id)}
      scroll={false}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault();
        onClick?.(e);
        ir(page, id);
      }}
      {...p}
    >
      {children}
    </NextLink>
  );
}

export function Accordion({ aperto, onToggle, titolo, children, id }) {
  return (
    <div className="acc" data-open={aperto ? '1' : '0'}>
      <h3>
        <button type="button" aria-expanded={aperto} aria-controls={id} onClick={onToggle}>
          <span>{titolo}</span>
          <i aria-hidden="true" />
        </button>
      </h3>
      <div className="acc-body" id={id} inert={!aperto}>
        <div>{children}</div>
      </div>
    </div>
  );
}

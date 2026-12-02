// Pagine del sito e relativi indirizzi (italiano e inglese).
export const SLUG = {
  it: { home: '', palazzo: 'il-palazzo', appartamenti: 'appartamenti', soggiorno: 'il-soggiorno', cortona: 'cortona', galleria: 'galleria', prenota: 'prenota' },
  en: { home: '', palazzo: 'the-building', appartamenti: 'apartments', soggiorno: 'your-stay', cortona: 'cortona', galleria: 'gallery', prenota: 'book' },
};

export const PAGINE = Object.keys(SLUG.it);

export const href = (lang, page, id) => `/${lang}${SLUG[lang][page] ? `/${SLUG[lang][page]}` : ''}${id ? `#${id}` : ''}`;

export function paginaDa(lang, pathname) {
  const seg = (pathname || '').split('/').filter(Boolean)[1] || '';
  return PAGINE.find((p) => SLUG[lang][p] === seg) || 'home';
}

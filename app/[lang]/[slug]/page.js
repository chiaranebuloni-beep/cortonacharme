import { notFound } from 'next/navigation';
import { SLUG, PAGINE } from '@/lib/rotte';
import { ui } from '@/lib/ui';
import { Palazzo } from '@/components/Palazzo';
import Appartamenti from '@/components/Appartamenti';
import { Servizi } from '@/components/Soggiorno';
import { Regole, Galleria } from '@/components/Galleria';
import Cortona from '@/components/Cortona';
import Prenota from '@/components/Prenota';

export const dynamicParams = false;

export function generateStaticParams() {
  return ['it', 'en'].flatMap((lang) => PAGINE.filter((p) => p !== 'home').map((p) => ({ lang, slug: SLUG[lang][p] })));
}

const pagina = (lang, slug) => PAGINE.find((p) => p !== 'home' && SLUG[lang]?.[p] === slug);

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const p = pagina(lang, slug);
  if (!p) return {};
  const etichetta = p === 'prenota' ? ui[lang].prenota_.occhiello : ui[lang].menu.find((m) => m.page === p)?.label;
  return { title: `${etichetta} | Cortona Charme`, robots: { index: false, follow: false } };
}

export default async function Pagina({ params }) {
  const { lang, slug } = await params;
  const p = pagina(lang, slug);
  if (!p) notFound();
  switch (p) {
    case 'palazzo':
      return (<Palazzo />);
    case 'appartamenti':
      return (<Appartamenti />);
    case 'soggiorno':
      return (<><Servizi /><Regole /></>);
    case 'cortona':
      return (<Cortona />);
    case 'galleria':
      return (<Galleria completa />);
    case 'prenota':
      return <Prenota />;
    default:
      notFound();
  }
}

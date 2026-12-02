import Hero from '@/components/Hero';
import { Intro } from '@/components/Palazzo';
import { AppartamentiHome } from '@/components/Anteprime';
import { Momenti } from '@/components/Soggiorno';
import Prenota from '@/components/Prenota';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return {
    title: lang === 'it' ? 'Cortona Charme | Appartamenti di lusso a Cortona' : 'Cortona Charme | Luxury apartments in Cortona',
    description: lang === 'it'
      ? 'Appartamenti di lusso in un palazzo medievale nel centro storico di Cortona, con vista sulla Valdichiana.'
      : 'Luxury apartments in a medieval building in the historical centre of Cortona, overlooking the Valdichiana.',
    robots: { index: false, follow: false }, // bozza: togliere alla pubblicazione
  };
}

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <AppartamentiHome />
      <Momenti />
      <Prenota />
    </>
  );
}

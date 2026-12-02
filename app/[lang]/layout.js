import { notFound } from 'next/navigation';
// font ospitati nel progetto: nessuna richiesta a server esterni
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/jost';
import '../globals.css';
import Shell from '@/components/Shell';
import { ui } from '@/lib/ui';
import testi from '@/lib/testi.json';

export const dynamicParams = false;

export function generateStaticParams() {
  return ['it', 'en'].map((lang) => ({ lang }));
}

export default async function Layout({ children, params }) {
  const { lang } = await params;
  if (!ui[lang]) notFound();
  return (
    <html lang={lang} data-v="b" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Shell lang={lang} t={ui[lang]} x={testi[lang]}>{children}</Shell>
      </body>
    </html>
  );
}

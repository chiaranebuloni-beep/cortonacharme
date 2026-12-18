# Cortona Charme — nuovo sito vetrina

Sito attuale: https://www.cortonacharme.it/it · Reference visiva: MAIREN Residential Complex (Behance, galleria 232294435).

## Stato (02/12/2026)
Scelta la **versione B (classica)**: Cormorant Garamond + Jost, composizione centrata, foto ad arco, fondo avorio e bordeaux.
La versione A e il selettore sono stati tolti. Il sito è diviso in pagine, in italiano e inglese:

| Pagina | IT | EN |
|---|---|---|
| Home | `/it` | `/en` |
| Il Palazzo | `/it/il-palazzo` | `/en/the-building` |
| Appartamenti | `/it/appartamenti` | `/en/apartments` |
| Il soggiorno | `/it/il-soggiorno` | `/en/your-stay` |
| Galleria | `/it/galleria` | `/en/gallery` |
| Prenota | `/it/prenota` | `/en/book` |

Gli indirizzi sono in `lib/rotte.js`. Tutto in locale, niente pubblicato.

## Avvio
`npm run dev` (porta 3020) oppure `npm run build && npm start`. `/` rimanda a `/it`.

## Dove sta cosa
- `app/[lang]/layout.js` cornice (font, `Shell`); `app/[lang]/page.js` home; `app/[lang]/[slug]/page.js` pagine interne
- `components/Shell.js` scorrimento morbido (Lenis), testata, piede, finestre; `NavLink` in `base.js` per i collegamenti
- `lib/ui.js` etichette, titoli, menu (con sottovoci [pagina, punto, etichetta]), contatti, foto di appartamenti e galleria
- `lib/testi.json` testi presi dal sito attuale (IT + EN)
- `components/Hero.js` apertura con tre video affiancati (`public/video/hero-*.mp4`, 1080 px)
- `components/Soggiorno.js` striscia di video in home e tre video dei servizi
- `components/Anteprime.js` appartamenti a metà schermo e indice in home, invito a prenotare in fondo alle pagine interne
- `app/globals.css` stile unico (le regole `[data-v='b']` sono il tema classico)

## Revisione del 02/12/2026 (feedback dell'utente)
- Solo immagini rettangolari, niente archi né tondi
- Tolti l'ingresso dal portone e il giorno/sera della terrazza; più video ovunque
- Apertura minimale, senza cornice; barra di ricerca ridotta a una linea
- Appartamenti: prima il mosaico di foto, poi il testo
- Sito troppo uniforme: ora ogni sezione ha un impianto diverso (due metà, striscia di video su fondo scuro, elenco con foto che cambia, elenco di eventi, tre video)
- Foto del sito `sera-giorno` e le animazioni del portone eliminate; `facciata` resta nella pagina del palazzo

- Palette neutra: via ogni tono giallo/ocra/oro (bianco caldo incluso); il bordeaux (`--accento` #8a4f4e, scuro `--accento-scuro` #54302f) è l'unico colore. Il blu del logo (#424a94) è stato provato il 02/12/2026 e scartato: «troppo pesante». Più essenziale: niente rombi, filetti decorativi, frecce
- Ogni pagina interna inizia con un'immagine di sfondo e il titolo bianco (`TestaPagina` in `base.js`); senza immagine il titolo «si perde»
- Testi descrittivi larghi e bassi (colonne), mai una striscia stretta e lunga

- Home: introduzione testo + video + testo; titolo «Due modi…» centrato; niente indice delle pagine (inutile); fascia panoramica spostata nella pagina Cortona
- Titoli di pagina centrati sull'immagine; Il Palazzo senza sottomenu (le due voci portavano alla stessa pagina); regolamento con titolo e testo sulla stessa linea
- Modulo: due pannelli chiari (Prenota online / Richiesta di disponibilità), campi raggruppati in «Il soggiorno» e «I vostri dati»
- Footer scuro con il marchio vero (stemma + scritta), colonne Esplora / Contatti / Seguici

## Decisioni dell'utente
- Obiettivo: prenotazioni dirette **e** immagine; tenere WuBook **e** richiesta via modulo/WhatsApp
- Solo italiano e inglese; testi uguali al sito attuale
- Il logo non si rinnova; niente corsivo
- Via la sezione News; menu riorganizzato in: Il Palazzo, Appartamenti, Il soggiorno, Cortona, Galleria
- Foto: solo quelle online e i video dei due Drive (niente nuovo servizio); modifiche le fa l'utente

## Materiale video
Cartelle Drive: `18Ji74H6tvq0UlVFNoC_QO8OQQBjUeveG` (export 1080p, logo in alto, ritagliabile)
e `1GEJZOpefJevuBl7J2RFjsyV9er0qjvUf` (4K, logo al centro).
I 6 spezzoni in `public/video` vengono dalla prima: tagliato il 12% in alto.

## Da chiarire / prima di pubblicare
- La pagina prenotazioni attuale elenca "Suite Reale" e "Suite Nazionale": qui ci sono Terrazza Cortonese e Appartamento Centrale
- Il modulo ora invia da server (`app/api/richiesta`, Resend: serve `RESEND_API_KEY` e un dominio verificato, vedi `.env.example`); senza chiave risponde 503 e mostra l'errore con WhatsApp/e-mail come alternativa. Mai provato con una chiave vera. Serve un hosting con Node (non export statico)
- Widget WuBook caricato al clic (`Prenota.js`, va avviato con `kw_init_all`)
- Film Vimeo 123926343 tolto: in locale il player non si apriva
- Verificare su un telefono vero e su Safari
- Sul sito attuale non ho trovato recensioni; social: Instagram e Facebook
- Privacy e cookie puntano alle pagine del sito attuale
- Togliere `robots: noindex` in `app/[v]/[lang]/layout.js`
- Foto del sito al massimo 1800–1920 px
- Il paragrafo «Siamo inoltre orgogliosi di offrire… affreschi restaurati» mancava nella prima bozza: ora c'è
- Correzioni fatte ai testi: refusi IT; in EN "44 square metres" (era "cubic"), "17th–18th Century" (era "VI–VIII")


## Aggiunte del 02/12/2026 (sera)
- Avviso cookie (`Cookie.js`): solo tecnici; WuBook e tour Google si caricano solo dopo consenso (`conConsenso` nel contesto, scelta in localStorage `cc-cookie`, «Preferenze cookie» nel piede). Il testo va fatto verificare per la privacy policy
- Testo giustificato solo sopra i 600 px; su telefono allineato a sinistra
- Da fare: togliere l'IBAN dal Regolamento (deciso di proporlo, non ancora fatto)

## 18/12/2026
- Pagina Cortona eliminata (menu e indirizzo); il componente `components/Cortona.js` e i testi restano nel codice ma non sono usati. Galleria tolta dal menu (pagina ancora raggiungibile)
- IBAN tolto dal Regolamento; pubblicato su GitHub `chiaranebuloni-beep/cortonacharme` e Vercel `cortonacharme.vercel.app` (deploy con `npx vercel deploy --prod --yes`)

## Musica (18/12/2026, solo locale)
- `components/Musica.js` + `public/audio/musica.m4a` (loop di 58 s, melodia semplice generata da me: va sostituita con un brano scelto/licenziato). Parte da sola se il browser lo permette, altrimenti al primo clic/tocco/tasto (lo scorrimento non basta); pulsante in basso a sinistra per spegnere; scelta in localStorage `cc-musica`. Non ancora pubblicata

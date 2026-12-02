// Etichette e titoli dell'interfaccia. I testi lunghi (presi dal sito attuale) sono in testi.json.

export const CONTATTI = {
  tel: '+39 320 7771889',
  telHref: 'tel:+393207771889',
  wa: 'https://wa.me/393207771889',
  email: 'info@cortonacharme.it',
  indirizzo: 'Via Nazionale, 42 — 52044 Cortona (AR), Italy',
  mappa: 'https://www.google.com/maps/search/?api=1&query=Via+Nazionale+42+Cortona',
  instagram: 'https://www.instagram.com/cortonacharme',
  facebook: 'https://facebook.com/cortonacharme',
  wubook: 'f63eb49a-7156-4eb5-bc8f-3738f592c032',
};

export const TOUR_TERRAZZA =
  'https://www.google.com/maps/embed?pb=!1m0!3m2!1sit!2sit!4v1483023086688!6m8!1m7!1s6f1k_1xEU48AAAQvxSw3VQ!2m2!1d43.27430222223881!2d11.98654893662274!3f68.40640785471616!4f-5.119351919691141!5f0.4000000000000002';

export const ui = {
  it: {
    menu: [
      { page: 'palazzo', label: 'Il Palazzo', img: 'scalone', sub: [] },
      { page: 'appartamenti', label: 'Appartamenti', img: 'salone-tavolo', sub: [['appartamenti', 'terrazza-cortonese', 'La Terrazza Cortonese'], ['appartamenti', 'appartamento-centrale', 'Appartamento Centrale']] },
      { page: 'soggiorno', label: 'Il soggiorno', img: 'colazione', sub: [['soggiorno', 'servizi', 'Servizi su richiesta'], ['soggiorno', 'prezzi', 'Regolamento e prezzi'], ['home', 'momenti', 'Momenti']] },
      { page: 'cortona', label: 'Cortona', img: 'cortona-panorama', sub: [['cortona', 'dintorni', 'Nei dintorni']] },
    ],
    prenota: 'Prenota',
    apri: 'Menu',
    chiudi: 'Chiudi',
    altraLingua: 'EN',
    altraLinguaNome: 'English',
    hero: { sopra: 'Palazzo Vagnucci Petrella', sotto: 'Appartamenti di lusso a Cortona', nota: 'Nel cuore storico del paese, con vista sulla Valdichiana', scorri: 'Scorri' },
    barra: { arrivo: 'Arrivo', notti: 'Notti', ospiti: 'Ospiti', appartamento: 'Appartamento', indifferente: 'Nessuna preferenza', verifica: 'Verifica disponibilità' },
    intro: { occhiello: 'Cortona', titolo: ['Un borgo etrusco', 'sulla Valdichiana'] },
    palazzo: {
      occhiello: 'Il Palazzo',
      titolo: ['Vagnucci', 'Petrella'],
      numeri: [
        ['XII–XIII', 'secolo', 'Il tessuto urbano medievale in cui si colloca l’edificio'],
        ['XVI', 'secolo', 'La nobile famiglia Vagnucci risiede nel palazzo almeno da allora'],
        ['XVII–XVIII', 'secolo', 'Le pitture che ornano volte e pareti dei saloni al piano terra'],
        ['42', 'Via Nazionale', 'L’antica Ruga Piana, tra ristoranti, enoteche e botteghe'],
      ],
      storia: 'Leggi tutta la storia',
      storiaChiudi: 'Chiudi la storia',
    },
    appartamenti: {
      occhiello: 'Appartamenti',
      titolo: ['Due modi', 'di abitare Cortona'],
      camere: 'Camere', bagni: 'Bagni', piano: 'Piano', secondo: '2°', superficie: 'Superficie',
      servizi: 'Servizi dell’appartamento', foto: 'Tutte le foto', tour: 'Tour virtuale', richiedi: 'Richiedi disponibilità', leggi: 'Leggi tutto', meno: 'Mostra meno',
    },
    momenti: { occhiello: 'Momenti', titolo: ['Il vostro tempo', 'a palazzo'], voci: ['L’arrivo', 'Aperitivo in terrazza', 'Lo chef a casa', 'Benessere', 'Il risveglio', 'Passeggiando'] },
    servizi: { occhiello: 'Servizi su richiesta' , titolo: ['Tutto', 'senza uscire'] },
    cortona: { occhiello: 'Nei dintorni', titolo: ['Le meraviglie', 'del territorio'], km: 'km', scopri: 'Leggi', eventi: 'Eventi', eventiT: ['Cortona', 'e i suoi eventi'], arrivare: 'Come arrivare', arrivareT: ['Arrivare', 'a Cortona'], mappa: 'Apri la mappa' },
    galleria: { occhiello: 'Galleria', titolo: ['Dentro', 'e intorno'], tutte: 'Apri la galleria' },
    soggiorno: { occhiello: 'Il soggiorno', titolo: ['Regolamento', 'e prezzi'], generali: 'Arrivo, partenza e regole', prezzo: 'Cosa comprende il prezzo' },
    prenota_: {
      occhiello: 'Richiesta disponibilità', titolo: ['Il vostro', 'soggiorno'],
      nome: 'Nome', cognome: 'Cognome', telefono: 'Telefono', email: 'E-mail', messaggio: 'Messaggio',
      privacy: 'Dichiaro di aver letto e di accettare', privacyLink: 'l’informativa sulla privacy', privacyHref: 'https://www.cortonacharme.it/it/privacy-policy',
      wa: 'Invia su WhatsApp', mail: 'Invia per e-mail', invia: 'Invia la richiesta', invio: 'Invio in corso…', altro: 'Oppure scriveteci direttamente:',
      inviato: 'Richiesta inviata. Vi abbiamo scritto una conferma e vi risponderemo al più presto.', errore: 'Non siamo riusciti a inviare la richiesta. Riprovate, oppure usate WhatsApp o l’e-mail qui sotto.',
      esterno: 'Questo contenuto è offerto da un servizio esterno (WuBook o Google) che può usare propri cookie. Volete continuare?', consenti: 'Continua',
      online: 'Prenota online', onlineTesto: 'Controllate date e tariffe e prenotate subito, in autonomia.', richiestaTesto: 'Preferite scriverci? Compilate la richiesta: vi rispondiamo noi.', soggiorno: 'Il soggiorno', dati: 'I vostri dati', onlineBtn: 'Apri la prenotazione online', onlineAttesa: 'Caricamento del sistema di prenotazione…',
      richiesta: 'Richiesta di disponibilità', diretto: 'Contatto diretto',
    },
    footer: { esplora: 'Esplora', contatti: 'Contatti', seguici: 'Seguici', cookie: 'Informativa cookies', cookieHref: 'https://www.cortonacharme.it/it/cookies-policy', privacy: 'Informativa privacy', su: 'Torna su', preferenze: 'Preferenze cookie' },
    cookie_: {
      testo: 'Questo sito usa solo cookie tecnici. Prenotazione online (WuBook) e tour virtuale (Google) sono servizi esterni che possono usare cookie propri: si caricano solo se li aprite e lo consentite.',
      accetta: 'Consento i contenuti esterni', rifiuta: 'Solo necessari', info: 'Maggiori informazioni',
    },
    scopri: 'Scopri',
  },
  en: {
    menu: [
      { page: 'palazzo', label: 'The Building', img: 'scalone', sub: [] },
      { page: 'appartamenti', label: 'Apartments', img: 'salone-tavolo', sub: [['appartamenti', 'terrazza-cortonese', 'La Terrazza Cortonese'], ['appartamenti', 'appartamento-centrale', 'Appartamento Centrale']] },
      { page: 'soggiorno', label: 'Your stay', img: 'colazione', sub: [['soggiorno', 'servizi', 'Services on request'], ['soggiorno', 'prezzi', 'Rules and prices'], ['home', 'momenti', 'Moments']] },
      { page: 'cortona', label: 'Cortona', img: 'cortona-panorama', sub: [['cortona', 'dintorni', 'Surroundings']] },
    ],
    prenota: 'Book',
    apri: 'Menu',
    chiudi: 'Close',
    altraLingua: 'IT',
    altraLinguaNome: 'Italiano',
    hero: { sopra: 'Palazzo Vagnucci Petrella', sotto: 'Luxury apartments in Cortona', nota: 'In the historical heart of the town, overlooking the Valdichiana', scorri: 'Scroll' },
    barra: { arrivo: 'Arrival', notti: 'Nights', ospiti: 'Guests', appartamento: 'Apartment', indifferente: 'No preference', verifica: 'Check availability' },
    intro: { occhiello: 'Cortona', titolo: ['An Etruscan town', 'above the Valdichiana'] },
    palazzo: {
      occhiello: 'The Building',
      titolo: ['Vagnucci', 'Petrella'],
      numeri: [
        ['XII–XIII', 'century', 'The medieval urban fabric the building belongs to'],
        ['XVI', 'century', 'The noble Vagnucci family has lived here at least since then'],
        ['XVII–XVIII', 'century', 'The paintings that adorn the vaults and walls of the ground-floor halls'],
        ['42', 'Via Nazionale', 'The ancient Ruga Piana, among restaurants, wine bars and shops'],
      ],
      storia: 'Read the full history',
      storiaChiudi: 'Close the history',
    },
    appartamenti: {
      occhiello: 'Apartments',
      titolo: ['Two ways', 'to live in Cortona'],
      camere: 'Bedrooms', bagni: 'Bathrooms', piano: 'Floor', secondo: '2nd', superficie: 'Area',
      servizi: 'Apartment services', foto: 'All photos', tour: 'Virtual tour', richiedi: 'Check availability', leggi: 'Read more', meno: 'Show less',
    },
    momenti: { occhiello: 'Moments', titolo: ['Your time', 'at the palazzo'], voci: ['Arrival', 'Drinks on the terrace', 'Chef at home', 'Wellness', 'Waking up', 'A stroll'] },
    servizi: { occhiello: 'Services on request', titolo: ['Everything', 'at home'] },
    cortona: { occhiello: 'Surroundings', titolo: ['The wonders', 'of the territory'], km: 'km', scopri: 'Read', eventi: 'Events', eventiT: ['Cortona', 'and its events'], arrivare: 'How to get there', arrivareT: ['Getting', 'to Cortona'], mappa: 'Open the map' },
    galleria: { occhiello: 'Gallery', titolo: ['Inside', 'and around'], tutte: 'Open the gallery' },
    soggiorno: { occhiello: 'Your stay', titolo: ['Rules', 'and prices'], generali: 'Arrival, departure and rules', prezzo: 'What the price includes' },
    prenota_: {
      occhiello: 'Request availability', titolo: ['Your', 'stay'],
      nome: 'First name', cognome: 'Last name', telefono: 'Telephone', email: 'E-mail', messaggio: 'Message',
      privacy: 'I have read and accept', privacyLink: 'the privacy policy', privacyHref: 'https://www.cortonacharme.it/en/privacy-policy',
      wa: 'Send via WhatsApp', mail: 'Send by e-mail', invia: 'Send the request', invio: 'Sending…', altro: 'Or write to us directly:',
      inviato: 'Request sent. We have e-mailed you a confirmation and will reply as soon as possible.', errore: 'We could not send the request. Please try again, or use WhatsApp or e-mail below.',
      esterno: 'This content is provided by an external service (WuBook or Google) which may use its own cookies. Do you want to continue?', consenti: 'Continue',
      online: 'Book online', onlineTesto: 'Check dates and rates and book straight away, on your own.', richiestaTesto: 'Prefer to write to us? Fill in the request and we will reply.', soggiorno: 'Your stay', dati: 'Your details', onlineBtn: 'Open online booking', onlineAttesa: 'Loading the booking system…',
      richiesta: 'Availability request', diretto: 'Direct contact',
    },
    footer: { esplora: 'Explore', contatti: 'Contact', seguici: 'Follow us', cookie: 'Cookie policy', cookieHref: 'https://www.cortonacharme.it/en/cookies-policy', privacy: 'Privacy policy', su: 'Back to top', preferenze: 'Cookie preferences' },
    cookie_: {
      testo: 'This site uses technical cookies only. Online booking (WuBook) and the virtual tour (Google) are external services that may use their own cookies: they load only if you open them and allow it.',
      accetta: 'Allow external content', rifiuta: 'Necessary only', info: 'More information',
    },
    scopri: 'Discover',
  },
};

export const APPARTAMENTI = [
  { id: 'terrazza-cortonese', key: 'terrazza', nome: 'La Terrazza Cortonese', righe: ['La Terrazza', 'Cortonese'], mq: 180, tour: true,
    foto: ['terrazza', 'soggiorno-camino', 'camera-travi', 'cucina-travi', 'camera-ferro', 'studio', 'salotto-travi', 'terrazza-colazione', 'terrazza-tende', 'sera-notte'] },
  { id: 'appartamento-centrale', key: 'centrale', nome: 'Appartamento Centrale', righe: ['Appartamento', 'Centrale'], mq: 118, tour: false,
    foto: ['salone-tavolo', 'camera-affreschi', 'salone', 'camera-centrale', 'cucina-centrale', 'salone-camino', 'bagno-centrale', 'colonne', 'console', 'specchio', 'porta-bagno', 'parquet'] },
];

export const GALLERIA = [
  'terrazza-tavolino', 'scalone', 'camera-affreschi', 'cortona-panorama', 'salotto-travi', 'affresco', 'sera-notte', 'salone', 'calici', 'facciata', 'camera-ferro', 'lago',
  'colonne', 'municipio', 'vino', 'ruga-piana', 'duomo', 'vicolo', 'santuario', 'scala', 'campagna', 'soffitto', 'terrazza-tende', 'console',
];

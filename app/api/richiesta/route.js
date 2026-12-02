/* Richiesta di disponibilità: arriva all'hotel per e-mail e il cliente riceve una conferma.
   Servizio: Resend (https://resend.com). Variabili d'ambiente, in .env.local o sul server:
   RESEND_API_KEY   chiave del servizio (obbligatoria, senza risponde 503 e il sito ripiega su WhatsApp / e-mail)
   RICHIESTE_A      destinatario, default info@cortonacharme.it
   RICHIESTE_DA     mittente con dominio verificato su Resend, es. "Cortona Charme <richieste@cortonacharme.it>" */

export const runtime = 'nodejs';

const A = () => process.env.RICHIESTE_A || 'info@cortonacharme.it';
const DA = () => process.env.RICHIESTE_DA || 'Cortona Charme <onboarding@resend.dev>';

const recenti = new Map(); // limite semplice: 5 richieste ogni 10 minuti per indirizzo
function troppe(ip) {
  const ora = Date.now();
  const l = (recenti.get(ip) || []).filter((t) => ora - t < 600000);
  l.push(ora);
  recenti.set(ip, l);
  return l.length > 5;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pulito = (s, max) => String(s ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

async function manda(chiave, corpo) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${chiave}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(corpo),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}`);
}

export async function POST(req) {
  let d;
  try {
    d = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (d.sito) return Response.json({ ok: true }); // campo trappola per i robot

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'x';
  if (troppe(ip)) return Response.json({ ok: false }, { status: 429 });

  const lang = d.lang === 'en' ? 'en' : 'it';
  const r = {
    arrivo: pulito(d.arrivo, 10),
    notti: pulito(d.notti, 3),
    ospiti: pulito(d.ospiti, 3),
    appartamento: pulito(d.appartamento, 60),
    nome: pulito(d.nome, 60),
    cognome: pulito(d.cognome, 60),
    telefono: pulito(d.telefono, 30),
    email: pulito(d.email, 120),
    messaggio: String(d.messaggio ?? '').trim().slice(0, 2000),
  };
  if (!r.nome || !r.cognome || !r.telefono || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(r.email) || !d.privacy) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const chiave = process.env.RESEND_API_KEY;
  if (!chiave) return Response.json({ ok: false, motivo: 'non-configurato' }, { status: 503 });

  const data = r.arrivo ? r.arrivo.split('-').reverse().join('/') : '—';
  const righe = [
    ['Arrivo', data],
    ['Notti', r.notti],
    ['Ospiti', r.ospiti],
    ['Appartamento', r.appartamento || 'Indifferente'],
    ['Nome', `${r.nome} ${r.cognome}`],
    ['Telefono', r.telefono],
    ['E-mail', r.email],
    ['Messaggio', r.messaggio || '—'],
  ];
  const tabella = (rr) => `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rr.map(([k, v]) => `<tr><td style="color:#777">${esc(k)}</td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`;

  try {
    await manda(chiave, {
      from: DA(),
      to: [A()],
      reply_to: r.email,
      subject: `Richiesta di disponibilità — ${r.nome} ${r.cognome}`,
      html: tabella(righe),
      text: righe.map(([k, v]) => `${k}: ${v}`).join('\n'),
    });
  } catch {
    return Response.json({ ok: false }, { status: 502 });
  }

  // conferma al cliente: se fallisce la richiesta è comunque arrivata
  const T = lang === 'en'
    ? { o: 'We have received your request — Cortona Charme', s: 'Dear', t: 'we have received your availability request and will reply as soon as possible. This is a summary:', f: 'Cortona Charme · Via Nazionale 42, Cortona' }
    : { o: 'Abbiamo ricevuto la vostra richiesta — Cortona Charme', s: 'Gentile', t: 'abbiamo ricevuto la vostra richiesta di disponibilità e vi risponderemo al più presto. Ecco il riepilogo:', f: 'Cortona Charme · Via Nazionale 42, Cortona' };
  const ogg = lang === 'en' ? ['Arrival', 'Nights', 'Guests', 'Apartment', 'Message'] : ['Arrivo', 'Notti', 'Ospiti', 'Appartamento', 'Messaggio'];
  const cliente = [[ogg[0], data], [ogg[1], r.notti], [ogg[2], r.ospiti], [ogg[3], r.appartamento || (lang === 'en' ? 'No preference' : 'Indifferente')], [ogg[4], r.messaggio || '—']];
  try {
    await manda(chiave, {
      from: DA(),
      to: [r.email],
      reply_to: A(),
      subject: T.o,
      html: `<p style="font-family:Arial,sans-serif;font-size:14px">${T.s} ${esc(r.nome)}, ${T.t}</p>${tabella(cliente)}<p style="font-family:Arial,sans-serif;font-size:12px;color:#777">${T.f}</p>`,
      text: `${T.s} ${r.nome}, ${T.t}\n\n${cliente.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${T.f}`,
    });
  } catch {}

  return Response.json({ ok: true });
}

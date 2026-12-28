#!/usr/bin/env node
/* Genera la homepage (index.html) e le pagine prodotto da
   catalogo.js (prezzi, foto) + i testi qui sotto.
   Uso:  node strumenti/genera-pagine.js  */

const fs = require('fs');
const path = require('path');
const C = require('../catalogo.js');

const RADICE = path.join(__dirname, '..');
const SITO = 'https://cuoricotto-store.vercel.app';   // quando c'è il dominio: cambialo qui e in api/conferma-ordine.js
const fmt = C.fmt;
const barr = p => p.prezzoPrima > p.prezzo ? `<s class="barrato">${fmt(p.prezzoPrima)}</s>` : '';
// testi cambiati dalla dashboard Centrale (sovrascrivono quelli qui sotto)
const MOD = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'testi-modificati.json'), 'utf8')); } catch (e) { return {}; } })();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
const S2 = C.sconti[2], S3 = C.sconti[3];

/* il pezzo di sito legato alla stagione: dopo il 14 febbraio si cambia solo qui */
const STAGIONE = { titolo: 'Il menù di San Valentino', testo: 'Tre portate per chi è cotto davvero. Si ordinano da sole o tutte insieme.' };
const COTTURA = { bradipo: [1, 'Al dente'], cuscino: [2, 'Cotto a puntino'], museo: [3, 'Stracotto'] };

/* ============================================================
   TESTI DELLE PAGINE PRODOTTO
   blocchi: [foto, posizione, titolo, testo]
   ============================================================ */
const T = {
  museo: {
    titolo: 'Mini Museo di Noi, cornice con le vostre foto | CuoriCotto',
    meta: 'Otto cornicette dorate, i faretti accesi e i visitatori in miniatura che guardano le vostre foto. Un kit da montare in casa. Spedizione gratuita in Italia.',
    sub: 'Una galleria d\'arte alta 25 centimetri dove le opere siete voi. Otto cornicette dorate, due faretti accesi e i visitatori in miniatura fermi ad ammirare le vostre foto.',
    chips: ['Otto cornicette dorate per le vostre foto', 'Due faretti a LED che illuminano la sala', 'Visitatori in miniatura da mettere dove vuoi', 'Si monta in casa, senza attrezzi speciali'],
    blocchi: [
      ['img/museo-2.jpg', '50% 45%', 'La parte bella è montarlo', 'Stampi le foto in piccolo, le ritagli e le metti nelle cornicette. Una serata, un po\' di colla e otto ricordi da scegliere, che è la cosa più difficile.'],
      ['img/museo-4.jpg', '50% 50%', 'C\'è già la fila', 'I visitatori sono alti pochi centimetri e prendono la cosa molto sul serio. Mettili davanti alla foto più brutta che avete insieme: farà ridere ogni volta.']
    ],
    scheda: [['Misure', '25,3 × 25,3 cm'], ['Colore', 'Cornice nera, fondo bianco'], ['Nel kit', 'Cornice, 8 cornicette dorate, visitatori in miniatura, 2 faretti LED'], ['Montaggio', 'Fai da te, in tre passaggi'], ['Dove sta', 'Appeso o appoggiato']],
    avviso: '<b>Buono a sapersi:</b> le foto le stampi tu, non sono incluse. Il kit contiene pezzi piccoli: tienilo lontano dai bambini.',
    faq: [
      ['Le foto le mettete voi?', 'No, ed è il bello: le scegli, le stampi e le ritagli tu. Vanno bene anche quelle stampate in copisteria in formato piccolo.'],
      ['È difficile da montare?', 'No. Ritagli le foto, le inserisci nelle cornicette e sistemi tutto nella teca. Metti in conto una serata tranquilla.'],
      ['Va bene anche per amici o famiglia?', 'Sì. Funziona con un gruppo di amici, con i nonni e pure con le foto del cane.']
    ]
  },
  cuscino: {
    titolo: 'Cuscino Passenger Princess per dormire in auto | CuoriCotto',
    meta: 'Un cuscino lungo 130 cm per chi si addormenta sul sedile del passeggero. Velluto morbido, si usa anche sul divano. Spedizione gratuita in Italia.',
    sub: 'Per chi promette di farti compagnia e dorme prima del casello. Un cuscino a U lungo 130 centimetri, da abbracciare sul sedile del passeggero e poi sul divano.',
    chips: ['A forma di U: testa appoggiata, braccia occupate', 'Rivestimento in velluto morbido, color rosa', '130 × 70 cm, abbraccia dalla guancia alle ginocchia', 'A casa diventa il cuscino da divano conteso'],
    blocchi: [
      ['img/cuscino-2.jpg', '50% 40%', 'Tu guidi, lei russa', 'Lo appoggi sul sedile, lei si siede e allaccia la cintura. Il collo smette di ciondolare contro il finestrino e il viaggio diventa molto silenzioso.'],
      ['img/cuscino-3.jpg', '50% 50%', 'Arriva piatto, poi si gonfia', 'Viaggia sottovuoto per occupare meno spazio. Aprilo, dagli una scrollata e lascialo riposare: riprende tutto il volume entro un giorno.']
    ],
    scheda: [['Misure', '130 × 70 cm'], ['Forma', 'A U'], ['Rivestimento', 'Velluto morbido'], ['Imbottitura', 'Fibra soffice'], ['Colore', 'Rosa']],
    avviso: '<b>In auto:</b> è un accessorio per stare comodi, non un dispositivo di sicurezza. Schienale dritto e cintura ben aderente al corpo, sempre a contatto con petto e bacino e mai sopra il cuscino. Se la intralcia, o se copre gli airbag del sedile, toglilo. Mai sul sedile di chi guida e mai per i bambini.',
    faq: [
      ['Va bene per la mia auto?', 'È lungo 130 cm e largo 70: controlla di avere spazio sul sedile del passeggero. Sulle auto molto piccole può risultare ingombrante.'],
      ['Come si usa con la cintura?', 'Prima ti siedi e allacci la cintura, ben aderente al corpo, poi sistemi il cuscino ai lati. Tra te e la cintura non deve esserci niente.'],
      ['Si usa anche a casa?', 'Certo. Sul divano o a letto è un cuscino lungo da abbracciare.']
    ]
  },
  bradipo: {
    titolo: 'Bradipo Abbraccione, peluche pesato che abbraccia | CuoriCotto',
    meta: 'Un bradipo di peluche lungo 65 cm e pesante circa un chilo: si appoggia sulle spalle e resta lì ad abbracciare. Spedizione gratuita in Italia.',
    sub: 'Per quando non puoi esserci tu. Pesa circa un chilo e ha braccia lunghissime: si appoggia sulle spalle e resta lì, senza bisogno di tenerlo.',
    chips: ['Braccia lunghe che cadono sulle spalle', 'Circa 1 kg: si sente che c\'è', '65 cm di pelo morbidissimo', 'Abbraccia a mani libere, anche in videochiamata'],
    blocchi: [
      ['img/bradipo-2.jpg', '50% 35%', 'L\'abbraccio in conto vendita', 'Vivete in due città? Lui fa il turno infrasettimanale. Tu telefoni, lui abbraccia, e il fine settimana il posto torna tuo.'],
      ['img/bradipo-3.jpg', '50% 40%', 'Non ha fretta di andarsene', 'È un bradipo. Una volta sistemato sul divano, alla scrivania o sul letto, non si muove più. In questo è meglio di molti ex.']
    ],
    scheda: [['Lunghezza', '65 cm'], ['Peso', 'Circa 1 kg'], ['Esterno', 'Peluche a pelo morbido'], ['Imbottitura', 'Cotone sintetico (PP)'], ['Per chi', 'Ragazzi e adulti']],
    avviso: '<b>Attenzione:</b> è un peluche pesato per ragazzi e adulti. Non è un giocattolo per bambini piccoli e non va lasciato nel letto di neonati.',
    faq: [
      ['Quanto pesa?', 'Circa un chilo. Abbastanza da sentirlo sulle spalle, non tanto da stancarti.'],
      ['Va bene per un bambino?', 'È pensato per ragazzi e adulti. Non darlo ai bambini piccoli.'],
      ['La pentola è inclusa?', 'No, quella è nostra. Il bradipo arriva da solo, ma si adatta a qualsiasi cucina.']
    ]
  }
};

/* stesse domande su tutte le pagine */
const FAQ_COMUNI = [
  ['Come funzionano gli sconti?', `Più regali metti nel carrello, meno paghi: 2 regali -${S2}%, 3 o più -${S3}% su tutto, anche diversi tra loro. Si applica da solo, senza codici.`],
  ['Quanto ci vorrà per il mio pacco?', "Prepariamo l'ordine in 1-2 giorni lavorativi, poi il pacco arriva in genere in 7-12 giorni lavorativi. Sono tempi indicativi e non possiamo garantire un giorno preciso: se ti serve per una data, scrivici prima di ordinare. Appena parte ricevi il codice di tracciamento via email."],
  ['Resi e rimborsi', 'Puoi restituire il tuo ordine entro 14 giorni dalla consegna. Le spese di restituzione sono a carico tuo e il rimborso arriva dopo che abbiamo ricevuto e controllato il prodotto. Tutti i dettagli in <a href="shipping.html#returns">Spedizioni e resi</a>.'],
  ['Le foto sono dei prodotti reali?', 'Alcune scene sono ricostruzioni digitali che mostrano il prodotto in uso. Forma, colori e misure sono quelli del prodotto che ricevi, con piccole differenze possibili nei dettagli. Fiocchi, stoviglie e tovaglie non sono inclusi.']
];

/* ============================================================
   PEZZI COMUNI
   ============================================================ */
const PM_MANCA = `<script>function pmManca(i){if(!i||i.dataset.m)return;i.dataset.m=1;i.style.display='none';var d=document.createElement('div');d.className='manca';d.textContent=i.getAttribute('src')||'';i.parentNode.appendChild(d);}</script>`;
const TOPBAR = `<div class="topbar">Spedizione gratuita in tutta Italia</div>`;
const HEADER = `<header><div class="wrap testa-in"><a class="logo" href="index.html" aria-label="CuoriCotto, torna alla home"><img src="img/logo.png" alt="CuoriCotto" width="620" height="150"></a><nav><a href="index.html#menu">Il menù</a><a href="index.html#conto">Menù completo</a><a href="index.html#biglietto">Bigliettino</a><a href="contact.html">Contatti</a></nav></div></header>`;
const FOOTER = `<footer>
  <img class="pentola-pie" src="img/pentola.webp" alt="" width="860" height="661" loading="lazy">
  <div class="wrap">
    <a href="index.html">Home</a>
    <a href="terms.html">Termini di vendita</a>
    <a href="privacy.html">Privacy e cookie</a>
    <a href="shipping.html">Spedizioni e resi</a>
    <a href="contact.html">Contatti</a>
    <div class="ragione">CuoriCotto, ${C.email}<br>Prezzi in euro, IVA inclusa.</div>
    <div class="pagamenti"><span>Visa</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>Google Pay</span></div>
  </div>
</footer>`;
const ANALYTICS = `<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
<script defer src="https://pijamamania.it/ct.js" data-store="cuoricotto"></script>`;
const domande = l => l.map(([q, a]) => `    <details><summary>${q}</summary><p>${a}</p></details>`).join('\n');
const GOCCIA = 'M20 60C4 60 0 47 4 36 7 27 15 22 17 4c12 10 23 20 21 38-1 12-8 18-18 18Z';
const fiammella = on => `<svg class="${on ? '' : 'off'}" viewBox="0 0 40 60" aria-hidden="true"><path d="${GOCCIA}" fill="#FF8A1F"/><path d="M20 58c-8 0-10-9-5-16 3-4 5-6 6-12 6 6 9 12 8 18-1 7-4 10-9 10Z" fill="#FFE27A"/></svg>`;
const cottura = id => { const [n, nome] = COTTURA[id] || [2, 'Cotto a puntino']; return `<div class="cottura"><span role="img" aria-label="Cottura ${n} su 3" style="display:flex;gap:3px">${[1, 2, 3].map(i => fiammella(i <= n)).join('')}</span>${nome}</div>`; };

function head({ titolo, meta, url, tipo, prezzo, foto }) {
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titolo)}</title>
<meta name="description" content="${esc(meta)}">
<meta name="theme-color" content="#FF7A6B">
<link rel="canonical" href="${url}">
<link rel="icon" href="img/favicon.png">
<link rel="apple-touch-icon" href="img/favicon.png">
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="CuoriCotto">
<meta property="og:locale" content="it_IT">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:image" content="${SITO}/${foto || 'img/anteprima.jpg'}">
${prezzo ? `<meta property="product:price:amount" content="${(prezzo / 100).toFixed(2)}">
<meta property="product:price:currency" content="EUR">
` : ''}<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="fonts/bagel-fat-one-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="stile.css">
<script src="meta.js"></script>
${PM_MANCA}
</head>`;
}

/* ---------- pagina prodotto ---------- */
function paginaProdotto(id) {
  const p = C.prodotti[id], t = Object.assign({}, T[id], MOD[id] || {});
  const altri = C.visibili.filter(x => x !== id);
  return `${head({ titolo: t.titolo, meta: t.meta, url: `${SITO}/${p.pagina.replace('.html', '')}`, tipo: 'product', prezzo: p.prezzo, foto: p.foto[0] })}
<body data-prodotto="${id}" class="ha-sticky">
${TOPBAR}
${HEADER}
<main>
<div class="wrap">
  <section class="hero">
    <div class="gallery">
      <div class="shot principale" id="principale"><img id="fotoMain" src="${p.foto[0]}" alt="${esc(p.nome)}" onerror="pmManca(this)"></div>
      <div class="dots" id="dots"></div>
      <div class="thumbs" id="thumbs"></div>
    </div>
    <div class="info">
      <h1>${esc(p.nome)}</h1>
      ${cottura(id)}
      <div class="prezzo-top">${barr(p)}${fmt(p.prezzo)}<small>spedizione gratuita</small></div>
      <p>${t.sub}</p>
      <ul class="punti" style="margin-top:14px">
        ${t.chips.map(c => `<li>${c}</li>`).join('\n        ')}
      </ul>
      <div class="etichetta">Quante porzioni?</div>
      <div class="offerte" id="offerte"></div>
      <div id="pezzi"></div>
      <button class="cta" id="compra" type="button">Aggiungi al carrello</button>
      <div class="pagamenti"><span>Visa</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>Google Pay</span></div>
      <div class="info-acc">
        <details><summary>Spedizione gratuita e tracciata</summary><p>${FAQ_COMUNI[1][1]}</p></details>
        <details><summary>Reso entro 14 giorni</summary><p>${FAQ_COMUNI[2][1]}</p></details>
      </div>
    </div>
  </section>
</div>
<div class="bordo"></div>
<section class="storie">
  <div class="wrap">
${t.blocchi.map(([img, pos, h, testo]) => `    <div class="storia"><div class="foto"><img src="${img}" style="object-position:${pos}" alt="${esc(h)}" loading="lazy" onerror="pmManca(this)"></div><div><h2>${h}</h2><p>${testo}</p></div></div>`).join('\n')}
  </div>
</section>
<section class="scheda">
  <div class="wrap">
    <h2>Ingredienti</h2>
    <dl>
${t.scheda.map(([a, b]) => `      <dt>${a}</dt><dd>${b}</dd>`).join('\n')}
    </dl>
    <p class="avviso">${t.avviso}</p>
  </div>
</section>
<section class="altre">
  <div class="wrap">
    <h2>Ci sta bene anche</h2>
    <div class="due">
${altri.map(x => { const q = C.prodotti[x]; return `      <a href="${q.pagina}"><img src="${q.foto[0]}" alt="" loading="lazy"><span><b>${esc(q.nome)}</b>${fmt(q.prezzo)}, e con due regali hai -${S2}% su tutto</span></a>`; }).join('\n')}
    </div>
  </div>
</section>
</main>
<section class="domande">
  <div class="wrap">
    <h2>Domande frequenti</h2>
${domande([...t.faq, ...FAQ_COMUNI])}
  </div>
</section>
${FOOTER}
<div class="sticky" id="sticky">
  <div class="p" id="prezzoSticky">${fmt(p.prezzo)}<small>1 ${p.unita[0]}</small></div>
  <button class="cta" id="compra2" type="button">Aggiungi al carrello</button>
</div>
<script src="catalogo.js"></script>
<script src="carrello.js"></script>
<script src="pagina-prodotto.js"></script>
<script>mdTrack('ViewContent', { content_ids: ['${id}'], content_type: 'product', content_name: ${JSON.stringify(p.nome)}, value: ${(p.prezzo / 100).toFixed(2)}, currency: 'EUR' });</script>
${ANALYTICS}
</body>
</html>
`;
}

/* ---------- homepage ---------- */
function homepage() {
  const fuoco = `<svg viewBox="0 0 40 60" aria-hidden="true"><defs><linearGradient id="fu" x2="0" y2="1"><stop offset="0" stop-color="#FF5A1F"/><stop offset=".55" stop-color="#FFB01F"/><stop offset="1" stop-color="#FFF0A8"/></linearGradient></defs><path d="${GOCCIA}" fill="url(#fu)"/></svg>`;
  const portate = C.visibili.map(id => { const p = C.prodotti[id], t = Object.assign({}, T[id], MOD[id] || {}); return `
    <article class="portata">
      <a class="teglia" href="${p.pagina}" tabindex="-1" aria-hidden="true"><img class="g" src="${p.foto[0]}" alt="" loading="lazy" onerror="pmManca(this)"><img class="p" src="${p.foto[1]}" alt="" loading="lazy" onerror="pmManca(this)"></a>
      <div class="txt">
        <h3>${esc(p.nome)}</h3>
        <div class="voce"><span>una porzione</span><i></i><b>${barr(p)}${fmt(p.prezzo)}</b></div>
        <p>${t.sub}</p>
        ${cottura(id)}
        <a class="cta" href="${p.pagina}">Ordina il ${esc(p.unita[0])}</a>
      </div>
    </article>`; }).join('');
  const conto = C.totale(C.visibili.map(p => ({ p })));
  return `${head({ titolo: 'CuoriCotto | Regali di coppia per chi è cotto perso', meta: 'Quanto sei cotto? Gira la manopola e scopri il regalo giusto: mini museo delle vostre foto, cuscino per la passenger princess, bradipo che abbraccia. Spedizione gratuita.', url: SITO + '/', tipo: 'website' })}
<body>
${TOPBAR}
${HEADER}
<main>
<section class="cucina" id="cucina">
  <canvas id="vapore" aria-hidden="true"></canvas>
  <div class="wrap">
    <h1>Quanto sei cotto?</h1>
    <p class="sotto">Gira la manopola: ti diciamo noi cosa regalare.</p>
    <div class="fornello" id="fornello">
      <div class="fiamme">${fuoco.repeat(5)}</div>
      <img class="pentola" src="img/pentola.webp" width="860" height="661" alt="Due cuori innamorati in una pentola CuoriCotto" fetchpriority="high">
      <div class="fiamme davanti">${fuoco.repeat(3)}</div>
      <div class="griglia"></div>
    </div>
  </div>
  <div class="piano">
    <div class="wrap">
      <div class="manopola">
        <button type="button" class="tacca t0" aria-pressed="false">Al<br>dente</button>
        <button type="button" class="tacca t1" aria-pressed="true">Cotto a puntino</button>
        <button type="button" class="tacca t2" aria-pressed="false">Stra-<br>cotto</button>
        <div id="gira" role="slider" tabindex="0" aria-label="Quanto sei cotto" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"></div>
      </div>
      <a class="verdetto" id="verdetto" href="#menu" aria-live="polite"></a>
    </div>
  </div>
</section>

<section class="tovaglia" id="menu">
  <div class="wrap">
    <div class="carta">
      <h2>${STAGIONE.titolo}</h2>
      <p>${STAGIONE.testo}</p>${portate}
    </div>
  </div>
</section>

<section class="conto" id="conto">
  <div class="wrap">
    <div>
      <h2>Menù completo</h2>
      <p>Indeciso? Prendili tutti e ${C.visibili.length === 3 ? 'tre' : C.visibili.length}. Lo sconto arriva da solo, senza codici, e hai già coperto anniversario e compleanno.</p>
      <p>Funziona anche a pezzi: due regali a scelta -${S2}%, tre o più -${S3}%.</p>
    </div>
    <div class="scontrino">
      <h3>Il conto</h3>
${conto.righe.map(r => `      <div><span>${esc(r.breve)}</span><span>${fmt(r.prezzo)}</span></div>`).join('\n')}
      <div class="sc"><span>Sconto menù -${conto.pct}%</span><span>− ${fmt(conto.sconto)}</span></div>
      <div><span>Spedizione</span><span>Gratis</span></div>
      <div class="tot"><span>Totale</span><span>${fmt(conto.importo)}</span></div>
      <button class="cta" id="tutto" type="button">Ordina il menù completo</button>
    </div>
  </div>
</section>

<section class="biglietto" id="biglietto">
  <div class="wrap">
    <div>
      <h2>Il bigliettino lo offre la casa</h2>
      <p>Scegli una frase o scrivi la tua, poi scaricalo. Lo mandi in chat, lo stampi o lo infili nel regalo.</p>
      <div class="frasi" id="frasi"></div>
      <label class="libera">Oppure con parole tue<textarea id="mia" maxlength="110" rows="2" placeholder="Scrivi qui"></textarea></label>
      <div class="nomi"><label>Per<input id="per" maxlength="24" autocomplete="off"></label><label>Da<input id="da" maxlength="24" autocomplete="off"></label></div>
      <button class="cta" id="scarica" type="button">Scarica il bigliettino</button>
    </div>
    <canvas id="carta" width="1080" height="1350" role="img" aria-label="Anteprima del bigliettino"></canvas>
  </div>
</section>
</main>

<section class="domande">
  <div class="wrap">
    <h2>Domande frequenti</h2>
${domande(FAQ_COMUNI)}
  </div>
</section>
${FOOTER}
<script src="catalogo.js"></script>
<script src="carrello.js"></script>
<script src="cucina.js"></script>
<script src="biglietto.js"></script>
${ANALYTICS}
</body>
</html>
`;
}

/* ---------- scrive i file ---------- */
const scritti = [];
for (const id of C.ordine) {
  const f = C.prodotti[id].pagina;
  fs.writeFileSync(path.join(RADICE, f), paginaProdotto(id));
  scritti.push(f);
}
fs.writeFileSync(path.join(RADICE, 'index.html'), homepage());
scritti.push('index.html');
console.log('Pagine generate:\n  ' + scritti.join('\n  '));
/* vercel.json: prodotti visibili raggiungibili, quelli nascosti rimandano alla home
   (il file resta, pronto da riattivare). Tutto il resto del file non si tocca. */
{
  const vjF = path.join(RADICE, 'vercel.json');
  const vj = JSON.parse(fs.readFileSync(vjF, 'utf8'));
  const sorg = new Set(C.ordine.flatMap(id => { const f = C.prodotti[id].pagina; return ['/' + f, '/' + f.replace('.html', '')]; }));
  if (vj.rewrites) vj.rewrites = C.visibili.map(id => ({ source: '/' + C.prodotti[id].pagina.replace('.html', ''), destination: '/' + C.prodotti[id].pagina }))
    .concat(vj.rewrites.filter(r => !sorg.has(r.source)));
  const altri = (vj.redirects || []).filter(r => !(sorg.has(r.source) && r.destination === '/'));
  const nasc = C.ordine.filter(id => C.prodotti[id].nascosto).flatMap(id => { const f = C.prodotti[id].pagina; return ['/' + f, '/' + f.replace('.html', '')]; })
    .map(source => ({ source, destination: '/', permanent: false }));
  if (altri.length || nasc.length) vj.redirects = altri.concat(nasc); else delete vj.redirects;
  fs.writeFileSync(vjF, JSON.stringify(vj, null, 2) + '\n');
}

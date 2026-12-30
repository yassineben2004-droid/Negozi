#!/usr/bin/env node
/* Genera la homepage (index.html) e le pagine prodotto da
   catalogo.js (prezzi, foto) + i testi qui sotto.
   Uso:  node strumenti/genera-pagine.js  */

const fs = require('fs');
const path = require('path');
const C = require('../catalogo.js');

const RADICE = path.join(__dirname, '..');
const SITO = 'https://trucchina-store.vercel.app';   // quando c'è il dominio: cambialo qui e in api/conferma-ordine.js
const fmt = C.fmt;
const barr = p => p.prezzoPrima > p.prezzo ? `<s class="barrato">${fmt(p.prezzoPrima)}</s>` : '';
// testi cambiati dalla dashboard Centrale (sovrascrivono quelli qui sotto)
const MOD = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'testi-modificati.json'), 'utf8')); } catch (e) { return {}; } })();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
const S2 = C.sconti[2], S3 = C.sconti[3];


/* ============================================================
   TESTI DELLE PAGINE PRODOTTO
   blocchi: [foto o video, posizione, titolo, testo]
   ============================================================ */
const T = {
  timbro: {
    titolo: 'Timbro Eyeliner a doppia punta | Trucchina',
    meta: 'Una punta per l\'occhio destro, una per il sinistro: appoggi, premi e la codina è fatta. Nero o marrone. Spedizione gratuita in Italia.',
    breve: 'Una punta per occhio: appoggi, premi e la codina è fatta.',
    sub: 'Una punta per l\'occhio destro, una per il sinistro. La appoggi all\'angolo esterno, premi un attimo e la codina è già lì.',
    chips: ['Due punte sagomate, una per lato', 'Stessa forma su entrambi gli occhi', 'Inchiostro già dentro, niente pennelli', 'Si piega a V e sta in borsa'],
    blocchi: [
      ['img/timbro.mp4', '50% 40%', 'Appoggi e premi', 'Tira appena la pelle verso la tempia, allinea la punta all\'angolo esterno dell\'occhio e premi per un secondo. Poi unisci la codina alle ciglia, se vuoi la riga intera.'],
      ['img/lui.jpg', '50% 40%', '«Già pronta?»', 'Le due codine escono dalla stessa forma, quindi non passi la serata a pareggiarle. Se la prima viene storta, un cotton fioc con lo struccante e la rifai.']
    ],
    scheda: [['Nella confezione', '1 timbro con due punte e due tappi'], ['Punte', '1 per l\'occhio destro, 1 per il sinistro'], ['Contenuto', '1,05 ml per punta'], ['Colori', 'Nero o marrone'], ['Per togliere', 'Il tuo solito struccante occhi']],
    avviso: '<b>Prima di usarlo:</b> prova una goccia sul polso e aspetta 24 ore. Solo uso esterno: non applicarlo dentro l\'occhio o sulla rima interna, né su pelle irritata. Se brucia o arrossa, togli tutto e smetti di usarlo. Non prestarlo, chiudi bene i tappi e tienilo lontano dai bambini. Ingredienti e scadenza sono sulla confezione: leggili prima dell\'uso se hai allergie.',
    faq: [
      ['Non ho mai messo l\'eyeliner, ci riesco?', 'È più semplice che disegnare la codina a mano, ma il primo timbro va provato. Fallo sul dorso della mano per capire quanto premere.'],
      ['Va bene per ogni occhio?', 'La forma della codina è fissa. Puoi cambiarne l\'inclinazione ruotando un po\' la punta. Con palpebre molto incappucciate può vedersi meno a occhio aperto.'],
      ['Nero o marrone?', 'Il nero si nota di più, il marrone è più morbido. Se prendi 2 timbri puoi scegliere un colore diverso per ognuno.']
    ]
  }
};

/* stesse domande su tutte le pagine */
const FAQ_COMUNI = [
  ['Come funzionano gli sconti?', `Con 2 timbri hai -${S2}%, con 3 o più -${S3}% su tutto, anche con colori diversi. Si applica da solo, senza codici.`],
  ['Quanto ci vorrà per il mio pacco?', "Prepariamo l'ordine in 1-2 giorni lavorativi, poi il pacco arriva in genere in 7-12 giorni lavorativi. Sono tempi indicativi. Appena parte ricevi il codice di tracciamento via email."],
  ['Resi e rimborsi', 'Hai 14 giorni dalla consegna per restituire il timbro non usato e nella sua confezione. Le spese di restituzione sono a carico tuo e il rimborso arriva dopo che lo abbiamo ricevuto e controllato. Per igiene non possiamo riprendere un cosmetico sigillato che hai aperto, a meno che sia difettoso. Tutti i dettagli in <a href="shipping.html#returns">Spedizioni e resi</a>.']
];

/* ============================================================
   PEZZI COMUNI
   ============================================================ */
const PM_MANCA = `<script>function pmManca(i){if(!i||i.dataset.m)return;i.dataset.m=1;i.style.display='none';var d=document.createElement('div');d.className='manca';d.textContent=i.getAttribute('src')||'';i.parentNode.appendChild(d);}</script>`;
const TOPBAR = `<div class="topbar">Spedizione gratuita in tutta Italia</div>`;
const HEADER = `<header><div class="wrap testa-in"><a class="logo" href="index.html" aria-label="Trucchina, torna alla home"><img src="img/logo.png" alt="Trucchina, cucina furba" width="620" height="180"></a><nav><a href="timbro-eyeliner.html">Il timbro</a><a href="contact.html">Contatti</a></nav></div></header>`;
const PAGA = `<div class="pagamenti"><span>Visa</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>Google Pay</span></div>`;
const FOOTER = `<footer>
  <div class="wrap">
    <a href="index.html">Home</a>
    <a href="terms.html">Termini di vendita</a>
    <a href="privacy.html">Privacy e cookie</a>
    <a href="shipping.html">Spedizioni e resi</a>
    <a href="contact.html">Contatti</a>
    <div class="ragione">Trucchina, ${C.email}<br>Prezzi in euro, IVA inclusa.</div>
    ${PAGA}
  </div>
</footer>`;
const ANALYTICS = `<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
<script defer src="https://pijamamania.it/ct.js" data-store="trucchina"></script>`;
const domande = l => l.map(([q, a]) => `    <details><summary>${q}</summary><p>${a}</p></details>`).join('\n');
const media = (src, pos, alt) => /\.mp4$/.test(src)
  ? `<video src="${src}" poster="${src.replace('.mp4', '-poster.jpg')}" style="object-position:${pos}" autoplay muted loop playsinline preload="metadata" aria-label="${esc(alt)}"></video>`
  : `<img src="${src}" style="object-position:${pos}" alt="${esc(alt)}" loading="lazy" onerror="pmManca(this)">`;
const testi = id => Object.assign({}, T[id], MOD[id] || {});

function head({ titolo, meta, url, tipo, prezzo, foto }) {
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titolo)}</title>
<meta name="description" content="${esc(meta)}">
<meta name="theme-color" content="#FFFFFF">
<link rel="canonical" href="${url}">
<link rel="icon" href="img/favicon.png">
<link rel="apple-touch-icon" href="img/favicon.png">
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="Trucchina">
<meta property="og:locale" content="it_IT">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:image" content="${SITO}/${foto || 'img/timbro-1.jpg'}">
${prezzo ? `<meta property="product:price:amount" content="${(prezzo / 100).toFixed(2)}">
<meta property="product:price:currency" content="EUR">
` : ''}<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="fonts/outfit-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="stile.css">
<script src="meta.js"></script>
${PM_MANCA}
</head>`;
}

/* ---------- pagina prodotto ---------- */
function paginaProdotto(id) {
  const p = C.prodotti[id], t = testi(id);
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
      <div class="prezzo-top">${barr(p)}${fmt(p.prezzo)}<small>spedizione gratuita</small></div>
      <p>${t.sub}</p>
      <ul class="punti">
        ${t.chips.map(c => `<li>${c}</li>`).join('\n        ')}
      </ul>
      <div class="etichetta">Quanti ne vuoi</div>
      <div class="offerte" id="offerte"></div>
      <div id="pezzi"></div>
      <button class="cta" id="compra" type="button">Aggiungi al carrello</button>
      ${PAGA}
      <div class="info-acc">
        <details><summary>Spedizione gratuita e tracciata</summary><p>${FAQ_COMUNI[1][1]}</p></details>
        <details><summary>Reso entro 14 giorni</summary><p>${FAQ_COMUNI.at(-1)[1]}</p></details>
      </div>
    </div>
  </section>
</div>
<section class="storie">
  <div class="wrap">
${t.blocchi.map(([src, pos, h, testo]) => `    <div class="storia"><div class="foto">${media(src, pos, h)}</div><div><h2>${h}</h2><p>${testo}</p></div></div>`).join('\n')}
  </div>
</section>
<section class="scheda">
  <div class="wrap">
    <h2>In breve</h2>
    <dl>
${t.scheda.map(([a, b]) => `      <dt>${a}</dt><dd>${b}</dd>`).join('\n')}
    </dl>
    <p class="avviso">${t.avviso}</p>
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
  const id = C.visibili[0], p = C.prodotti[id], t = testi(id);
  const due = C.totale([{ p: id }, { p: id }]);
  return `${head({ titolo: 'Trucchina | L\'eyeliner si timbra', meta: t.meta, url: SITO + '/', tipo: 'website' })}
<body>
${TOPBAR}
${HEADER}
<main>
<section class="apre">
  <div class="testo">
    <h1>L'eyeliner si timbra</h1>
    <p>Una punta per l'occhio destro, una per il sinistro. Appoggi, premi, esci.</p>
    <div class="riga"><a class="cta" href="${p.pagina}">Prendi il timbro</a><span class="prezzo">${barr(p)}${fmt(p.prezzo)}</span></div>
  </div>
  <div class="video"><video src="img/timbro.mp4" poster="img/timbro-poster.jpg" autoplay muted loop playsinline aria-label="Il timbro appoggiato all'angolo dell'occhio lascia la codina di eyeliner"></video></div>
</section>

<section class="prova">
  <div class="wrap">
    <h2>Prova a timbrare</h2>
    <p id="stato" aria-live="polite">Tocca il foglio. Una punta fa la destra, l'altra la sinistra.</p>
    <div class="foglio" id="foglio" role="button" tabindex="0" aria-label="Foglio di prova: tocca per timbrare"></div>
    <div class="tinte"><button type="button" class="tinta on" data-c="#0B0B0B"><i style="background:#0B0B0B"></i>Nero</button><button type="button" class="tinta" data-c="#6B3F24"><i style="background:#6B3F24"></i>Marrone</button><button type="button" class="pulisci" id="pulisci">Strucca tutto</button></div>
  </div>
</section>

<section class="come">
  <div class="wrap">
    <img src="img/apre.jpg" width="752" height="940" alt="Ragazza in accappatoio con il timbro eyeliner in mano" loading="lazy">
    <div>
      <h2>Tre mosse davanti allo specchio</h2>
      <ol>
        <li><b>Scegli la punta</b>Ogni lato del timbro è fatto per un occhio.</li>
        <li><b>Appoggia all'angolo</b>Tira appena la pelle verso la tempia.</li>
        <li><b>Premi un secondo</b>Stacca, passa all'altro occhio e hai finito.</li>
      </ol>
    </div>
  </div>
</section>

<section class="due">
  <div class="wrap">
    <div><h2>Uno nero, uno marrone</h2><p>Oppure uno per te e uno per l'amica che ti ruba sempre i trucchi. Con 2 timbri lo sconto è del ${S2}%, con 3 del ${S3}%.</p></div>
    <div class="conto"><span>2 timbri</span><strong>${fmt(due.importo)}</strong><small>invece di ${fmt(due.pieno)} presi uno alla volta, spedizione gratuita</small><button class="cta" id="coppia" type="button">Aggiungi la coppia</button></div>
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
<script src="catalogo.js"></script>
<script src="carrello.js"></script>
<script src="timbra.js"></script>
<script>document.getElementById('coppia').onclick = function () { Carrello.aggiungi([{ p: '${id}', colore: 'nero' }, { p: '${id}', colore: 'marrone' }]); Carrello.apri(); };</script>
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

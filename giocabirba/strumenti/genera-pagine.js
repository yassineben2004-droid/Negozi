#!/usr/bin/env node
/* Genera la homepage (index.html) e le pagine prodotto da
   catalogo.js (prezzi, foto) + i testi qui sotto.
   Uso:  node strumenti/genera-pagine.js  */

const fs = require('fs');
const path = require('path');
const C = require('../catalogo.js');

const RADICE = path.join(__dirname, '..');
const SITO = 'https://giocabirba-store.vercel.app';   // quando c'è il dominio: cambialo qui e in api/conferma-ordine.js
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
  "volante": {
    "titolo": "Volante Speed Racing, il gioco di guida senza schermo | GiocaBirba",
    "meta": "Si gira il volante, la strada scorre e la macchinina schiva le altre. Niente app, niente internet. Dai 4 anni. Spedizione gratuita in Italia.",
    "sub": "Una pista che scorre dentro un cruscotto tutto suo: il bambino gira il volante, la macchina rossa si sposta e bisogna schivare le altre. Se le tocca, la pista si illumina e si riparte.",
    "chips": [
      "La strada scorre davvero e la macchinina segue il volante",
      "Suoni, luci e pulsanti da vero cruscotto",
      "Quattro ventose sotto, così sta fermo sul tavolo",
      "Niente app, niente internet, niente account"
    ],
    "blocchi": [
      ["img/primopiano.mp4", "", "Gira, schiva, riparti", "Le regole si capiscono in tre secondi: resta in strada e non toccare le altre macchine. Poi arriva la parte difficile, cioè passare il volante a qualcun altro."],
      ["img/gb-4.jpg", "50% 45%", "Il pranzo dura quanto deve durare", "Al ristorante, dai nonni, nelle giornate di pioggia. Lo appoggi sul tavolo e i bambini hanno qualcosa da fare con le mani."],
      ["img/gb-6.jpg", "50% 60%", "Si gioca meglio in due", "Uno guida, l'altro conta le macchine superate. Al primo urto si cambia. È un modo semplice per allenarsi ad aspettare il proprio turno."]
    ],
    "scheda": [
      ["Età", "Dai 4 anni"],
      ["Misure", "43 × 22 × 13 cm"],
      ["Alimentazione", "Pile AA, non incluse"],
      ["Colore", "Verde acqua, con volante giallo"],
      ["Nella scatola", "1 volante Speed Racing"]
    ],
    "avviso": "<b>Attenzione:</b> non adatto a bambini di età inferiore a 36 mesi. In auto usalo solo con il bambino allacciato al seggiolino.",
    "faq": [
      ["Da che età si può usare?", "Dai 4 anni in su. Non è adatto a bambini sotto i 36 mesi."],
      ["Serve il telefono o internet?", "No. Si accende, si gira il volante e si gioca. Non c'è nessuna app da scaricare."],
      ["Le pile sono incluse?", "No, funziona con pile AA che trovi in qualsiasi supermercato. Se è un regalo, mettile nel pacchetto: ti ringrazieranno."],
      ["Si può usare in auto?", "Sì, appoggiato sulle gambe e con il bambino allacciato al seggiolino. È lungo 43 cm, quindi controlla di avere spazio sul sedile."],
      ["Le foto sono del prodotto reale?", "Alcune scene nelle foto e nei video sono ricostruzioni digitali che mostrano come si gioca. Forma, colori e misure sono quelli del volante che ricevi, con piccole differenze possibili nei dettagli."]
    ]
  }
};

/* stesse domande su tutte le pagine */
const FAQ_COMUNI = [
  ['Come funzionano gli sconti?', `Più giochi metti nel carrello, meno paghi: 2 giochi -${S2}%, 3 o più -${S3}% su tutto. Si applica da solo, senza codici.`],
  ['Quanto ci vorrà per il mio pacco?', "Prepariamo l'ordine in 1-2 giorni, poi il pacco parte dal magazzino del nostro fornitore: in genere arriva tra 2 e 7 settimane dall'ordine. Ricevi il codice di tracciamento via email appena parte."],
  ['Resi e rimborsi', 'Puoi restituire il tuo ordine entro 14 giorni dalla consegna. Le spese di restituzione sono a carico tuo e il rimborso arriva dopo che abbiamo ricevuto e controllato il gioco. Tutti i dettagli in <a href="shipping.html#returns">Spedizioni e resi</a>.']
];

/* ============================================================
   PEZZI COMUNI
   ============================================================ */
const PM_MANCA = `<script>function pmManca(i){if(!i||i.dataset.m)return;i.dataset.m=1;i.style.display='none';var d=document.createElement('div');d.className='manca';d.textContent=i.getAttribute('src')||'';i.parentNode.appendChild(d);}</script>`;
const TOPBAR = `<div class="topbar">Spedizione gratuita in tutta Italia</div>`;
const HEADER = `<header><div class="wrap testa-in"><a class="logo" href="index.html" aria-label="GiocaBirba, torna alla home"><img src="img/logo.png" alt="GiocaBirba" width="560" height="616"></a><nav><a href="index.html#giochi">I giochi</a><a href="index.html#missione">La missione</a><a href="contact.html">Contatti</a></nav></div></header>`;
const FOOTER = `<footer>
  <img class="volpe-pie" src="img/volpe.png" alt="" width="620" height="490" loading="lazy">
  <div class="wrap">
    <a href="index.html">Home</a>
    <a href="https://www.instagram.com/giocabirba/">Instagram</a>
    <a href="terms.html">Termini di vendita</a>
    <a href="privacy.html">Privacy e cookie</a>
    <a href="shipping.html">Spedizioni e resi</a>
    <a href="contact.html">Contatti</a>
    <div class="ragione">GiocaBirba, ${C.email}<br>Prezzi in euro, IVA inclusa.</div>
    <div class="pagamenti"><span>Visa</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>Google Pay</span></div>
  </div>
</footer>`;
const ANALYTICS = `<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
<script defer src="https://pijamamania.it/ct.js" data-store="giocabirba"></script>`;
/* i video partono solo quando si vedono e se il telefono non chiede meno animazioni */
const VIDEO = `<script>(function(){var f=matchMedia('(prefers-reduced-motion:reduce)').matches;document.querySelectorAll('video').forEach(function(v){if(f){v.controls=true;return}new IntersectionObserver(function(e){e[0].isIntersecting?v.play().catch(function(){}):v.pause()},{threshold:.3}).observe(v)})})();</script>`;
const media = (src, pos, alt) => /\.mp4$/.test(src)
  ? `<video src="${src}" poster="img/gb-${/primo/.test(src) ? 1 : 2}.jpg" muted loop playsinline preload="metadata" aria-label="${esc(alt)}"></video>`
  : `<img src="${src}"${pos ? ` style="object-position:${pos}"` : ''} alt="${esc(alt)}" loading="lazy" onerror="pmManca(this)">`;
const domande = l => l.map(([q, a]) => `    <details><summary>${q}</summary><p>${a}</p></details>`).join('\n');

function head({ titolo, meta, url, tipo, prezzo }) {
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titolo)}</title>
<meta name="description" content="${esc(meta)}">
<meta name="theme-color" content="#FFC91F">
<link rel="canonical" href="${url}">
<link rel="icon" href="img/favicon.png">
<link rel="apple-touch-icon" href="img/favicon.png">
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="GiocaBirba">
<meta property="og:locale" content="it_IT">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:image" content="${SITO}/img/anteprima.jpg">
${prezzo ? `<meta property="product:price:amount" content="${(prezzo / 100).toFixed(2)}">
<meta property="product:price:currency" content="EUR">
` : ''}<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="fonts/titan-one-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="stile.css">
<script src="meta.js"></script>
${PM_MANCA}
</head>`;
}

/* ---------- pagina prodotto ---------- */
function paginaProdotto(id) {
  const p = C.prodotti[id], t = Object.assign({}, T[id], MOD[id] || {});
  return `${head({ titolo: t.titolo, meta: t.meta, url: `${SITO}/${p.pagina.replace('.html', '')}`, tipo: 'product', prezzo: p.prezzo })}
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
      <ul class="punti" style="margin-top:14px">
        ${t.chips.map(c => `<li>${c}</li>`).join('\n        ')}
      </ul>
      <div class="etichetta">Quanti ne vuoi?</div>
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
<div class="cordolo"></div>
<section class="storie">
  <div class="wrap">
${t.blocchi.map(([img, pos, h, testo]) => `    <div class="storia"><div class="foto">${media(img, pos, h)}</div><div><h2>${h}</h2><p>${testo}</p></div></div>`).join('\n')}
  </div>
</section>
<section class="scheda">
  <div class="wrap">
    <h2>Le cose da sapere</h2>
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
${VIDEO}
${ANALYTICS}
</body>
</html>
`;
}

/* ---------- homepage ---------- */
const RUOTA = `<svg id="ruota" viewBox="0 0 200 200" tabindex="0" role="slider" aria-label="Volante: usa le frecce sinistra e destra" aria-valuemin="-80" aria-valuemax="80" aria-valuenow="0"><circle cx="100" cy="100" r="82" fill="#1DB5B0" fill-opacity=".01" stroke="#FFC91F" stroke-width="32"/><path d="M22 96h50M128 96h50M100 128v50" stroke="#FFC91F" stroke-width="27"/><path d="M42 60a70 70 0 0 1 48-32" stroke="#FFE68A" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="100" cy="100" r="40" fill="#FFC91F"/><circle cx="100" cy="100" r="29" fill="#FF8B3D"/><path d="M84 92a18 18 0 0 1 12-9" stroke="#FFC79B" stroke-width="6" stroke-linecap="round" fill="none"/></svg>`;
const IC = {
  mani: `<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="40" fill="#FFC91F"/><circle cx="40" cy="40" r="20" fill="none" stroke="#3B2117" stroke-width="8"/><path d="M20 40h12M48 40h12M40 48v12" stroke="#3B2117" stroke-width="7"/></svg>`,
  turno: `<svg viewBox="0 0 80 80" aria-hidden="true"><rect width="80" height="80" rx="22" fill="#FF8B3D"/><path d="M20 34a21 21 0 0 1 38-6M60 46a21 21 0 0 1-38 6" fill="none" stroke="#3B2117" stroke-width="8" stroke-linecap="round"/><path d="M62 14v18H44zM18 66V48h18z" fill="#3B2117"/></svg>`,
  storia: `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 0l12 12 17-1-1 17 12 12-12 12 1 17-17-1-12 12-12-12-17 1 1-17L0 40l12-12-1-17 17 1z" fill="#fff"/><path d="M22 46l5-13h26l5 13v10H22z" fill="#E8322B"/><path d="M30 38h20l2 7H28z" fill="#EAF8F7"/><circle cx="30" cy="56" r="6" fill="#3B2117"/><circle cx="50" cy="56" r="6" fill="#3B2117"/></svg>`,
  insieme: `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 4L78 72H2z" fill="#9FE3DF" stroke="#9FE3DF" stroke-width="6" stroke-linejoin="round"/><circle cx="29" cy="50" r="9" fill="#3B2117"/><circle cx="51" cy="50" r="9" fill="#3B2117"/><path d="M16 70c0-15 26-15 26 0M38 70c0-15 26-15 26 0" fill="#3B2117"/></svg>`
};
function homepage() {
  const id = C.visibili[0], p = C.prodotti[id], t = Object.assign({}, T[id], MOD[id] || {});
  const scene = [
    ['img/gb-4.jpg', 'Al ristorante, tra il primo e il secondo'],
    ['img/gb-6.jpg', 'Dal nonno, che poi non lo molla più'],
    ['img/gb-3.jpg', 'In viaggio, quando mancano ancora tre ore'],
    ['img/gb-5.jpg', 'Al compleanno, appena strappata la carta'],
    ['img/gb-8.jpg', 'Di notte, quando i bambini dormono']
  ];
  return `${head({ titolo: 'GiocaBirba | Giochi per bambini lontano dagli schermi', meta: 'Giochi da toccare, girare e contendersi: scelti per tenere bambini e ragazzi lontano dagli schermi. Spedizione gratuita in tutta Italia.', url: SITO + '/', tipo: 'website' })}
<body>
${TOPBAR}
${HEADER}
<main>
<section class="apri">
  <div class="wrap">
    <div>
      <h1>Spegni lo schermo, accendi la birba</h1>
      <p>Scegliamo giochi da toccare, girare e contendersi. Quelli che fanno dimenticare il tablet sul divano.</p>
      <a class="cta" href="#giochi">Scopri i giochi</a>
    </div>
    <div>
      <div class="gioco">
        <canvas id="pista" width="340" height="330" aria-hidden="true"></canvas>
        <span class="tasto sx"></span><span class="tasto dx"></span>
        <div class="posto">${RUOTA}</div>
      </div>
      <p class="gioco-msg" id="giocoMsg" aria-live="polite">Prendi il volante e gira: si gioca così.</p>
    </div>
  </div>
</section>
<div class="cordolo"></div>

<section class="vetrina" id="giochi">
  <div class="wrap">
    ${media('img/salotto.mp4', '', 'Un bambino gioca con il volante Speed Racing sul tavolino del salotto')}
    <div>
      <h2>${esc(p.nome)}</h2>
      <p>${t.sub}</p>
      <ul>
        ${t.chips.slice(0, 3).map(c => `<li>${c}</li>`).join('\n        ')}
        <li>Dai 4 anni in su</li>
      </ul>
      <div class="riga-prezzo"><b>${barr(p)}${fmt(p.prezzo)}</b><a class="cta" href="${p.pagina}">Guarda il volante</a></div>
    </div>
  </div>
</section>

<section class="missione" id="missione">
  <img class="volpe" src="img/volpe.png" alt="La volpe di GiocaBirba che fa l'occhiolino" width="620" height="490">
  <div class="wrap">
    <h2>La nostra missione</h2>
    <p class="lead">Gli schermi sono comodi, ma un bambino ha bisogno anche di mani occupate e di qualcuno con cui ridere. Per questo cerchiamo giochi per bambini e ragazzi che funzionano senza app, e li scegliamo guardando quattro cose.</p>
    <div class="abilita">
      <div>${IC.mani}<span><h3>Mani e occhi</h3>C'è qualcosa da girare, spingere, incastrare o mirare.</span></div>
      <div>${IC.turno}<span><h3>Il proprio turno</h3>Si aspetta, si passa, si perde e si riprova.</span></div>
      <div>${IC.storia}<span><h3>Fantasia</h3>Un tavolo diventa una pista, una scatola diventa un castello.</span></div>
      <div>${IC.insieme}<span><h3>Insieme</h3>Ci si gioca anche con fratelli, amici, genitori e nonni.</span></div>
    </div>
  </div>
</section>

<section class="scene">
  <div class="wrap">
    <h2>Dove si gioca</h2>
    <p>Ovunque ci sia un momento da riempire e un telefono da lasciare in tasca.</p>
  </div>
  <div class="nastro" tabindex="0" aria-label="Scene di gioco, scorri di lato">
${scene.map(([f, d]) => `    <figure><img src="${f}" alt="" loading="lazy" onerror="pmManca(this)"><figcaption>${d}</figcaption></figure>`).join('\n')}
  </div>
</section>
</main>

<section class="domande">
  <div class="wrap">
    <h2>Domande frequenti</h2>
${domande([...FAQ_COMUNI, ['Arriveranno altri giochi?', 'Sì. Partiamo dal volante e ne aggiungiamo altri poco alla volta, solo se passano le quattro prove della nostra missione. Seguici su <a href="https://www.instagram.com/giocabirba/">Instagram</a> per scoprirli.']])}
  </div>
</section>
${FOOTER}
<script src="catalogo.js"></script>
<script src="carrello.js"></script>
<script src="gioco.js"></script>
${VIDEO}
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

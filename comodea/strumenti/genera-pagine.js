#!/usr/bin/env node
/* Genera la homepage (index.html) e le pagine prodotto da
   catalogo.js (prezzi, foto) + i testi qui sotto.
   Uso:  node strumenti/genera-pagine.js  */

const fs = require('fs');
const path = require('path');
const C = require('../catalogo.js');

const RADICE = path.join(__dirname, '..');
const SITO = 'https://comodea-store.vercel.app';   // quando c'è il dominio: cambialo qui e in api/conferma-ordine.js
const fmt = C.fmt;
const barr = p => p.prezzoPrima > p.prezzo ? `<s class="barrato">${fmt(p.prezzoPrima)}</s>` : '';
// testi cambiati dalla dashboard Centrale (sovrascrivono quelli qui sotto)
const MOD = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'testi-modificati.json'), 'utf8')); } catch (e) { return {}; } })();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
const S2 = C.sconti[2];

/* ============================================================
   TESTI DELLE PAGINE PRODOTTO
   blocchi: [foto o video, posizione, titolo, testo]
   ============================================================ */
const T = {
  "sedia": {
    "titolo": "Sedia Comodea, la sedia bassa con ruote per pulire casa | Comodea",
    "meta": "Ti siedi, ti spingi con i piedi e arrivi a battiscopa, forno e ante basse senza inginocchiarti. Seduta imbottita, schienale e quattro ruote girevoli. Spedizione gratuita in Italia.",
    "sub": "Una sedia bassa con le ruote. Ti siedi, ti spingi con i piedi e fai battiscopa, forno e ante basse senza inginocchiarti.",
    "chips": [
      "Bassa: arrivi al pavimento da seduti",
      "Quattro ruote girevoli",
      "Schienale curvo",
      "Seduta imbottita"
    ],
    "blocchi": [
      ["img/spinta.mp4", "", "Scorre in ogni direzione", "Le quattro ruote girano su sé stesse: avanti, indietro, di lato. Finisci un pezzo di battiscopa e passi al prossimo senza alzarti."],
      ["img/forno.mp4", "50% 0", "Forno e ante basse all'altezza giusta", "Lavori da seduti, con la schiena appoggiata e le mani libere. Lo stesso vale per lavastoviglie, cassetti e mobiletto del bagno."],
      ["img/ante.mp4", "50% 30%", "Comoda anche quando non pulisci", "Per cercare una pentola in fondo al mobile, sistemare un cassetto basso o allacciare le scarpe ai bambini. Quando hai finito la spingi in un angolo."]
    ],
    "scheda": [
      ["Colore", "Bianco, con cuscino grigio"],
      ["Seduta", "Imbottita, con schienale curvo"],
      ["Ruote", "Quattro, girevoli a 360°"],
      ["Dove si usa", "In casa, su pavimenti piani"],
      ["Nella scatola", "1 sedia Comodea"]
    ],
    "avviso": "<b>Usala così:</b> da seduti e su un pavimento piano. Non salirci in piedi, non usarla vicino a scale o gradini e non lasciarla come gioco ai bambini.",
    "faq": [
      ["Che misure ha e quanto peso regge?", "Prima di ordinare scrivici a <a href=\"mailto:comodea@yassocorporation.site\">comodea@yassocorporation.site</a>: ti rispondiamo con misure e portata indicate dal produttore, così sai se è adatta a te."],
      ["Va bene sul mio pavimento?", "È pensata per pavimenti piani e lisci come piastrelle, graniglia, laminato e parquet. Tieni le ruote pulite, così non trascinano granelli. Su tappeti alti e fughe molto larghe scorre meno."],
      ["Posso usarla se ho mal di schiena?", "È una sedia, non un ausilio medico: ti evita di stare in ginocchio, ma non cura niente. Se hai un problema alla schiena o alle ginocchia, chiedi prima al tuo medico."],
      ["Le foto sono del prodotto reale?", "Le scene nelle foto e nei video sono ricostruzioni digitali che mostrano come si usa. Forma e colore sono quelli della sedia che ricevi, con piccole differenze possibili nei dettagli."]
    ]
  }
};

/* stesse domande su tutte le pagine */
const FAQ_COMUNI = [
  ['Quanto ci vorrà per il mio pacco?', "Prepariamo l'ordine in 1-2 giorni lavorativi, poi il pacco arriva in genere in 7-12 giorni lavorativi. Ricevi il codice di tracciamento via email appena parte."],
  ['Resi e rimborsi', 'Puoi restituire il tuo ordine entro 14 giorni dalla consegna. Le spese di restituzione sono a carico tuo e il rimborso arriva dopo che abbiamo ricevuto e controllato la sedia. Tutti i dettagli in <a href="shipping.html#returns">Spedizioni e resi</a>.'],
  ['Se ne prendo due?', `Il carrello toglie da solo il ${S2}% da tutto l'ordine, senza codici. Funziona anche se le compri per due case diverse.`]
];

/* ============================================================
   PEZZI COMUNI
   ============================================================ */
const PM_MANCA = `<script>function pmManca(i){if(!i||i.dataset.m)return;i.dataset.m=1;i.style.display='none';var d=document.createElement('div');d.className='manca';d.textContent=i.getAttribute('src')||'';i.parentNode.appendChild(d);}</script>`;
const TOPBAR = `<div class="topbar">Spedizione gratuita in tutta Italia</div>`;
const HEADER = `<header><div class="wrap testa-in"><a class="logo" href="index.html" aria-label="Comodea, torna alla home"><span class="marchio">Comodea</span></a><nav><a href="sedia-con-ruote.html">La sedia</a><a href="index.html#dove">Dove si usa</a><a href="contact.html">Contatti</a></nav></div></header>`;
const FOOTER = `<footer>
  <div class="wrap">
    <span class="marchio">Comodea</span>
    <p class="motto">La casa, senza fatica.</p>
    <div class="link-pie"><a href="index.html">Home</a><a href="https://www.instagram.com/comodea.it/">Instagram</a><a href="terms.html">Termini di vendita</a><a href="privacy.html">Privacy e cookie</a><a href="shipping.html">Spedizioni e resi</a><a href="contact.html">Contatti</a></div>
    <div class="ragione">Comodea, ${C.email}<br>Prezzi in euro, IVA inclusa.</div>
  </div>
</footer>`;
const ANALYTICS = `<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
<script defer src="https://pijamamania.it/ct.js" data-store="comodea"></script>`;
/* i video partono solo quando si vedono e se il telefono non chiede meno animazioni */
const VIDEO = `<script>(function(){var f=matchMedia('(prefers-reduced-motion:reduce)').matches;document.querySelectorAll('video').forEach(function(v){if(f){v.controls=true;return}new IntersectionObserver(function(e){e[0].isIntersecting?v.play().catch(function(){}):v.pause()},{threshold:.3}).observe(v)})})();</script>`;
const media = (src, pos, alt) => /\.mp4$/.test(src)
  ? `<video src="${src}"${pos ? ` style="object-position:${pos}"` : ''} poster="${src.replace('.mp4', '-poster.jpg')}" muted loop playsinline preload="metadata" aria-label="${esc(alt)}"></video>`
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
<meta name="theme-color" content="#FFFFFF">
<link rel="canonical" href="${url}">
<link rel="icon" href="img/favicon.png">
<link rel="apple-touch-icon" href="img/favicon.png">
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="Comodea">
<meta property="og:locale" content="it_IT">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:image" content="${SITO}/img/anteprima.jpg">
${prezzo ? `<meta property="product:price:amount" content="${(prezzo / 100).toFixed(2)}">
<meta property="product:price:currency" content="EUR">
` : ''}<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="fonts/grotesk-700.woff2" as="font" type="font/woff2" crossorigin>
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
      <div class="etichetta">Quantità</div>
      <div class="offerte" id="offerte"></div>
      <div id="pezzi"></div>
      <button class="cta" id="compra" type="button">Aggiungi al carrello</button>
      <div class="pagamenti"><span>Visa</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>Google Pay</span></div>
      <div class="info-acc">
        <details><summary>Quanto ci vorrà per il mio pacco?</summary><p>${FAQ_COMUNI[0][1]}</p></details>
        <details><summary>Reso entro 14 giorni</summary><p>${FAQ_COMUNI[1][1]}</p></details>
      </div>
    </div>
  </section>
</div>
<section class="storie">
  <div class="wrap">
${t.blocchi.map(([img, pos, h, testo]) => `    <div class="storia"><div class="foto">${media(img, pos, h)}</div><div><h2>${h}</h2><p>${testo}</p></div></div>`).join('\n')}
  </div>
</section>
<section class="scheda">
  <div class="wrap">
    <h2>Scheda prodotto</h2>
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
    <div>
${domande([...t.faq, ...FAQ_COMUNI])}
    </div>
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
function homepage() {
  const id = C.visibili[0], p = C.prodotti[id], t = Object.assign({}, T[id], MOD[id] || {});
  const dettagli = [
    ['det-schienale', 'Schienale curvo', 'Ti appoggi mentre lavori, invece di stare piegato in avanti.'],
    ['det-seduta', 'Seduta imbottita', 'Un cuscino grigio inserito nella scocca, a filo del bordo.'],
    ['det-ruota', 'Ruote girevoli', 'Quattro, a 360 gradi. Ti sposti spingendo con i piedi.']
  ];
  const posti = [
    ['img/ante.jpg', 'Cucina', 'Ante, cassetti e zoccolo del mobile.'],
    ['img/forno.jpg', 'Forno', 'Il vetro davanti a te, non sotto di te.'],
    ['img/scivola.jpg', 'Pavimento', 'Macchie e angoli, passando da uno all\'altro.']
  ];
  return `${head({ titolo: 'Comodea | La casa, senza fatica', meta: t.meta, url: SITO + '/', tipo: 'website' })}
<body>
${TOPBAR}
${HEADER}
<main>
<section class="apri">
  <div class="apri-testo">
    <h1>Pulire casa, da seduti.</h1>
    <p>Una sedia bassa con le ruote per arrivare a battiscopa, forno e ante basse senza inginocchiarti.</p>
    <div class="riga-prezzo"><a class="cta" href="${p.pagina}">Acquista la sedia</a><b>${barr(p)}${fmt(p.prezzo)}</b></div>
  </div>
  <img class="apri-foto" src="img/corridoio.jpg" alt="Una donna pulisce il battiscopa in ginocchio, l'altra lo fa seduta sulla sedia Comodea" width="752" height="1003">
</section>

<section class="oggetto" id="sedia">
  <div class="wrap">
    <a class="foto" href="${p.pagina}"><img src="img/sedia-1.jpg" alt="Sedia Comodea bianca con cuscino grigio e quattro ruote" width="752" height="1003" loading="lazy" onerror="pmManca(this)"></a>
    <div>
      <h2>${esc(p.nome)}</h2>
      <div class="dettagli">
${dettagli.map(([f, h, d]) => `        <div><img src="img/${f}.jpg" alt="" width="380" height="380" loading="lazy" onerror="pmManca(this)"><div><h3>${h}</h3><p>${d}</p></div></div>`).join('\n')}
      </div>
      <a class="testuale" href="${p.pagina}">Foto, scheda e prezzo</a>
    </div>
  </div>
</section>

<section class="posti" id="dove">
  <div class="wrap">
    <h2>Dove si usa</h2>
    <div class="tre">
${posti.map(([f, h, d]) => `      <figure><img src="${f}" alt="" loading="lazy" width="752" height="1003" onerror="pmManca(this)"><figcaption><h3>${h}</h3><p>${d}</p></figcaption></figure>`).join('\n')}
    </div>
  </div>
</section>

<section class="perche" id="perche">
  <div class="wrap">
    <h2>Oggetti che tolgono un gesto scomodo</h2>
    <p>In casa ci si piega, ci si allunga e ci si inginocchia ogni giorno. Comodea sceglie oggetti semplici, da usare tutte le settimane, che ti risparmiano quei movimenti. La sedia è il primo.</p>
  </div>
</section>
</main>

<section class="domande">
  <div class="wrap">
    <h2>Domande frequenti</h2>
    <div>
${domande([...t.faq, ...FAQ_COMUNI])}
    </div>
  </div>
</section>
${FOOTER}
<script src="catalogo.js"></script>
<script src="carrello.js"></script>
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

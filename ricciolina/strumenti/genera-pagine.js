#!/usr/bin/env node
/* Genera la homepage (index.html) e le pagine prodotto da
   catalogo.js (prezzi, foto) + i testi qui sotto (in italiano, mercato Italia).
   Usage:  node strumenti/genera-pagine.js
   Output is real static HTML: right title, description and social
   preview for every product (WhatsApp, Instagram, Facebook…). */

const fs = require('fs');
const path = require('path');
const C = require('../catalogo.js');

const RADICE = path.join(__dirname, '..');
const SITO = 'https://ricciolina.it';
const fmt = C.fmt;
const barr = p => p.prezzoPrima > p.prezzo ? `<s class="barrato">${fmt(p.prezzoPrima)}</s>` : '';
// testi cambiati dalla dashboard Centrale (sovrascrivono quelli qui sotto)
const MOD = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'testi-modificati.json'), 'utf8')); } catch (e) { return {}; } })();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));

const S2 = C.sconti[2], S3 = C.sconti[3];

/* ============================================================
   TESTI DELLE PAGINE (generati dall'agente Brand e sito, modificabili dalla Centrale)
   ============================================================ */
const T = {
  "cuffia": {
    "titolo": "Cuffia Asciugacapelli a mani libere — Ricciolina",
    "meta": "La cuffia morbida che si collega al tuo phon e ti asciuga i capelli a mani libere, come sotto il casco del parrucchiere. Interno in raso, extra large, si piega in borsa. Spedizione gratuita in Italia.",
    "badge": "LA PIEGA DEL PARRUCCHIERE, SUL DIVANO 💆‍♀️",
    "sub": "È una cuffia morbida da indossare come un casco: colleghi il tubo al tuo phon (va bene quasi ogni asciugacapelli a mano) e l'aria calda si distribuisce su tutta la testa, mentre tu hai le mani libere. L'interno in raso è delicato sui capelli, la fascia regolabile si adatta a ogni testa ed è extra large, così ci stanno anche capelli lunghi, ricci voluminosi e bigodini. Si piega e sta nella sua custodia.",
    "chips": [
      "💆‍♀️ Asciughi i capelli a mani libere, come dal parrucchiere",
      "🎀 Interno in raso, delicato su ricci e capelli trattati",
      "📏 Extra large: ci stanno capelli lunghi, ricci e bigodini",
      "👜 Si piega nella custodia: perfetta anche in viaggio"
    ],
    "blocchi": [
      [
        "img/rc-3.jpg",
        "",
        "Braccia stanche e mezz'ora di phon?",
        "Asciugare i capelli lunghi o ricci tenendo il phon in mano è una fatica: braccia che fanno male, ciocche che si gonfiano e quel crespo che arriva proprio quando hai finito."
      ],
      [
        "img/rc-1.jpg",
        "",
        "Ora fa tutto la cuffia",
        "Infili la cuffia, colleghi il tubo al phon e lo appoggi. L'aria calda gira intorno a tutta la testa in modo uniforme, come sotto il casco del parrucchiere."
      ],
      [
        "img/rc-5.jpg",
        "",
        "Mani libere, finalmente",
        "Intanto scorri il telefono, ti trucchi, lavori al pc o guardi una serie. I tuoi ricci si asciugano senza che tu li tocchi e li stropicci."
      ],
      [
        "img/rc-4.jpg",
        "",
        "Perfetta anche per impacchi e bigodini",
        "Con un impacco o una maschera sotto la cuffia il calore resta tutto sui capelli. E con i bigodini la piega si fissa da sola mentre fai altro."
      ]
    ],
    "faq": [
      [
        "Cosa c'è nella confezione?",
        "Una cuffia asciugacapelli con tubo flessibile e fascia regolabile, con la sua custodia. Il phon non è incluso: si usa con il tuo."
      ],
      [
        "Va bene con il mio phon?",
        "Il collare del tubo è regolabile e si adatta alla maggior parte degli asciugacapelli a mano. Se il tuo phon ha un beccuccio molto largo o molto particolare scrivici prima di ordinare e ti diciamo se va bene."
      ],
      [
        "Va bene per i capelli ricci?",
        "Sì, è pensata soprattutto per ricci e mossi: l'aria arriva diffusa e senza spostare le ciocche, e l'interno in raso è delicato sui capelli."
      ],
      [
        "Si scalda troppo?",
        "Usa il phon a temperatura media o bassa, come faresti con un diffusore, e non lasciarlo acceso senza controllarlo. La cuffia non va usata con capelli bagnati fradici da gocciolare: tampona prima con un asciugamano."
      ],
      [
        "Le foto sono del prodotto reale?",
        "Le scene nelle foto e nei video mostrano come si usa la cuffia. Il prodotto che ricevi è quello che vedi: colori e dettagli possono variare leggermente."
      ]
    ]
  }
};

/* stesse domande su tutte le pagine */
const FAQ_COMUNI = [
  ['Come funzionano gli sconti bundle?', `Più pezzi metti nel carrello, più risparmi su tutto: 2 pezzi -${S2}%, 3 o più -${S3}%. Si applica da solo, senza codici.`],
  ['Quanto ci vorrà per il mio pacco?', "La consegna richiede indicativamente 7-12 giorni lavorativi, più 1-2 giorni di preparazione dell'ordine. Ricevi il codice di tracciamento via email appena il pacco parte."],
  ['Resi e rimborsi', 'Puoi restituire il tuo ordine entro 14 giorni dalla consegna (diritto di recesso). Le spese di restituzione sono a carico del cliente e il rimborso arriva dopo che abbiamo ricevuto e controllato il prodotto. Tutti i dettagli in <a href="shipping.html#returns">Spedizioni e resi</a>.']
];

/* ============================================================
   PAGE PARTS
   ============================================================ */
const PM_MANCA = `<script>function pmManca(i){if(!i||i.dataset.m)return;i.dataset.m=1;i.style.display='none';var d=document.createElement('div');d.className='manca';d.innerHTML='<b>📷</b>'+(i.getAttribute('src')||'');i.parentNode.appendChild(d);}</script>`;

const ICONA = 'img/logo.png';

function chiaro(hex) {   // very light version of the accent color, for badges
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const m = x => Math.round(x + (255 - x) * 0.88);
  return '#' + [m(r), m(g), m(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

const TOPBAR = `<div class="topbar">Spedizione gratuita in tutta Italia · 2 cuffie -${S2}%</div>`;

const SOLE = `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="16" r="8.5"/><path d="M12 12.5c3 2 9 2 12.5 0M11 17c3.5 2 10 2 14 0"/><ellipse cx="8.5" cy="14" rx="4" ry="4.6" fill="currentColor" stroke="none"/><path d="M14 25v3M22 25v3"/></svg>`;
const HEADER = `<header><div class="wrap testa-in"><a class="logo" href="index.html" aria-label="Ricciolina, torna alla home"><img src="img/logo.png" alt="Ricciolina"></a><nav><a href="index.html">La cuffia</a><a href="contact.html">Contatti</a></nav></div></header>`;
const onda = (dir, col) => dir === 'su'
  ? `<svg class="onda su" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34C260 4 520 4 760 26s520 30 680 4V60H0z" fill="${col}" opacity=".35"/><path d="M0 40C300 14 560 18 800 36s460 22 640 2V60H0z" fill="${col}"/></svg>`
  : `<svg class="onda giu" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h1440v26c-180 26-420 30-680 8S260 6 0 30z" fill="${col}"/></svg>`;

const FOOTER = `<div class="pie-onda">${onda('su', '#c2457a')}</div>
<footer>
  <div class="wrap">
    <div class="logo" style="justify-content:center;margin-bottom:14px"><img src="img/logo.png" alt="Ricciolina" style="height:70px;width:auto;background:#fff;border-radius:14px;padding:6px"></div>
    <a href="index.html">La cuffia</a>
    <a href="terms.html">Termini di vendita</a>
    <a href="privacy.html">Privacy e cookie</a>
    <a href="shipping.html">Spedizioni e resi</a>
    <a href="contact.html">Contatti</a>
    <div class="ragione">
      Ricciolina · Email: ${C.email}<br>
      Prezzi in euro, IVA inclusa. I colori possono variare leggermente rispetto alle foto a seconda dello schermo.
    </div>
    <div class="pagamenti" style="margin-top:16px"><span>VISA</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>G Pay</span></div>
  </div>
</footer>`;

const ANALYTICS = `<!-- Vercel Web Analytics: visits and purchases, no cookies -->
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>`;

function card(id, etichetta) {
  const p = C.prodotti[id];
  return `<a class="card" href="${p.pagina}">
      <div class="shot">${etichetta ? `<span class="etq">${etichetta}</span>` : ''}<img src="${p.foto[0]}" alt="${esc(p.nome)}" loading="lazy" onerror="pmManca(this)"></div>
      <div class="info"><span class="nm">${esc(p.nome)}</span><span class="pr">${barr(p)}${fmt(p.prezzo)} <small>· 2 pezzi -${S2}%</small></span><span class="vai">Scopri →</span></div>
    </a>`;
}

function head({ titolo, meta, url, og, accento, tipo, prezzo }) {
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titolo)}</title>
<meta name="description" content="${esc(meta)}">
<meta name="theme-color" content="#000000">
<link rel="canonical" href="${url}">
<link rel="icon" href="${ICONA}">
<!-- link preview on WhatsApp, Instagram, Facebook, Telegram -->
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="Ricciolina">
<meta property="og:locale" content="it_IT">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:image" content="${SITO}/${og}">
${prezzo ? `<meta property="product:price:amount" content="${(prezzo / 100).toFixed(2)}">
<meta property="product:price:currency" content="EUR">
` : ''}<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="fonts/lora-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="stile.css">
<script src="meta.js"></script>
${accento ? `<style>:root{--accento:${accento};--accento-chiaro:${chiaro(accento)}}</style>\n` : ''}${PM_MANCA}
</head>`;
}

/* ---------- product page ---------- */
function paginaProdotto(id) {
  const p = C.prodotti[id], t = Object.assign({}, T[id], MOD[id] || {});
  const url = `${SITO}/${p.pagina}`;
  const faq = [...t.faq, ...FAQ_COMUNI];
  const altri = C.visibili.filter(x => x !== id);

  return `${head({ titolo: t.titolo, meta: t.meta, url, og: t.og || p.foto[1] || p.foto[0], accento: p.accento, tipo: 'product', prezzo: p.prezzo })}
<body data-prodotto="${id}">

${TOPBAR}

${HEADER}

<div class="wrap">
  <section class="hero">

    <div class="gallery">
      <div class="shot principale" id="principale">
        <img id="fotoMain" src="${p.foto[0]}" alt="${esc(p.nome)}" onerror="pmManca(this)">
      </div>
      <div class="dots" id="dots"></div>
      <div class="thumbs" id="thumbs"></div>
    </div>

    <div class="info">
      <h1>${esc(p.nome)}</h1>
      <div class="prezzo-top">${barr(p)}${fmt(p.prezzo)}<small>${p.prezzoNota || 'al ' + p.unita[0]} · spedizione gratuita</small></div>

      <ul class="punti">
        ${t.chips.map(c => `<li>${c}</li>`).join('\n        ')}
      </ul>

      <div class="divisore">Bundle e risparmio</div>
      <div class="offerte" id="offerte"></div>
${p.opzioni.length ? `
      <div class="etichetta">SCEGLI LE OPZIONI</div>` : ''}
      <div id="pezzi"></div>

      <button class="cta" id="compra" type="button">Aggiungi al carrello</button>

      <div class="pagamenti"><span>VISA</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>G Pay</span></div>

      <div class="info-acc">
        <details><summary>✨ Com'è fatto</summary><p>${t.sub}</p></details>
        <details><summary>🚚 Spedizione gratuita e tracciata</summary><p>La spedizione è gratuita e ricevi il numero di tracciamento via email appena il pacco parte.</p></details>
        <details><summary>↩️ Reso entro 14 giorni</summary><p>Puoi restituire il prodotto entro 14 giorni dalla consegna. Tutti i dettagli in <a href="shipping.html#returns">Spedizioni e resi</a>.</p></details>
      </div>
    </div>

  </section>
</div>

<!-- ---------- racconto: titoli grandi + foto grandi ---------- -->
${t.blocchi.map(([img, pos, h, testo]) => `<section class="storia">
  <div class="wrap">
    <h2>${h}</h2>
    <p>${testo}</p>
    <div class="foto"><img src="${img}"${pos ? ` style="object-position:${pos}"` : ''} alt="${esc(h)}" loading="lazy" onerror="pmManca(this)"></div>
  </div>
</section>`).join('\n')}
${altri.length ? `
<!-- ---------- other products: pushes the bundle ---------- -->
<section class="altri">
  <div class="wrap">
    <h2>Completa il bundle: 2 pezzi -${S2}%, 3 o più -${S3}%</h2>
    <div class="griglia">
      ${altri.map(x => card(x)).join('\n      ')}
    </div>
  </div>
</section>
` : ''}
<!-- ---------- faq ---------- -->
${onda('su', '#c2457a')}
<section class="fascia">
  <div class="wrap" style="max-width:760px">
    <h2>Domande frequenti</h2>
${faq.map(([q, a]) => `    <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
  </div>
</section>
${onda('giu', '#c2457a')}

${FOOTER}

<div class="sticky" id="sticky">
  <div class="p" id="prezzoSticky">${barr(p)}${fmt(p.prezzo)}<small>1 ${p.unita[0]}</small></div>
  <button class="cta" id="compra2" type="button">Aggiungi al carrello</button>
</div>

<script src="catalogo.js"></script>
<script src="carrello.js"></script>
<script src="pagina-prodotto.js"></script>
<script>mdTrack('ViewContent', { content_ids: ['${id}'], content_type: 'product', content_name: ${JSON.stringify(p.nome)}, value: ${(p.prezzo / 100).toFixed(2)}, currency: 'EUR' });</script>
${ANALYTICS}
<script defer src="https://pijamamania.it/ct.js" data-store="ricciolina"></script>
</body>
</html>
`;
}

/* ---------- homepage ---------- */
function homepage() {
  const min = Math.min(...C.visibili.map(id => C.prodotti[id].prezzo + Math.min(0, ...C.prodotti[id].opzioni.flatMap(o => o.valori.map(v => v.piu || 0)))));
  const etichette = {};
  return `${head({ titolo: 'Ricciolina — Cuffia Asciugacapelli', meta: `La cuffia che si collega al phon e ti asciuga i capelli a mani libere. Spedizione gratuita in tutta Italia, -${S2}% su 2 pezzi e -${S3}% da 3 in su.`, url: SITO + '/', og: 'img/rc-1.jpg', tipo: 'website' })}
<body>

${TOPBAR}

${HEADER}

<section class="home-top">
  <div class="home-foto"><img src="img/rc-1.jpg" alt="Ragazza che asciuga i ricci con la cuffia Ricciolina"></div>
  <div class="home-titolo">
    <h1>La piega del parrucchiere, sul divano.</h1>
    <p>La cuffia che si collega al phon e ti asciuga i capelli a mani libere.</p>
    <a class="cta" href="#shop">Scopri i prodotti</a>
  </div>
</section>

<section class="altri" id="shop">
  <div class="wrap">
    <h2>I prodotti Ricciolina</h2>
    <div class="griglia">
      ${C.visibili.map(id => card(id, etichette[id])).join('\n      ')}
    </div>
  </div>
</section>

${onda('su', '#c2457a')}
<section class="fascia">
  <div class="wrap">
    <h2>Perché Ricciolina</h2>
    <div class="vantaggi">
      <div><span class="em">💆‍♀️</span><b>Solo capelli</b>Facciamo una cosa sola: rendere la piega a casa più facile.</div>
      <div><span class="em">🎁</span><b>2 pezzi -${S2}%, 3+ -${S3}%</b>Gli sconti bundle si applicano da soli nel carrello, anche su prodotti diversi.</div>
      <div><span class="em">🚚</span><b>Spedizione gratuita</b>In tutta Italia, con tracciamento via email appena il pacco parte.</div>
      <div><span class="em">💬</span><b>Persone vere</b>Scrivi a ${C.email} e ti risponde una persona vera.</div>
    </div>
  </div>
</section>
${onda('giu', '#c2457a')}

<section class="wrap" style="max-width:760px">
  <h2>Domande frequenti</h2>
${FAQ_COMUNI.map(([q, a]) => `  <details><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
</section>

${FOOTER}

<script src="catalogo.js"></script>
<script src="carrello.js"></script>
${ANALYTICS}
<script defer src="https://pijamamania.it/ct.js" data-store="ricciolina"></script>
</body>
</html>
`;
}

/* ---------- write files ---------- */
const scritti = [];
for (const id of C.ordine) {
  const f = C.prodotti[id].pagina;
  fs.writeFileSync(path.join(RADICE, f), paginaProdotto(id));
  scritti.push(f);
}
// un solo prodotto: la homepage È la pagina prodotto (meno click = più vendite)
fs.writeFileSync(path.join(RADICE, 'index.html'), C.visibili.length === 1 ? paginaProdotto(C.visibili[0]).replace(`<link rel="canonical" href="${SITO}/${C.prodotti[C.visibili[0]].pagina}">`, `<link rel="canonical" href="${SITO}/">`) : homepage());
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

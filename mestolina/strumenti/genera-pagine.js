#!/usr/bin/env node
/* Genera la homepage (index.html) e le pagine prodotto da
   catalogo.js (prezzi, foto) + i testi qui sotto.
   Uso:  node strumenti/genera-pagine.js  */

const fs = require('fs');
const path = require('path');
const C = require('../catalogo.js');

const RADICE = path.join(__dirname, '..');
const SITO = 'https://mestolina-store.vercel.app';   // quando c'è il dominio: cambialo qui e in api/conferma-ordine.js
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
  teglia: {
    titolo: 'Teglia Pieghevole, il tappetino che diventa teglia | Mestolina',
    meta: 'Piatta è un tappetino da forno, con i quattro angoli chiusi è una teglia con i bordi. Si lava, si arrotola e sta in un cassetto. Spedizione gratuita in Italia.',
    breve: 'Piatta è un tappetino. Chiudi i quattro angoli e ha i bordi.',
    sub: 'Piatta è un tappetino per i biscotti. Chiudi i quattro angoli e ha i bordi, pronta per pollo e patate. Dopo cena la riapri, la lavi e la arrotoli nel cassetto.',
    chips: ['Quattro angoli a bottone, si chiudono in un attimo', 'I bordi rialzati raccolgono sugo e grasso', 'Si usa e si riusa al posto della carta forno', 'Arrotolata occupa quanto un mattarello'],
    blocchi: [
      ['img/teglia.mp4', '50% 50%', 'Quattro clic e ha i bordi', 'Ogni angolo ha due bottoni: li unisci e il lato si alza. La appoggi sulla griglia del forno e il condimento resta lì, non sul fondo da pulire.'],
      ['img/sorelle.jpg', '50% 60%', 'Una gratta, l\'altra ha finito', 'Riaperta torna piatta, quindi niente angoli dove si annida lo sporco. Acqua calda, sapone, spugna morbida.']
    ],
    scheda: [['Misure da aperta', '40 × 30 cm'], ['Spessore', '0,4 mm'], ['Materiale', 'Silicone per alimenti con anima in fibra di vetro'], ['Chiusura', '8 bottoni in metallo, 2 per angolo'], ['Forno', 'Fino a 220 °C'], ['Colore', 'Bordo rosso'], ['Pulizia', 'A mano, con spugna morbida']],
    avviso: '<b>Come si usa:</b> appoggiala sempre sulla griglia del forno o su una teglia rigida, anche quando la tiri fuori. Niente microonde, grill, fornelli o barbecue: i bottoni sono in metallo. Non tagliarci sopra e, se la superficie si rovina, sostituiscila.',
    faq: [
      ['Entra nel mio forno?', 'Da aperta misura 40 × 30 cm. Con gli angoli chiusi è un po\' più piccola, quindi entra nei normali forni di casa.'],
      ['Ci sta un pollo intero?', 'Uno piccolo o medio sì, con le patate intorno. Per spostarla usa la griglia: la teglia è morbida.'],
      ['Va bene anche per i dolci?', 'Sì. Lasciala piatta per biscotti, girelle e panini.']
    ]
  },
  forbici: {
    titolo: 'Forbici Tritella a 5 lame per erbe aromatiche, kit da 2 | Mestolina',
    meta: 'Cinque lame, un taglio: prezzemolo, erba cipollina e cipollotto direttamente nel piatto. Kit con 2 forbici, 2 custodie e 2 pettini. Spedizione gratuita in Italia.',
    breve: 'Cinque lame: prezzemolo ed erba cipollina finiscono dritti nel piatto.',
    sub: 'Cinque lame al posto di una. Prendi il mazzetto, tagli sopra il piatto e il prezzemolo è già dove serve. Niente tagliere, niente mezzaluna. Nel kit ce ne sono due.',
    chips: ['Cinque lame in acciaio per ogni forbice', 'Tagli direttamente nel piatto o in padella', 'Custodia per riporle in sicurezza', 'Pettine per pulire tra una lama e l\'altra'],
    blocchi: [
      ['img/forbici.mp4', '50% 60%', 'Radicchio, cipollotto, peperoncino', 'Non solo prezzemolo. Tutto quello che ha foglie o gambi sottili si taglia a striscioline mentre cade nel piatto.'],
      ['img/forbici-3.jpg', '50% 60%', 'Il tagliere resta al suo posto', 'Due sforbiciate sull\'insalata e hai finito. Da lavare restano solo le forbici: il pettine toglie quello che si ferma tra le lame.']
    ],
    scheda: [['Nel kit', '2 forbici, 2 custodie, 2 pettini'], ['Lame', '5 per forbice, in acciaio'], ['Lunghezza', '19,4 cm'], ['Colore', 'Verde e bianco'], ['Per cosa', 'Erbe aromatiche, cipollotto, insalata, peperoncino'], ['Pulizia', 'A mano, asciugandole subito']],
    avviso: '<b>Attenzione:</b> le lame sono affilate. Rimetti la custodia dopo l\'uso, tienile lontano dai bambini e usa il pettine, mai le dita, per pulire tra le lame. Dopo il peperoncino lavati bene le mani. Non sono adatte a ossa, carne o surgelati.',
    faq: [
      ['Quante forbici ricevo?', 'Due, ognuna con la sua custodia e il suo pettine.'],
      ['Come si puliscono?', 'Passi il pettine tra le lame, sciacqui sotto l\'acqua e asciughi subito. Cinque secondi dopo l\'uso è molto più facile che il giorno dopo.'],
      ['Schiacciano le erbe?', 'Con le foglie asciutte il taglio è più netto: dopo averle lavate, tamponale con un canovaccio.']
    ]
  }
};

/* stesse domande su tutte le pagine */
const FAQ_COMUNI = [
  ['Come funzionano gli sconti?', `Con 2 pezzi hai -${S2}%, con 3 o più -${S3}% su tutto, anche mischiando teglia e forbici. Si applica da solo, senza codici.`],
  ['Quanto ci vorrà per il mio pacco?', "Prepariamo l'ordine in 1-2 giorni lavorativi, poi il pacco arriva in genere in 7-12 giorni lavorativi. Sono tempi indicativi. Appena parte ricevi il codice di tracciamento via email."],
  ['Come ricevo il ricettario?', 'È un PDF di 14 pagine incluso in ogni ordine. Lo scarichi dalla pagina di conferma e trovi il link anche nell\'email. Non arriva stampato.'],
  ['Resi e rimborsi', 'Puoi restituire il tuo ordine entro 14 giorni dalla consegna. Le spese di restituzione sono a carico tuo e il rimborso arriva dopo che abbiamo ricevuto e controllato il prodotto. Tutti i dettagli in <a href="shipping.html#returns">Spedizioni e resi</a>.']
];

/* ============================================================
   PEZZI COMUNI
   ============================================================ */
const PM_MANCA = `<script>function pmManca(i){if(!i||i.dataset.m)return;i.dataset.m=1;i.style.display='none';var d=document.createElement('div');d.className='manca';d.textContent=i.getAttribute('src')||'';i.parentNode.appendChild(d);}</script>`;
const TOPBAR = `<div class="topbar">Spedizione gratuita in tutta Italia</div>`;
const HEADER = `<header><div class="wrap testa-in"><a class="logo" href="index.html" aria-label="Mestolina, torna alla home"><img src="img/logo.png" alt="Mestolina, cucina furba" width="620" height="180"></a><nav>${C.visibili.map(id => `<a href="${C.prodotti[id].pagina}">${id === 'teglia' ? 'Teglia' : id === 'forbici' ? 'Forbici' : esc(C.prodotti[id].breve)}</a>`).join('')}<a href="contact.html">Contatti</a></nav></div></header>`;
const PAGA = `<div class="pagamenti"><span>Visa</span><span>Mastercard</span><span>Amex</span><span>Apple Pay</span><span>Google Pay</span></div>`;
const FOOTER = `<footer>
  <div class="wrap">
    <a href="index.html">Home</a>
    <a href="terms.html">Termini di vendita</a>
    <a href="privacy.html">Privacy e cookie</a>
    <a href="shipping.html">Spedizioni e resi</a>
    <a href="contact.html">Contatti</a>
    <div class="ragione">Mestolina, ${C.email}<br>Prezzi in euro, IVA inclusa.</div>
    ${PAGA}
  </div>
</footer>`;
const ANALYTICS = `<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
<script defer src="https://pijamamania.it/ct.js" data-store="mestolina"></script>`;
const domande = l => l.map(([q, a]) => `    <details><summary>${q}</summary><p>${a}</p></details>`).join('\n');
const media = (src, pos, alt) => /\.mp4$/.test(src)
  ? `<video src="${src}" poster="${src.replace('.mp4', '-poster.jpg')}" style="object-position:${pos}" autoplay muted loop playsinline preload="metadata" aria-label="${esc(alt)}"></video>`
  : `<img src="${src}" style="object-position:${pos}" alt="${esc(alt)}" loading="lazy" onerror="pmManca(this)">`;
const OMAGGIO = C.omaggio ? `<div class="dono"><img src="${C.omaggio.foto}" alt="Copertina del ricettario" width="360" height="510"><div><b>${C.omaggio.nome}, in omaggio</b>10 ricette in PDF per la teglia e per le forbici. Lo scarichi appena ordini.</div></div>` : '';
const testi = id => Object.assign({}, T[id], MOD[id] || {});

function head({ titolo, meta, url, tipo, prezzo, foto }) {
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titolo)}</title>
<meta name="description" content="${esc(meta)}">
<meta name="theme-color" content="#FFF4E0">
<link rel="canonical" href="${url}">
<link rel="icon" href="img/favicon.png">
<link rel="apple-touch-icon" href="img/favicon.png">
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="Mestolina">
<meta property="og:locale" content="it_IT">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(titolo)}">
<meta property="og:description" content="${esc(meta)}">
<meta property="og:image" content="${SITO}/${foto || 'img/teglia-1.jpg'}">
${prezzo ? `<meta property="product:price:amount" content="${(prezzo / 100).toFixed(2)}">
<meta property="product:price:currency" content="EUR">
` : ''}<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="fonts/shrikhand-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="stile.css">
<script src="meta.js"></script>
${PM_MANCA}
</head>`;
}

/* ---------- pagina prodotto ---------- */
function paginaProdotto(id) {
  const p = C.prodotti[id], t = testi(id);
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
      <div class="prezzo-top">${barr(p)}${fmt(p.prezzo)}<small>spedizione gratuita</small></div>
      <p>${t.sub}</p>
      <ul class="punti">
        ${t.chips.map(c => `<li>${c}</li>`).join('\n        ')}
      </ul>
      ${OMAGGIO}
      <div class="etichetta">Scegli quanti</div>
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
<section class="altra">
  <div class="wrap">
    <h2>In cucina ci sta bene anche</h2>
${altri.map(x => { const q = C.prodotti[x]; return `    <a href="${q.pagina}"><img src="${q.foto[0]}" alt="" loading="lazy"><span><b>${esc(q.nome)}</b>${fmt(q.prezzo)}, e insieme hai -${S2}% su tutto</span></a>`; }).join('\n')}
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
  const conto = C.totale(C.visibili.map(p => ({ p })));
  const A = [[13.7, 13.4], [86.6, 13.4], [86.6, 85.3], [13.7, 85.3]];
  return `${head({ titolo: 'Mestolina | Cucina furba', meta: 'Utensili furbi per chi cucina tutti i giorni: la teglia che si piega e sta in un cassetto, le forbici a cinque lame per le erbe. Spedizione gratuita in Italia.', url: SITO + '/', tipo: 'website' })}
<body>
${TOPBAR}
${HEADER}
<main>
<section class="apre">
  <div class="wrap">
    <div>
      <h1>Meno piatti, più cena</h1>
      <p>Utensili furbi per chi cucina tutti i giorni e non ha voglia di lavare mezza cucina dopo.</p>
      <a class="cta" href="#prodotti">Guarda cosa c'è</a>
    </div>
    <div class="duo">
      <a href="${C.prodotti.teglia.pagina}"><img src="img/teglia-1.jpg" width="720" height="900" alt="Pollo arrosto con patate nella Teglia Pieghevole rossa" fetchpriority="high"></a>
      <a href="${C.prodotti.forbici.pagina}"><video src="img/forbici.mp4" poster="img/forbici-poster.jpg" autoplay muted loop playsinline aria-label="Forbici Tritella che tagliano radicchio sull'insalata"></video></a>
    </div>
  </div>
</section>

<section class="prodotti" id="prodotti">
  <div class="wrap">
    <h2>I furbi di casa</h2>
    <div class="carte">
${C.visibili.map(id => { const p = C.prodotti[id]; return `      <a class="carta" href="${p.pagina}"><img src="${id === 'teglia' ? 'img/teglia-3.jpg' : p.foto[0]}" alt="${esc(p.nome)}" loading="lazy" onerror="pmManca(this)"><div class="txt"><h3>${esc(p.nome)}</h3><p>${testi(id).breve || testi(id).sub}</p><div class="riga"><span class="prezzo">${barr(p)}${fmt(p.prezzo)}</span><span class="cta gialla">Scopri</span></div></div></a>`; }).join('\n')}
    </div>
  </div>
</section>

<section class="gioco">
  <div class="wrap">
    <div>
      <h2>Prova a chiuderla tu</h2>
      <p id="stato" aria-live="polite">Adesso è un tappetino. Tocca i quattro angoli e guarda cosa diventa.</p>
      <p><a class="cta gialla" href="${C.prodotti.teglia.pagina}">Vai alla teglia</a></p>
    </div>
    <div>
      <div class="tavolo" id="tavolo">
        <img src="img/gioco-piatta.jpg" alt="Tappetino da forno aperto, visto dall'alto" loading="lazy">
        <img class="dopo" src="img/gioco-teglia.jpg" alt="" loading="lazy">
${A.map(([x, y], i) => `        <button type="button" class="angolo" style="left:${x}%;top:${y}%" aria-label="Chiudi l'angolo ${i + 1}">${i + 1}</button>`).join('\n')}
      </div>
      <button type="button" class="cta gialla" id="riapri" hidden style="margin-top:20px">Riaprila</button>
    </div>
  </div>
</section>

<section class="coppia">
  <div class="wrap">
    <div>
      <h2>Insieme costano meno</h2>
      <p>La teglia per il pollo, le forbici per il rosmarino da metterci sopra. Lo sconto si applica da solo nel carrello.</p>
      <p>Vale su qualsiasi combinazione: 2 pezzi -${S2}%, 3 o più -${S3}%.</p>
    </div>
    <div class="conto">
${conto.righe.map(r => `      <div><span>${esc(r.breve)}</span><span>${fmt(r.prezzo)}</span></div>`).join('\n')}
      <div class="sc"><span>Sconto -${conto.pct}%</span><span>− ${fmt(conto.sconto)}</span></div>
      <div><span>${C.omaggio.nome} (PDF)</span><span>Omaggio</span></div>
      <div><span>Spedizione</span><span>Gratis</span></div>
      <div class="tot"><span>Totale</span><span>${fmt(conto.importo)}</span></div>
      <button class="cta" id="tutto" type="button">Prendili insieme</button>
    </div>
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
<script src="angoli.js"></script>
<script>document.getElementById('tutto').onclick = function () { Carrello.aggiungi(CATALOGO.visibili.map(function (p) { return { p: p }; })); Carrello.apri(); };</script>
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

/* ============================================================
   CATALOGO MESTOLINA — unica fonte di verità
   Lo usa il SERVER (api/create-payment-intent.js) per calcolare quanto paga
   davvero il cliente, e il SITO per mostrare i prezzi.
   Prezzi in CENTESIMI di euro (2490 = 24,90 €). Niente prezzi barrati (Omnibus).
   Per cambiare un prezzo: modifica qui, poi `node strumenti/genera-pagine.js`.
   ============================================================ */
(function (root) {

const CATALOGO = {

  valuta_iso: 'eur',
  email: 'mestolina@yassocorporation.site',

  // sconto bundle su tutto il carrello in base a QUANTI pezzi ci sono.
  // La chiave più alta vale "o più".
  sconti: { 2: 20, 3: 25 },        // 2 pezzi -20%, 3 o più -25% (vale anche mischiando i prodotti)
  maxPezzi: 10,                     // massimo pezzi per ordine

  // omaggio digitale incluso in ogni ordine (carrello, checkout, email e pagina di conferma)
  omaggio: { nome: 'Il ricettario furbo', sotto: 'PDF, 10 ricette. Arriva subito dopo l\'ordine', file: 'omaggio/ricettario-mestolina.pdf', foto: 'img/ricettario.jpg' },

  ordine: ["teglia", "forbici"],

  prodotti: {
    "teglia": {
      "nome": "Teglia Pieghevole",
      "breve": "Teglia Pieghevole",
      "pagina": "teglia-pieghevole.html",
      "prezzo": 2490,
      "emoji": "🍗",
      "accento": "#D22F20",
      "unita": ["teglia", "teglie"],
      "sotto": ["Per l'arrosto della domenica", "Una per l'arrosto, una per i biscotti", "Due per te, una da regalare"],
      "foto": ["img/teglia-1.jpg", "img/teglia-2.jpg", "img/teglia-3.jpg", "img/teglia-4.jpg", "img/teglia-5.jpg"],
      "opzioni": []
    },
    "forbici": {
      "nome": "Forbici Tritella, kit da 2",
      "breve": "Forbici Tritella, kit da 2",
      "pagina": "forbici-tritella.html",
      "prezzo": 2990,
      "emoji": "🌿",
      "accento": "#3E7D2B",
      "unita": ["kit", "kit"],
      "sotto": ["2 forbici, 2 custodie, 2 pettini", "Un kit per te, uno da regalare", "Per te, la mamma e la suocera"],
      "foto": ["img/forbici-1.jpg", "img/forbici-2.jpg", "img/forbici-3.jpg", "img/forbici-4.jpg", "img/forbici-5.jpg"],
      "opzioni": []
    }
  }
};

/* ---------- shared helpers (same for site and server) ---------- */

CATALOGO.fmt = c => (c / 100).toFixed(2).replace('.', ',') + ' €';

// discount percentage for N items
CATALOGO.scontoPer = function (n) {
  let pct = 0;
  Object.keys(CATALOGO.sconti).map(Number).sort((a, b) => a - b)
    .forEach(k => { if (n >= k) pct = CATALOGO.sconti[k]; });
  return pct;
};

// checks an item {p, ...options} and returns its price and description.
// Returns null if anything is wrong (unknown product or option).
// prodotti in vendita (esclusi quelli con nascosto: true)
CATALOGO.visibili = CATALOGO.ordine.filter(id => !CATALOGO.prodotti[id].nascosto);

CATALOGO.valuta = function (art) {
  const prod = art && CATALOGO.prodotti[art.p];
  if (!prod || prod.nascosto) return null;   // prodotto nascosto = non ordinabile
  let prezzo = prod.prezzo;
  const parti = [];
  const scelte = {};
  for (const o of prod.opzioni) {
    const v = o.valori.find(x => x.id === String(art[o.id] == null ? o.predef : art[o.id]));
    if (!v) return null;
    scelte[o.id] = v.id;
    prezzo += v.piu || 0;
    parti.push(o.nome.toLowerCase() + ' ' + v.nome);
  }
  return { p: art.p, scelte, prezzo, nome: prod.nome, breve: prod.breve,
           dettagli: parti.length ? parti.join(', ') : '1 ' + prod.unita[0] };
};

// cart total: [{p, ...options}, ...]
CATALOGO.totale = function (articoli) {
  const righe = articoli.map(CATALOGO.valuta);
  if (righe.some(r => !r)) return null;
  const pieno = righe.reduce((s, r) => s + r.prezzo, 0);
  const pct = CATALOGO.scontoPer(righe.length);
  const importo = Math.round(pieno * (100 - pct) / 100);
  // prezzo di confronto (barrato): somma dei prezzoPrima, se più alti del prezzo
  const confronto = righe.reduce((t, r) => { const pr = CATALOGO.prodotti[r.p]; return t + r.prezzo + (pr.prezzoPrima > pr.prezzo ? pr.prezzoPrima - pr.prezzo : 0); }, 0);
  return { righe, pieno, pct, importo, sconto: pieno - importo, confronto };
};

if (typeof module !== 'undefined' && module.exports) module.exports = CATALOGO;
else root.CATALOGO = CATALOGO;

})(typeof window !== 'undefined' ? window : this);

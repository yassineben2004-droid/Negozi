/* ============================================================
   CATALOGO CUORICOTTO — unica fonte di verità
   Lo usa il SERVER (api/create-payment-intent.js) per calcolare quanto paga
   davvero il cliente, e il SITO per mostrare i prezzi.
   Prezzi in CENTESIMI di euro (5490 = 54,90 €). Niente prezzi barrati (Omnibus).
   Per cambiare un prezzo: modifica qui, poi `node strumenti/genera-pagine.js`.
   ============================================================ */
(function (root) {

const CATALOGO = {

  valuta_iso: 'eur',
  email: 'cuoricotto@yassocorporation.site',

  // sconto bundle su tutto il carrello in base a QUANTI pezzi ci sono.
  // La chiave più alta vale "o più".
  sconti: { 2: 10, 3: 12 },        // 2 pezzi -10%, 3 o più -12% (vale anche mischiando prodotti: è il "menù completo")
  maxPezzi: 10,                     // massimo pezzi per ordine

  ordine: ["museo", "cuscino", "bradipo"],

  prodotti: {
    "museo": {
      "nome": "Mini Museo di Noi",
      "breve": "Mini Museo di Noi",
      "pagina": "mini-museo-di-noi.html",
      "prezzo": 4490,
      "emoji": "🖼️",
      "accento": "#C4121F",
      "unita": [
        "museo",
        "musei"
      ],
      "sotto": [
        "La vostra storia, appesa",
        "Uno per voi, uno per gli amici sposi",
        "Uno per ogni coppia di famiglia"
      ],
      "foto": [
        "img/museo-1.jpg",
        "img/museo-2.jpg",
        "img/museo-3.jpg",
        "img/museo-4.jpg"
      ],
      "opzioni": []
    },
    "cuscino": {
      "nome": "Cuscino Passenger Princess",
      "breve": "Cuscino Passenger Princess",
      "pagina": "cuscino-passenger-princess.html",
      "prezzo": 6990,
      "emoji": "👑",
      "accento": "#C4121F",
      "unita": [
        "cuscino",
        "cuscini"
      ],
      "sotto": [
        "Per chi dorme prima del casello",
        "Uno in auto, uno sul divano",
        "Per lei, per la sorella, per la mamma"
      ],
      "foto": [
        "img/cuscino-1.jpg",
        "img/cuscino-2.jpg",
        "img/cuscino-3.jpg"
      ],
      "opzioni": []
    },
    "bradipo": {
      "nome": "Bradipo Abbraccione",
      "breve": "Bradipo Abbraccione",
      "pagina": "bradipo-abbraccione.html",
      "prezzo": 5990,
      "emoji": "🦥",
      "accento": "#C4121F",
      "unita": [
        "bradipo",
        "bradipi"
      ],
      "sotto": [
        "Per chi vive lontano",
        "Uno a testa, stesso abbraccio",
        "Per tutta la famiglia"
      ],
      "foto": [
        "img/bradipo-1.jpg",
        "img/bradipo-2.jpg",
        "img/bradipo-3.jpg",
        "img/bradipo-4.jpg"
      ],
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

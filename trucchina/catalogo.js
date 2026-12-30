/* ============================================================
   CATALOGO TRUCCHINA — unica fonte di verità
   Lo usa il SERVER (api/create-payment-intent.js) per calcolare quanto paga
   davvero il cliente, e il SITO per mostrare i prezzi.
   Prezzi in CENTESIMI di euro (1990 = 19,90 €). Niente prezzi barrati (Omnibus).
   Per cambiare un prezzo: modifica qui, poi `node strumenti/genera-pagine.js`.
   ============================================================ */
(function (root) {

const CATALOGO = {

  valuta_iso: 'eur',
  email: 'trucchina@yassocorporation.site',

  // sconto bundle su tutto il carrello in base a QUANTI pezzi ci sono.
  // La chiave più alta vale "o più".
  sconti: { 2: 20, 3: 25 },        // 2 pezzi -20%, 3 o più -25% (vale anche mischiando i colori)
  maxPezzi: 10,                     // massimo pezzi per ordine

  ordine: ["timbro"],

  prodotti: {
    "timbro": {
      "nome": "Timbro Eyeliner",
      "breve": "Timbro Eyeliner",
      "pagina": "timbro-eyeliner.html",
      "prezzo": 1990,
      "emoji": "🖤",
      "accento": "#E4123B",
      "unita": [
        "timbro",
        "timbri"
      ],
      "sotto": [
        "Due punte, occhio destro e sinistro",
        "Uno per te, uno per la tua amica",
        "Casa, borsa e uno da regalare"
      ],
      "foto": [
        "img/timbro-1.jpg",
        "img/timbro-2.jpg",
        "img/timbro-3.jpg",
        "img/timbro-4.jpg"
      ],
      "opzioni": [
        {
          "id": "colore",
          "nome": "Colore",
          "predef": "nero",
          "valori": [
            {
              "id": "nero",
              "nome": "Nero"
            },
            {
              "id": "marrone",
              "nome": "Marrone"
            }
          ]
        }
      ]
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

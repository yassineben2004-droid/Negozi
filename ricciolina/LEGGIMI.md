# Ricciolina — store · ricciolina.it

Creato dall'agente **Brand e sito** dell'Ufficio Dropshipping AI. Motore: sito statico + checkout Stripe sul dominio + email di conferma.
Pagamenti nella Centrale (pijamamania.it/centrale) con `metadata.negozio = 'ricciolina'`; visite con `ct.js data-store="ricciolina"`.
Configurazione in `negozio.json`; per cambiare prezzi o testi modifica `catalogo.js` / `strumenti/genera-pagine.js` e poi `node strumenti/genera-pagine.js`.

| Prodotto | Prezzo | Bundle |
|---|---|---|
| Cuffia Asciugacapelli Ricciolina | 24,90 € | 2 pezzi -15%, 3 o più -20% |

Numeri d'ordine: RC-xxxxxxxx. Niente prezzi barrati (Omnibus). Consegna indicata solo nelle FAQ, in modo vago.

## Prima di mandare traffico
- [ ] Il prodotto del fornitore corrisponde ai testi (caratteristiche promesse)
- [ ] Foto rc-1.jpg … (1 = principale), img/logo.png, img/favicon.png
- [ ] Dominio ricciolina.it collegato al progetto Vercel e email info@ricciolina.it (inoltro)
- [ ] Stripe → Payment method domains: ricciolina.it
- [ ] ID pixel in meta.js + variabili META su Vercel (facoltativo, per le ads)
- [ ] Ordine di prova con `checkout.html?codice=<CODICE_TEST>`

# {{NOME}} — store · {{DOMINIO}}

Store italiano della Cuffia Asciugacapelli {{NOME}} (cuffia morbida da collegare al phon: asciugatura a mani libere, interno in raso, extra large, con custodia).
Stesso motore di PijamaMania / Soleo / Lanella / PopDisegno: sito statico + checkout Stripe sul nostro dominio + email di conferma dalla Gmail.
I pagamenti arrivano alla Centrale (pijamamania.it/centrale) con `metadata.negozio = '{{SLUG}}'`; le visite con `ct.js data-store="{{SLUG}}"`.

## Prodotto e prezzi (in `catalogo.js`)
| Prodotto | Prezzo | Bundle |
|---|---|---|
| Cuffia Asciugacapelli {{NOME}} | 24,90 € | 2 pezzi -15%, 3 o più -20% |

Spedizione gratis in Italia. Niente prezzi barrati (direttiva Omnibus). Numeri d'ordine: {{PREFISSO}}-xxxxxxxx.
La homepage è la pagina prodotto (un solo prodotto). Per cambiare prezzi o testi: `catalogo.js` / `strumenti/genera-pagine.js`, poi `node strumenti/genera-pagine.js`.

## Meta Pixel e Conversions API (per le Facebook Ads)
- `meta.js` → metti l'ID del pixel in `window.MD_PIXEL_ID`. Eventi: PageView, ViewContent, AddToCart, InitiateCheckout, Purchase.
- Purchase parte anche dal server (`api/conferma-ordine.js`) con lo stesso event_id = id del pagamento Stripe, così Meta non lo conta due volte.

## Variabili d'ambiente su Vercel
- `STRIPE_SECRET_KEY` — la `sk_live_` dello stesso account Stripe degli altri store
- `GMAIL_USER` / `GMAIL_APP_PASSWORD` — Gmail da cui partono le email di conferma
- `META_PIXEL_ID` / `META_CAPI_TOKEN` — pixel e token della Conversions API (Gestione eventi → Impostazioni)
- `CODICE_TEST` (facoltativa) — con `checkout.html?codice=<valore>` l'ordine costa 0,50 €

## Prima di mandare traffico
- [ ] Il prodotto del fornitore ha DAVVERO interno in raso, misura extra large, fascia regolabile e custodia (i testi lo promettono: se no, cambiali in strumenti/genera-pagine.js)
- [ ] Foto img/rc-1.jpg … rc-8.jpg (1 = principale), img/logo.svg, img/logo.svg
- [ ] Store '{{SLUG}}' aggiunto alla Centrale (lib/centrale.js → STORE)
- [ ] Dominio {{DOMINIO}} collegato al progetto Vercel
- [ ] Email `info@{{DOMINIO}}` attiva (inoltro sul registrar)
- [ ] Stripe → Payment method domains: aggiungere {{DOMINIO}} (Apple Pay / Google Pay)
- [ ] ID pixel in meta.js + variabili META su Vercel; dominio verificato in Business Manager
- [ ] Ordine di prova con `?codice=` e controllo dell'evento Purchase in Gestione eventi → Test eventi

## FAQ
Solo domande che aiutano a comprare. Niente "scrivici prima di ordinare", niente domande che creano dubbi (foto reali, ecc.).
Le avvertenze d'uso stanno nella scheda prodotto, le precisazioni sulle foto nei termini di vendita.

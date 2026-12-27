# GiocaBirba, store di giochi senza schermo
Online su https://giocabirba-store.vercel.app (manca ancora un dominio suo).

- Prezzi e foto: `catalogo.js`. Testi: `strumenti/genera-pagine.js`. Poi `node strumenti/genera-pagine.js`.
- `gioco.js` è il mini-volante della home. `stile.css` vale per tutto il sito.
- Ordini `GB-xxxxxxxx`, pagamenti con `metadata.negozio = 'giocabirba'` nella Centrale.

## Da fare prima di mandare traffico
- [ ] Documento CE / dichiarazione di conformità del volante dal fornitore
- [ ] Tempi e costo dal fornitore privato, poi aggiornare "2 e 7 settimane" in genera-pagine.js, shipping.html e checkout.html
- [ ] Nome e dati del venditore (e partita IVA) in terms.html, privacy.html e contact.html
- [ ] Dominio: metterlo in negozio.json, SITO in genera-pagine.js e api/conferma-ordine.js, email in catalogo.js
- [ ] Apple Pay / Google Pay: registrare l'indirizzo su Stripe
- [ ] Ordine di prova

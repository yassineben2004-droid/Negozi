# Comodea, comodità ed ergonomia in casa
Online su https://comodea-store.vercel.app (manca ancora un dominio suo).

- Prezzi e foto: `catalogo.js`. Testi: `strumenti/genera-pagine.js`. Poi `node strumenti/genera-pagine.js`.
- Stile: sobrio, da catalogo di arredo. Un solo carattere (Schibsted Grotesk), verde bottiglia e grigio chiaro, angoli vivi. Niente faccine, colori vivaci o testi tondi.
- Ordini `CO-xxxxxxxx`, pagamenti con `metadata.negozio = 'comodea'` nella Centrale.
- FAQ: solo domande che aiutano a comprare. Niente "scrivici", niente domande che creano dubbi.
- Niente promesse di salute ("basta mal di schiena"): si dice "senza inginocchiarti".

## Da confermare col fornitore PRIMA di spingere il traffico
- [ ] Portata in kg, misure e altezza della seduta (poi si aggiungono alla scheda prodotto)
- [ ] Freno sulle ruote: sì o no
- [ ] Tempi veri di consegna (sul sito: 1-2 + 7-12 giorni lavorativi)
- [ ] Foto reale del pezzo

## Da fare
- [ ] Nome e dati del venditore (e partita IVA) in terms.html, privacy.html e contact.html
- [ ] Dominio: negozio.json, SITO in genera-pagine.js e api/conferma-ordine.js, email in catalogo.js
- [ ] Ordine di prova

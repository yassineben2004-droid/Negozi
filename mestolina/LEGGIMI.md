# Mestolina, cucina furba
Brand di cucina multi-prodotto. Primi due prodotti: Teglia Pieghevole (24,90 €) e Forbici Tritella, kit da 2 (29,90 €).

- Prezzi e foto: `catalogo.js`. Testi: `strumenti/genera-pagine.js`. Poi `node strumenti/genera-pagine.js`.
- `angoli.js` è il gioco dei quattro angoli in home.
- Ordini `ME-xxxxxxxx`, pagamenti con `metadata.negozio = 'mestolina'` nella Centrale.
- Nuovo prodotto: voce in `catalogo.js` + `negozio.json`, testi in `T` dentro genera-pagine.js, foto in `img/`.

## Da confermare col fornitore al primo ordine
- [ ] Teglia: bordo ROSSO 40x30 disponibile, spessore, temperatura (sul sito: 220 °C), vendibilità in UE
- [ ] Teglia e forbici: dichiarazione di conformità per il contatto con alimenti (MOCA)
- [ ] Forbici: 5 lame, custodia e pettine inclusi, 19,4 cm

## Da fare
- [ ] Nome e dati del venditore (e partita IVA) in terms.html, privacy.html e contact.html
- [ ] Dominio: negozio.json, SITO in genera-pagine.js e api/conferma-ordine.js
- [ ] Ricettario PDF: collegarlo allo store, poi rimettere la foto kit col tablet
- [ ] Ordine di prova

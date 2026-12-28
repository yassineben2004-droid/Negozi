# CuoriCotto, regali di coppia
Online su https://cuoricotto-store.vercel.app (manca ancora un dominio suo).

- Prezzi e foto: `catalogo.js`. Testi: `strumenti/genera-pagine.js`. Poi `node strumenti/genera-pagine.js`.
- `cucina.js` è la manopola del fornello in home, `biglietto.js` il bigliettino da scaricare.
- Ordini `CC-xxxxxxxx`, pagamenti con `metadata.negozio = 'cuoricotto'` nella Centrale.
- Dopo San Valentino: cambiare `STAGIONE` in genera-pagine.js, il resto è già "regali di coppia".

## Da confermare col fornitore al primo ordine
- [ ] Museo: numero di statuine e alimentazione delle luci (non scritta sul sito)
- [ ] Cuscino: colore rosa, misura 130 x 70 cm
- [ ] Bradipo: 65 cm, circa 1 kg, marcatura CE
- [ ] Tempi veri durante il Capodanno cinese (6 febbraio 2027)

## Da fare
- [ ] Nome e dati del venditore (e partita IVA) in terms.html, privacy.html e contact.html
- [ ] Dominio: metterlo in negozio.json, SITO in genera-pagine.js e api/conferma-ordine.js, email in catalogo.js
- [ ] Ordine di prova

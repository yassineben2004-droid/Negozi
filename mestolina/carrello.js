/* ============================================================
   CARRELLO MESTOLINA
   Salvato nel browser del cliente (localStorage). I prezzi mostrati
   qui sono solo indicativi: quelli veri li calcola il server.
   Serve catalogo.js caricato prima.
   ============================================================ */
(function () {
const C = window.CATALOGO;
const CHIAVE = 'mestolina_cart_v1';
const fmt = C.fmt;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

let memoria = [];   // se localStorage non è disponibile (navigazione privata su alcuni browser)

function leggi() {
  try {
    const a = JSON.parse(localStorage.getItem(CHIAVE) || '[]');
    return Array.isArray(a) ? a.filter(x => C.valuta(x)) : [];
  } catch (e) { return memoria.slice(); }
}
function salva(a) {
  memoria = a.slice();
  try { localStorage.setItem(CHIAVE, JSON.stringify(a)); } catch (e) {}
  aggiornaBadge();
  try { window.dispatchEvent(new Event('as-cart')); } catch (e) {}
}

/* ---------- stile del pannello ---------- */
const css = `
.cart-btn{position:absolute;right:14px;top:50%;transform:translateY(-50%);background:transparent;border:0;color:#4A1712;font-size:22px;cursor:pointer;padding:6px 8px;line-height:1}
.cart-btn .n{position:absolute;top:-2px;right:-3px;min-width:19px;height:19px;border-radius:10px;background:#D22F20;color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;padding:0 5px;font-family:'Albert Sans',system-ui,sans-serif}
.cart-btn .n[hidden]{display:none}
.cart-velo{position:fixed;inset:0;background:rgba(74,23,18,.45);z-index:90;opacity:0;pointer-events:none;transition:.2s}
.cart-velo.on{opacity:1;pointer-events:auto}
.cart-pan{position:fixed;top:0;right:0;bottom:0;width:min(420px,100%);background:#FFF4E0;z-index:91;transform:translateX(105%);transition:.25s;display:flex;flex-direction:column;font-family:'Albert Sans',system-ui,sans-serif;color:#4A1712}
.cart-pan.on{transform:none;box-shadow:-10px 0 40px rgba(74,23,18,.18)}
.cart-testa{display:flex;justify-content:space-between;align-items:center;padding:16px 18px;background:#FFF4E0;color:#4A1712}
.cart-testa b{font-family:'Shrikhand';font-weight:400;font-size:20px}
.cart-testa button{background:none;border:0;color:#4A1712;font-size:26px;cursor:pointer;line-height:1}
.cart-corpo{flex:1;overflow:auto;padding:14px 16px}
.cart-bundle{background:#fff4ec;border:1px solid #ffd9c6;color:#7a3416;border-radius:12px;padding:11px 13px;font-size:13.5px;margin-bottom:12px;line-height:1.4}
.cart-bundle.ok{background:#e6f6ee;border-color:#bfe6d2;color:#145c3f}
.cart-riga{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid #EBD6B4;border-radius:13px;padding:10px;margin-bottom:9px}
.cart-riga .mini{width:58px;height:58px;flex:0 0 58px;border-radius:10px;overflow:hidden;background:#FFF4E0;display:flex;align-items:center;justify-content:center;font-size:24px}
.cart-riga .mini img{width:100%;height:100%;object-fit:cover}
.cart-riga .cosa{flex:1;min-width:0}
.cart-riga .nm{font-weight:800;font-size:14px;color:#4A1712}
.cart-riga .dt{font-size:12.5px;color:#7A5548;margin-top:1px}
.cart-riga .pr{font-weight:800;font-size:14px;white-space:nowrap}
.cart-riga .via{background:none;border:0;color:#9aa5b5;font-size:20px;cursor:pointer;padding:2px 4px;line-height:1}
.cart-vuoto{text-align:center;color:#7A5548;padding:30px 10px;font-size:15px}
.cart-sugg h4{font-size:12px;letter-spacing:.8px;color:#7A5548;margin:18px 0 9px}
.cart-sugg .lista{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.cart-sugg a{display:flex;gap:8px;align-items:center;background:#fff;border:1px solid #EBD6B4;border-radius:11px;padding:8px;text-decoration:none;color:#4A1712;font-size:12.5px;font-weight:700;line-height:1.25}
.cart-sugg a .mini{width:38px;height:38px;flex:0 0 38px;border-radius:8px;overflow:hidden;background:#FFF4E0;display:flex;align-items:center;justify-content:center;font-size:18px}
.cart-sugg a .mini img{width:100%;height:100%;object-fit:cover}
.cart-sugg a small{display:block;font-weight:600;color:#7A5548}
.cart-piede{border-top:1px solid #EBD6B4;background:#fff;padding:14px 18px calc(14px + env(safe-area-inset-bottom))}
.cart-t{display:flex;justify-content:space-between;font-size:14px;color:#7A5548;margin-bottom:6px}
.cart-t.sc span:last-child{color:#1f9d6b;font-weight:700}
.cart-t.fin{font-size:18px;font-weight:800;color:#4A1712;margin:8px 0 12px}
.cart-vai{display:block;width:100%;background:#D22F20;color:#fff;border:0;border-radius:13px;padding:17px;font-size:16px;font-weight:800;cursor:pointer;text-align:center;text-decoration:none;font-family:inherit}
.cart-vai[aria-disabled=true]{opacity:.5;pointer-events:none}
.cart-nota{font-size:11.5px;color:#7A5548;text-align:center;margin-top:8px}
`;

function monta() {
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const velo = document.createElement('div'); velo.className = 'cart-velo'; velo.id = 'cartVelo';
  const pan = document.createElement('aside'); pan.className = 'cart-pan'; pan.id = 'cartPan';
  pan.setAttribute('aria-label', 'Carrello');
  pan.innerHTML = `
    <div class="cart-testa"><b>Il tuo carrello</b><button type="button" aria-label="Chiudi" id="cartChiudi">×</button></div>
    <div class="cart-corpo" id="cartCorpo"></div>
    <div class="cart-piede" id="cartPiede"></div>`;
  document.body.appendChild(velo); document.body.appendChild(pan);
  velo.onclick = chiudi;
  pan.querySelector('#cartChiudi').onclick = chiudi;
  pan.addEventListener('click', e => {
    const b = e.target.closest('[data-via]'); if (!b) return;
    const a = leggi(); a.splice(+b.dataset.via, 1); salva(a); disegna();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') chiudi(); });

  // bottone carrello nell'header
  const h = document.querySelector('header');
  if (h && !document.body.hasAttribute('data-no-cart')) {
    h.style.position = h.style.position || 'sticky';
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'cart-btn'; b.setAttribute('aria-label', 'Apri il carrello');
    b.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg><span class="n" id="cartN" hidden>0</span>';
    b.onclick = apri;
    h.appendChild(b);
  }
  aggiornaBadge();
}

function aggiornaBadge() {
  const n = document.getElementById('cartN'); if (!n) return;
  const q = leggi().length;
  n.textContent = q; n.hidden = q === 0;
}

function messaggioBundle(q) {
  const soglie = Object.keys(C.sconti).map(Number).sort((a, b) => a - b);
  const prossima = soglie.find(s => s > q);
  const attuale = C.scontoPer(q);
  if (prossima) {
    const manca = prossima - q;
    return `<div class="cart-bundle">🎁 Aggiungi <b>${manca} ${manca === 1 ? 'altro pezzo' : 'altri pezzi'}</b> e hai <b>-${C.sconti[prossima]}% su tutto</b>${attuale ? ` invece del ${attuale}%` : ''}.</div>`;
  }
  return `<div class="cart-bundle ok">✅ Sconto bundle massimo sbloccato: <b>-${attuale}% su tutto il carrello</b>.</div>`;
}

function miniFoto(prod) {
  return `<img src="${prod.foto[0]}" alt="" onerror="this.replaceWith('${prod.emoji}')">`;
}

function disegna() {
  const a = leggi();
  const corpo = document.getElementById('cartCorpo');
  const piede = document.getElementById('cartPiede');
  const tot = C.totale(a);
  if (!a.length) {
    corpo.innerHTML = `<div class="cart-vuoto">Il carrello è vuoto.<br>Scegli qualcosa e torna qui.</div>` + suggerimenti([]);
    piede.innerHTML = `<a class="cart-vai" aria-disabled="true">Vai al pagamento</a>`;
    return;
  }
  corpo.innerHTML = messaggioBundle(a.length) + tot.righe.map((r, i) => {
    const prod = C.prodotti[r.p];
    return `<div class="cart-riga">
      <div class="mini">${miniFoto(prod)}</div>
      <div class="cosa"><div class="nm">${esc(prod.breve)}</div><div class="dt">${esc(r.dettagli)}</div></div>
      <div class="pr">${fmt(r.prezzo)}</div>
      <button type="button" class="via" data-via="${i}" aria-label="Rimuovi">×</button>
    </div>`;
  }).join('') + (C.omaggio ? `<div class="cart-riga"><div class="mini"><img src="${C.omaggio.foto}" alt=""></div><div class="cosa"><div class="nm">${C.omaggio.nome}</div><div class="dt">${C.omaggio.sotto}</div></div><div class="pr">Omaggio</div></div>` : '') + suggerimenti(a.map(x => x.p));
  piede.innerHTML = `
    <div class="cart-t"><span>Subtotale</span><span>${fmt(tot.pieno)}</span></div>
    ${tot.sconto ? `<div class="cart-t sc"><span>Sconto bundle -${tot.pct}%</span><span>− ${fmt(tot.sconto)}</span></div>` : ''}
    <div class="cart-t"><span>Spedizione</span><span style="color:#1f9d6b;font-weight:700">Gratuita</span></div>
    <div class="cart-t fin"><span>Totale</span><span>${fmt(tot.importo)}</span></div>
    <a class="cart-vai" href="checkout.html">Vai al pagamento</a>
    <div class="cart-nota">🔒 Pagamento sicuro · carta, Apple Pay, Google Pay</div>`;
}

function suggerimenti(presenti) {
  const altri = C.visibili.filter(id => !presenti.includes(id)).slice(0, 4);
  if (!altri.length) return '';
  return `<div class="cart-sugg"><h4>${presenti.length ? 'Aggiungi anche' : 'Dalla nostra cucina'}</h4><div class="lista">` +
    altri.map(id => { const p = C.prodotti[id];
      return `<a href="${p.pagina}"><span class="mini">${miniFoto(p)}</span><span>${esc(p.breve)}<small>${fmt(p.prezzo)}</small></span></a>`; }).join('') +
    `</div></div>`;
}

function apri() { disegna(); document.getElementById('cartVelo').classList.add('on'); document.getElementById('cartPan').classList.add('on'); }
function chiudi() { document.getElementById('cartVelo').classList.remove('on'); document.getElementById('cartPan').classList.remove('on'); }

function aggiungi(articoli) {
  const a = leggi();
  let messi = 0;
  for (const x of articoli) { if (a.length >= C.maxPezzi) break; if (C.valuta(x)) { a.push(x); messi++; } }
  salva(a);
  if (messi && window.mdTrack) {
    const v = articoli.slice(0, messi).reduce((t, x) => t + ((C.valuta(x) || {}).prezzo || 0), 0);
    window.mdTrack('AddToCart', { content_ids: articoli.slice(0, messi).map(x => x.p), content_type: 'product', num_items: messi, value: +(v / 100).toFixed(2), currency: 'EUR' });
  }
  return messi;
}

window.Carrello = { leggi, salva, aggiungi, apri, chiudi, svuota: () => salva([]), fmt };

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', monta); else monta();
})();

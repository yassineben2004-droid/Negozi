/* Il pavimento di graniglia della home: spingi la sedia (dito, mouse o frecce) e dove
   passa torna pulito. Entra da sola la prima volta che si vede, poi aspetta te. */
(function () {
  const box = document.getElementById('pavimento'), cv = document.getElementById('graniglia'),
        sedia = document.getElementById('sediaMobile'), msg = document.getElementById('pavMsg');
  if (!box || !cv || !sedia) return;
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const g = cv.getContext('2d'), ruote = sedia.querySelectorAll('.ruotina');
  const polvere = document.createElement('canvas'), pg = polvere.getContext('2d');
  const pulito = document.createElement('canvas'), cg = pulito.getContext('2d');
  let W, H, R, x = 0, y = 0, giro = 0, celle, cols, righe, finito = false, toccato = false, preso = null;
  // numeri a caso ma sempre uguali: il pavimento non cambia a ogni visita
  const caso = s => () => (s = Math.imul(s ^ s >>> 15, 1 | s), s ^= s + Math.imul(s ^ s >>> 7, 61 | s), ((s ^ s >>> 14) >>> 0) / 4294967296);

  function sasso(c, r, px, py, d) {
    const n = 5 + (r() * 3 | 0), a0 = r() * 6.28; c.beginPath();
    for (let i = 0; i < n; i++) { const a = a0 + i / n * 6.28, k = d * (.65 + r() * .5); c.lineTo(px + Math.cos(a) * k, py + Math.sin(a) * k); }
    c.closePath(); c.fill();
  }
  function prepara() {
    const l = box.clientWidth, h = box.clientHeight; if (l === W && h === H) return;
    W = l; H = h; const dpr = Math.min(devicePixelRatio || 1, 2);
    [cv, polvere, pulito].forEach(c => { c.width = W * dpr; c.height = H * dpr; c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); });
    const r = caso(7), col = ['#1F4A3D', '#FF7A4D', '#FFC857', '#D9C7A0', '#FFFFFF', '#8FB3A4', '#D9C7A0'];
    cg.fillStyle = '#FFF4E0'; cg.fillRect(0, 0, W, H);
    for (let i = W * H / 330; i > 0; i--) { cg.fillStyle = col[r() * col.length | 0]; sasso(cg, r, r() * W, r() * H, 2 + r() * r() * 11); }
    pg.globalCompositeOperation = 'source-over'; pg.clearRect(0, 0, W, H);
    pg.fillStyle = 'rgba(116,104,84,.8)'; pg.fillRect(0, 0, W, H);
    for (let i = W * H / 260; i > 0; i--) { pg.fillStyle = r() > .5 ? 'rgba(80,70,54,.35)' : 'rgba(170,156,130,.3)'; pg.beginPath(); pg.arc(r() * W, r() * H, 1 + r() * 9, 0, 7); pg.fill(); }
    R = Math.min(62, H * .2);
    cols = Math.ceil(W / 24); righe = Math.ceil(H / 24); celle = new Uint8Array(cols * righe); finito = false;
    disegna();
  }
  function disegna() { g.drawImage(pulito, 0, 0, W, H); g.drawImage(polvere, 0, 0, W, H); }
  const dentro = () => { const w = sedia.clientWidth, h = sedia.clientHeight; x = Math.max(0, Math.min(W - w, x)); y = Math.max(-h * .35, Math.min(H - h, y)); };
  function piazza() { sedia.style.transform = `translate(${x}px,${y}px)`; ruote.forEach(r => r.style.transform = `rotate(${giro}deg)`); }
  function vai(nx, ny) {
    const w = sedia.clientWidth, h = sedia.clientHeight, ax = x, ay = y; x = nx; y = ny; dentro();
    giro += (x - ax) * 3.4;
    const cx = x + w * .5, cy = y + h * .82, bx = ax + w * .5, by = ay + h * .82;
    pg.globalCompositeOperation = 'destination-out'; pg.lineCap = 'round';
    [[2.3, .35], [1.9, 1]].forEach(([k, a]) => { pg.strokeStyle = `rgba(0,0,0,${a})`; pg.lineWidth = R * k; pg.beginPath(); pg.moveTo(bx, by); pg.lineTo(cx + .01, cy); pg.stroke(); });
    const passi = Math.max(1, Math.ceil(Math.hypot(cx - bx, cy - by) / 20));
    for (let s = 0; s <= passi; s++) { const mx = bx + (cx - bx) * s / passi, my = by + (cy - by) * s / passi;
      for (let j = 0; j < righe; j++) for (let i = 0; i < cols; i++) if (Math.hypot(i * 24 + 12 - mx, j * 24 + 12 - my) < R) celle[j * cols + i] = 1; }
    const q = celle.reduce((a, b) => a + b, 0) / celle.length;
    sedia.setAttribute('aria-valuenow', Math.round(q * 100));
    if (toccato && !finito) {
      if (q > .8) { finito = true; pg.clearRect(0, 0, W, H); msg.textContent = 'Splende. E nessuno si è inginocchiato.'; }
      else if (q > .45) msg.textContent = 'Ci sei quasi, manca qualche angolo';
    }
    disegna(); piazza();
  }
  sedia.addEventListener('pointerdown', e => { toccato = true; preso = [e.clientX - x, e.clientY - y]; sedia.setPointerCapture(e.pointerId); sedia.classList.add('presa'); });
  sedia.addEventListener('pointermove', e => { if (preso) vai(e.clientX - preso[0], e.clientY - preso[1]); });
  ['pointerup', 'pointercancel'].forEach(n => sedia.addEventListener(n, () => { preso = null; sedia.classList.remove('presa'); }));
  sedia.addEventListener('keydown', e => { const m = { ArrowLeft: [-26, 0], ArrowRight: [26, 0], ArrowUp: [0, -26], ArrowDown: [0, 26] }[e.key]; if (!m) return; e.preventDefault(); toccato = true; vai(x + m[0], y + m[1]); });

  function partenza() { prepara(); x = 0; y = H * .5 - sedia.clientHeight * .55; dentro(); vai(x, y); }
  partenza();
  addEventListener('resize', () => { if (box.clientWidth !== W) { toccato = false; msg.textContent = 'Trascina la sedia e pulisci il pavimento'; partenza(); } });
  if (calmo) return;
  new IntersectionObserver((v, o) => { if (!v[0].isIntersecting) return; o.disconnect();
    const fine = Math.min(W * .42, W - sedia.clientWidth - 20), t0 = performance.now();
    (function passo(t) { if (toccato) return; const k = Math.min(1, Math.max(0, (t - t0) / 1500)); vai(fine * (1 - Math.pow(1 - k, 3)), y); if (k < 1) requestAnimationFrame(passo); })(t0);
  }, { threshold: .6 }).observe(box);
})();

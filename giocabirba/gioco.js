/* Il mini-volante della home: si gira col dito, col mouse o con le frecce.
   Parte solo quando qualcuno lo tocca, si ferma quando esce dallo schermo. */
(function () {
  const cv = document.getElementById('pista'), ruota = document.getElementById('ruota'), msg = document.getElementById('giocoMsg');
  if (!cv || !ruota) return;
  const x = cv.getContext('2d'), W = cv.width, H = cv.height, BORDO = 34, CORSIE = 4, LC = (W - BORDO * 2) / CORSIE;
  const COL = ['#FFC91F', '#2F6FE4', '#FFFFFF', '#1DB5B0', '#B65CE0'];
  let ang = 0, auto = W / 2, scorre = 0, altre = [], attivo = false, fermo = true, t0 = 0, prossima = .4, superate = 0, urto = 0, ultima = -1;

  function macchina(cx, cy, c, mia) {
    x.save(); x.translate(cx, cy);
    x.fillStyle = 'rgba(0,0,0,.22)'; tondo(-19, -29, 42, 66, 12);
    x.fillStyle = '#26211f'; [[-24, -24], [16, -24], [-24, 12], [16, 12]].forEach(p => tondo(p[0], p[1], 9, 17, 3));
    x.fillStyle = c; tondo(-20, -34, 40, 68, 13);
    x.fillStyle = '#3B2117'; tondo(-13, -13, 26, 14, 5); tondo(-12, 15, 24, 8, 4);
    if (mia) { x.fillStyle = '#fff'; x.fillRect(-4, -33, 8, 19); x.fillRect(-4, 2, 8, 12); }
    x.restore();
  }
  function tondo(a, b, w, h, r) { x.beginPath(); x.roundRect ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h); x.fill(); }

  function disegna() {
    x.fillStyle = '#5B5F66'; x.fillRect(0, 0, W, H);
    const p = 36, o = scorre % (p * 2);
    for (let y = -p * 2; y < H + p; y += p) {
      const rosso = Math.round(y / p) % 2 === 0;
      x.fillStyle = rosso ? '#E8322B' : '#fff';
      x.fillRect(12, y + o, 16, p); x.fillRect(W - 28, y + o, 16, p);
    }
    x.fillStyle = '#5DB64A'; x.fillRect(0, 0, 12, H); x.fillRect(W - 12, 0, 12, H);
    x.fillStyle = '#fff';
    for (let c = 1; c < CORSIE; c++) for (let y = -80; y < H; y += 80) x.fillRect(BORDO + LC * c - 3, y + scorre % 80, 6, 40);
    altre.forEach(a => macchina(a.x, a.y, a.c));
    macchina(auto, H - 62, '#E8322B', true);
    if (urto > 0) {
      x.save(); x.translate(auto, H - 90); x.fillStyle = '#FFC91F'; x.beginPath();
      for (let i = 0; i < 20; i++) { const r = i % 2 ? 26 : 52, k = i / 20 * Math.PI * 2; x.lineTo(Math.cos(k) * r, Math.sin(k) * r); }
      x.fill(); x.fillStyle = '#D94A00'; x.font = "22px 'Titan One'"; x.textAlign = 'center'; x.fillText('Ops!', 0, 8); x.restore();
    }
  }
  function passo(t) {
    if (fermo) return;
    const dt = Math.min(.04, (t - t0) / 1000 || 0); t0 = t;
    if (urto > 0) urto -= dt;
    const v = urto > 0 ? 40 : 210 + Math.min(superate, 20) * 6;
    scorre += v * dt;
    auto += ang * 5.2 * dt;
    auto = Math.max(BORDO + 22, Math.min(W - BORDO - 22, auto));
    prossima -= dt;
    if (prossima <= 0 && urto <= 0) {
      let c; do c = Math.floor(Math.random() * CORSIE); while (c === ultima); ultima = c;
      altre.push({ x: BORDO + LC * (c + .5), y: -50, c: COL[Math.floor(Math.random() * COL.length)] });
      prossima = .95 + Math.random() * .5;
    }
    altre.forEach(a => { a.y += v * .8 * dt; });
    if (urto <= 0 && altre.some(a => Math.abs(a.x - auto) < 36 && Math.abs(a.y - (H - 62)) < 58)) {
      urto = .8; superate = 0; altre = altre.filter(a => a.y < H - 230); msg.textContent = 'Ops! Raddrizza e riparti.';
    }
    altre = altre.filter(a => { if (a.y < H + 50) return true; superate++; dillo(); return false; });
    disegna(); requestAnimationFrame(passo);
  }
  function dillo() {
    msg.textContent = superate >= 10 ? 'Sei una vera birba! Quello vero si gioca lontano dallo schermo.' : superate === 1 ? '1 macchina superata' : superate + ' macchine superate';
  }
  function parti() { attivo = true; if (fermo) { fermo = false; t0 = performance.now(); requestAnimationFrame(passo); } }
  function gira(a) {
    ang = Math.max(-80, Math.min(80, a));
    ruota.style.transform = 'rotate(' + ang + 'deg)';
    ruota.setAttribute('aria-valuenow', Math.round(ang));
  }
  /* dito / mouse: l'angolo segue il punto toccato attorno al centro */
  let da = null, base = 0;
  const angolo = e => { const r = ruota.parentNode.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  ruota.addEventListener('pointerdown', e => { ruota.setPointerCapture(e.pointerId); da = angolo(e); base = ang; ruota.classList.add('presa'); if (!attivo) msg.textContent = 'Vai! Schiva le macchine.'; parti(); e.preventDefault(); });
  ruota.addEventListener('pointermove', e => { if (da === null) return; let d = angolo(e) - da; if (d > 180) d -= 360; if (d < -180) d += 360; gira(base + d); });
  const lascia = () => { da = null; ruota.classList.remove('presa'); gira(0); };
  ruota.addEventListener('pointerup', lascia); ruota.addEventListener('pointercancel', lascia);
  ruota.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); if (!attivo) msg.textContent = 'Vai! Schiva le macchine.'; gira(e.key === 'ArrowLeft' ? -50 : 50); parti(); }
  });
  ruota.addEventListener('keyup', () => gira(0));
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) fermo = true; else if (attivo && fermo) parti(); }).observe(cv);

  altre = [{ x: BORDO + LC * .5, y: 70, c: '#FFC91F' }, { x: BORDO + LC * 2.5, y: 150, c: '#2F6FE4' }];
  disegna();
})();

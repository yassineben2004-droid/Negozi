/* La manopola del fornello: più giri, più la fiamma sale, più sei cotto.
   Ogni livello consiglia un regalo del menù. */
(function () {
const C = window.CATALOGO, $ = i => document.getElementById(i);
const sez = $('cucina'), man = $('gira'), box = $('fornello');
const fermo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const LIV = [
  { nome: 'Al dente', id: 'bradipo', frase: 'Vi pensate spesso e vi vedete poco. Serve qualcuno che abbracci al posto tuo.' },
  { nome: 'Cotto a puntino', id: 'cuscino', frase: 'Guidi tu, dorme lei. E ti va benissimo così.' },
  { nome: 'Stracotto', id: 'museo', frase: 'Avete già una storia da museo. Manca solo il museo.' }
];
let cal = 50, liv = -1, mosso = false;
const dove = v => v < 34 ? 0 : v < 67 ? 1 : 2;

function metti(v) {
  cal = Math.max(0, Math.min(100, v));
  sez.style.setProperty('--cal', cal);
  const n = dove(cal);
  man.setAttribute('aria-valuenow', Math.round(cal));
  box.classList.toggle('trema', !fermo && cal > 72);
  if (n === liv) return;
  liv = n;
  const L = LIV[n], p = C.prodotti[L.id];
  man.setAttribute('aria-valuetext', L.nome);
  document.querySelectorAll('.tacca').forEach((t, i) => t.setAttribute('aria-pressed', i === n));
  $('verdetto').href = p.pagina;
  $('verdetto').innerHTML = `<img src="${p.foto[0]}" alt="" width="104" height="120"><div><b>${L.nome}!</b><span>${L.frase}</span><em>${p.breve}, ${C.fmt(p.prezzo)}</em></div>`;
  if (n === 2 && mosso) scoppia(46);
}
/* trascinamento: conta quanto ruota il dito attorno al centro */
const ang = e => { const r = man.parentNode.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
let presa = null;
man.addEventListener('pointerdown', e => { presa = ang(e); mosso = true; man.setPointerCapture(e.pointerId); });
man.addEventListener('pointermove', e => { if (presa === null) return; let d = ang(e) - presa; if (d > 180) d -= 360; if (d < -180) d += 360; presa += d; metti(cal + d / 1.7); });
['pointerup', 'pointercancel'].forEach(t => man.addEventListener(t, () => { presa = null; }));
man.addEventListener('keydown', e => { const d = { ArrowRight: 8, ArrowUp: 8, ArrowLeft: -8, ArrowDown: -8 }[e.key]; if (!d) return; e.preventDefault(); mosso = true; metti(cal + d); });
let giro;
document.querySelectorAll('.tacca').forEach((t, i) => t.addEventListener('click', () => { mosso = true; vai([10, 50, 96][i]); }));
function vai(m) { cancelAnimationFrame(giro); if (fermo) return metti(m); (function passo() { const d = m - cal; if (Math.abs(d) < .6) return metti(m); metti(cal + d * .13); giro = requestAnimationFrame(passo); })(); }

/* vapore a cuoricini */
const cv = $('vapore'), x = cv.getContext('2d'); let P = [], W, H, vivo = false, ult = 0;
const COL = ['#FFF3E2', '#FFC4CB', '#C4121F', '#fff'];
const cuore = new Path2D('M0 92C-34 66-104 20-104-38-104-78-74-100-44-100-22-100-8-88 0-72 8-88 22-100 44-100 74-100 104-78 104-38 104 20 34 66 0 92Z');
function misura() { const k = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * k; cv.height = H * k; x.setTransform(k, 0, 0, k, 0, 0); }
function nasce(forte) {
  const a = cv.getBoundingClientRect(), b = box.getBoundingClientRect();
  P.push({ x: b.left - a.left + b.width * (.25 + Math.random() * .5), y: b.top - a.top + b.height * .12, vx: (Math.random() - .5) * (forte ? 9 : .8), vy: -(forte ? 4 + Math.random() * 7 : .7 + cal / 60 + Math.random()), g: forte ? .16 : 0, s: (forte ? .07 : .045) + Math.random() * .08, r: Math.random() * .8 - .4, f: Math.random() * 6, t: 1, c: COL[Math.random() * 4 | 0] });
}
function scoppia(n) { if (!fermo) for (let i = 0; i < n; i++) nasce(true); }
function anima(t) {
  if (!vivo) return;
  if (t - ult > 620 - cal * 5.4 && P.length < 90) { nasce(); ult = t; }
  x.clearRect(0, 0, W, H);
  P = P.filter(p => p.t > 0 && p.y > -30 && p.y < H + 30);
  for (const p of P) {
    p.vy += p.g; p.x += p.vx + Math.sin(t / 420 + p.f) * .5; p.y += p.vy; p.t -= .0055;
    x.save(); x.globalAlpha = Math.min(1, p.t * 2.2); x.translate(p.x, p.y); x.rotate(p.r + Math.sin(t / 600 + p.f) * .2); x.scale(p.s, p.s); x.fillStyle = p.c; x.fill(cuore); x.restore();
  }
  requestAnimationFrame(anima);
}
metti(50);
if (!fermo) {
  misura(); addEventListener('resize', misura);
  new IntersectionObserver(([e]) => { const era = vivo; vivo = e.isIntersecting; if (vivo && !era) requestAnimationFrame(anima); }).observe(sez);
}
/* il menù completo: tre regali insieme */
const tutto = $('tutto');
if (tutto) tutto.onclick = () => { Carrello.aggiungi(C.visibili.map(p => ({ p }))); Carrello.apri(); };
})();

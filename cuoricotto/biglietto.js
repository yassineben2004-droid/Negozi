/* Bigliettino d'amore: si disegna nel browser e si scarica. Nessun testo viene inviato a noi. */
(function () {
const $ = i => document.getElementById(i), cv = $('carta'), x = cv.getContext('2d'), W = 1080, H = 1350;
const FRASI = ['Sono cotto di te. Anzi, stracotto.', 'Con te ci sto come il cacio sui maccheroni.', 'Restiamo insieme a fuoco lento.', 'Ti amo più della carbonara. E sai quanto pesa.', 'Sei il mio sale: quanto basta non basta mai.'];
let testo = FRASI[0];
const pent = new Image(); pent.onload = disegna; pent.src = 'img/pentola.webp';
$('frasi').innerHTML = FRASI.map((f, i) => `<button type="button" aria-pressed="${!i}">${f}</button>`).join('');
$('frasi').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; testo = b.textContent; $('mia').value = ''; segna(b); disegna(); });
const segna = b => [...$('frasi').children].forEach(k => k.setAttribute('aria-pressed', k === b));
$('mia').addEventListener('input', e => { testo = e.target.value.trim() || FRASI[0]; segna(e.target.value.trim() ? null : $('frasi').children[0]); disegna(); });
$('per').addEventListener('input', disegna); $('da').addEventListener('input', disegna);
function righe(t, max) { const o = []; let r = ''; for (const p of t.split(/\s+/)) { const n = r ? r + ' ' + p : p; if (x.measureText(n).width > max && r) { o.push(r); r = p; } else r = n; } o.push(r); return o; }
function disegna() {
  x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(196,18,31,.62)';
  for (let i = 0; i < W; i += 60) x.fillRect(i, 0, 30, H);
  for (let i = 0; i < H; i += 60) x.fillRect(0, i, W, 30);
  x.fillStyle = '#FF7A6B'; x.beginPath(); x.roundRect(60, 60, W - 120, H - 120, 54); x.fill();
  x.save(); x.clip(); x.fillStyle = 'rgba(255,255,255,.13)';
  for (let a = 0; a < 16; a++) { const r = a * Math.PI / 8; x.beginPath(); x.moveTo(W / 2, 930); x.arc(W / 2, 930, 1300, r, r + Math.PI / 16); x.fill(); }
  x.restore();
  if (pent.complete && pent.naturalWidth) { const w = 540, h = w * pent.naturalHeight / pent.naturalWidth; x.drawImage(pent, (W - w) / 2, 1200 - h, w, h); }
  x.textAlign = 'center'; x.fillStyle = '#4A0714';
  const per = $('per').value.trim(), da = $('da').value.trim();
  if (per) { x.font = '800 44px "Albert Sans"'; x.fillText('Per ' + per, W / 2, 176, 820); }
  let s = 104, R; do { s -= 4; x.font = s + 'px "Bagel Fat One"'; R = righe(testo, 820); } while ((R.length * s * 1.06 > 470 || R.some(r => x.measureText(r).width > 840)) && s > 34);
  const y0 = 215 + (490 - R.length * s * 1.06) / 2 + s * .8; R.forEach((r, i) => x.fillText(r, W / 2, y0 + i * s * 1.06));
  if (da) { x.font = '800 40px "Albert Sans"'; x.fillText('Da ' + da, W / 2, 1258, 820); }
}
Promise.all([document.fonts.load('90px "Bagel Fat One"'), document.fonts.load('800 40px "Albert Sans"')]).then(disegna, disegna);
disegna();
$('scarica').onclick = () => cv.toBlob(async b => {
  const f = new File([b], 'bigliettino-cuoricotto.png', { type: 'image/png' });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}, 'image/png');
})();

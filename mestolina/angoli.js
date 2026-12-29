/* Il gioco in home: tocca i quattro angoli e il tappetino diventa teglia. */
(function () {
  const t = document.getElementById('tavolo'), s = document.getElementById('stato'), r = document.getElementById('riapri');
  if (!t) return;
  const angoli = [...t.querySelectorAll('.angolo')], inizio = s.textContent;
  angoli.forEach(a => a.addEventListener('click', () => {
    a.classList.add('ok'); a.textContent = '✓'; a.disabled = true;
    const n = angoli.filter(x => !x.disabled).length;
    s.textContent = n > 1 ? `Clic. Ne mancano ${n}.` : n ? 'Clic. Manca l\'ultimo.' : 'Fatto: adesso ha i bordi e può andare in forno.';
    if (!n) { t.classList.add('fatta'); r.hidden = false; r.focus({ preventScroll: true }); }
  }));
  r.addEventListener('click', () => {
    t.classList.remove('fatta'); r.hidden = true; s.textContent = inizio;
    angoli.forEach((a, i) => { a.classList.remove('ok'); a.disabled = false; a.textContent = i + 1; });
  });
})();

/* Il foglio di prova in home: ogni tocco lascia una codina, alternando le due punte. */
(function () {
  const f = document.getElementById('foglio'), s = document.getElementById('stato');
  if (!f) return;
  const inizio = s.textContent;
  let n = 0, colore = '#0B0B0B';
  function timbra(x, y) {
    const sx = n % 2 === 1, d = document.createElement('span');
    d.className = 'segno';
    d.style.left = x + 'px'; d.style.top = y + 'px';
    d.innerHTML = '<svg viewBox="0 0 120 60" width="96" height="48" style="transform:scaleX(' + (sx ? -1 : 1) + ')" aria-hidden="true"><path d="M4 46C40 50 78 36 116 6C100 38 74 58 36 56C20 55 10 52 4 46Z" fill="' + colore + '"/></svg>';
    f.appendChild(d); n++;
    if (f.children.length > 60) f.firstChild.remove();
    s.textContent = n === 1 ? 'Questa è la destra. Ora la sinistra.' : n === 2 ? 'Due tocchi, due codine uguali.' : n + ' timbri. Dal vero ne bastano due.';
  }
  f.addEventListener('pointerdown', e => { const r = f.getBoundingClientRect(); timbra(e.clientX - r.left, e.clientY - r.top); });
  f.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault(); timbra(f.clientWidth * (.2 + (n % 5) * .15), f.clientHeight * (.3 + (n % 3) * .2));
  });
  const tinte = [...document.querySelectorAll('.tinta')];
  tinte.forEach(b => b.addEventListener('click', () => { colore = b.dataset.c; tinte.forEach(x => x.classList.toggle('on', x === b)); }));
  document.getElementById('pulisci').addEventListener('click', () => { f.textContent = ''; n = 0; s.textContent = inizio; });
})();

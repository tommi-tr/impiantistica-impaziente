// Cursore dell'impazienza e tema chiaro/scuro
(function () {
  var d = document.documentElement;
  var lv = document.getElementById('lv');
  var cur = document.getElementById('curlv');
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function setLv(v, keep) {
    v = Math.max(1, Math.min(4, +v || 2));
    // tieni ferma la sezione che stai leggendo
    var anchor = null, top = 0;
    if (keep) {
      var secs = document.querySelectorAll('.sec');
      for (var i = 0; i < secs.length; i++) {
        var r = secs[i].getBoundingClientRect();
        if (r.height && r.bottom > 90) { anchor = secs[i]; top = r.top; break; }
      }
    }
    d.dataset.lv = v;
    lv.value = v;
    lv.setAttribute('aria-valuetext', 'Livello ' + v);
    var bs = document.querySelectorAll('#stops button');
    for (var j = 0; j < bs.length; j++) bs[j].setAttribute('aria-pressed', bs[j].dataset.v == v);
    if (cur) cur.textContent = v;
    store('ipi-lv', v);
    if (anchor && anchor.getBoundingClientRect().height) {
      window.scrollBy(0, anchor.getBoundingClientRect().top - top);
    }
  }

  setLv(d.dataset.lv || 2, false);
  lv.addEventListener('input', function () { setLv(lv.value, true); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('#stops button');
    if (b) { setLv(b.dataset.v, true); return; }
    var g = e.target.closest('[data-go]');
    if (g) {
      setLv(g.dataset.go, false);
      if (g.classList.contains('more')) {
        var h = document.querySelector('.chap .head');
        if (h) h.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });

  var mode = document.getElementById('mode');
  function dark() {
    var t = d.dataset.theme;
    return t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  mode.addEventListener('click', function () {
    d.dataset.theme = dark() ? 'light' : 'dark';
    store('ipi-theme', d.dataset.theme);
  });
})();

(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var records = document.querySelectorAll('[data-lr]');
  if (!records.length) return;
  var HEX = '0123456789abcdef';
  function scramble(el, finalText, dur) {
    var start = null, len = finalText.length;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur), out = '';
      for (var i = 0; i < len; i++) {
        if (finalText[i] === 'x' && i === 1) { out += 'x'; continue; }
        out += (i / len < p) ? finalText[i] : HEX[Math.floor(Math.random() * 16)];
      }
      el.textContent = out;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function tickClock(el) {
    function t() {
      var d = new Date();
      el.textContent = d.toISOString().slice(11, 19) + ' UTC';
    }
    t(); setInterval(t, 1000);
  }
  records.forEach(function (rec) {
    var clock = rec.querySelector('[data-lr-clock]');
    if (clock) tickClock(clock);
    if (reduced) return;
    rec.classList.add('lr-anim');
    var seq = [].slice.call(rec.querySelectorAll('.lr-row'))
      .concat([rec.querySelector('.lr-prov'), rec.querySelector('.lr-seal')]);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.disconnect();
        seq.forEach(function (el, i) {
          setTimeout(function () {
            el.classList.add('on');
            if (el.classList.contains('lr-seal')) {
              var sig = rec.querySelector('[data-lr-sig]');
              if (sig) scramble(sig, sig.textContent, 1100);
            }
          }, 350 + i * 380);
        });
        // quiet life: one row re-verifies every 8s
        setTimeout(function () {
          var rows = rec.querySelectorAll('.lr-row');
          setInterval(function () {
            var r = rows[Math.floor(Math.random() * rows.length)];
            r.classList.add('reverify');
            setTimeout(function () { r.classList.remove('reverify'); }, 900);
          }, 8000);
        }, 350 + seq.length * 380);
      });
    }, { threshold: 0.35 });
    io.observe(rec);
  });
})();

(function () {
  var nav = document.getElementById('nav');
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');

  function onScroll() { nav.classList.toggle('solid', window.scrollY > 40 || menu.classList.contains('open')); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Menü öffnen');
    onScroll();
  }
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    onScroll();
  });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  // Anfrage-Formular (Demo: es wird nichts automatisch gesendet, nur das E-Mail-Programm geöffnet)
  var form = document.getElementById('form');
  if (form) {
    var mail = form.getAttribute('data-mail');
    var subject = form.getAttribute('data-subject') || 'Anfrage über die Website';
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (f) {
        var bad = !f.value.trim();
        f.classList.toggle('err', bad); if (bad) ok = false;
      });
      if (!ok) return;
      var lines = [];
      form.querySelectorAll('input,select,textarea').forEach(function (f) {
        if (f.name && f.value.trim() && f.name !== 'name' && f.name !== 'kontakt') {
          var label = f.closest('label');
          var txt = label ? label.firstChild.textContent.trim() : f.name;
          lines.push(txt + ': ' + f.value.trim());
        }
      });
      var body = 'Guten Tag,\n\n' + lines.join('\n') + '\n\nViele Grüße\n' + form.name.value + '\n' + form.kontakt.value;
      if (mail) {
        window.location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      }
      var msg = document.getElementById('ok');
      msg.textContent = 'Danke, ' + form.name.value + '! Ihre Anfrage ist vorbereitet. (Demo – in der fertigen Website geht die Anfrage direkt an uns.)';
      msg.classList.add('show');
      form.reset();
    });
  }

  var y = document.getElementById('jahr');
  if (y) y.textContent = new Date().getFullYear();
})();

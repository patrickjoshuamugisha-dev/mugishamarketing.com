// Mugisha: small helpers. The pages work without this file.
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // Let content ease in as it enters the screen.
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Contact form: say what is missing, next to the field.
  var form = document.querySelector('form[data-check]');
  if (form) {
    form.addEventListener('submit', function (ev) {
      var first = null;
      form.querySelectorAll('[required]').forEach(function (f) {
        var bad = !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
        f.setAttribute('aria-invalid', bad ? 'true' : 'false');
        if (bad && !first) first = f;
      });
      if (first) { ev.preventDefault(); first.focus(); }
    });
    form.addEventListener('input', function (ev) {
      if (ev.target.getAttribute('aria-invalid') === 'true' && ev.target.value.trim()) {
        ev.target.setAttribute('aria-invalid', 'false');
      }
    });
  }
})();

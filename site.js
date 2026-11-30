(function () {
  var BP = 900;
  var btn = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  if (!btn || !menu) return;
  function setOpen(o) {
    if (o) { menu.style.top = document.querySelector('.nav').getBoundingClientRect().bottom + 'px'; }
    menu.classList.toggle('open', o);
    btn.setAttribute('aria-expanded', o ? 'true' : 'false');
    btn.setAttribute('aria-label', o ? "Close menu" : "Open menu");
    document.documentElement.classList.toggle('menu-open', o);
  }
  btn.addEventListener('click', function () { setOpen(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a') && window.innerWidth <= BP) setOpen(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > BP) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
})();

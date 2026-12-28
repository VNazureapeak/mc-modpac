(function () {
  var saved = null;
  try { saved = localStorage.getItem('condanmc_theme'); } catch (e) {}
  if (saved === 'light') document.documentElement.setAttribute('data-theme', 'light');

  function updateBtn(btn) {
    if (!btn) return;
    var isLight = document.documentElement.getAttribute('data-theme') === 'light';
    btn.textContent = isLight ? 'Tối' : 'Sáng';
    btn.setAttribute('aria-label', isLight ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng');
  }

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Inject clean Light/Dark reading toggle into navbar
    var nav = document.querySelector('.nav-inner');
    var cta = nav && nav.querySelector('.nav-cta');
    if (nav) {
      var right = document.createElement('div');
      right.className = 'nav-right';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-btn';
      updateBtn(btn);
      btn.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        if (next === 'light') document.documentElement.setAttribute('data-theme', 'light');
        else document.documentElement.removeAttribute('data-theme');
        try { localStorage.setItem('condanmc_theme', next); } catch (e) {}
        updateBtn(btn);
      });
      right.appendChild(btn);
      if (cta) right.appendChild(cta);
      nav.appendChild(right);
    }

    // 2. Back-to-top button
    var btt = document.createElement('button');
    btt.type = 'button';
    btt.className = 'btt-btn';
    btt.textContent = '↑';
    btt.title = 'Lên đầu trang';
    btt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.body.appendChild(btt);
    window.addEventListener('scroll', function () {
      btt.classList.toggle('show', window.scrollY > 420);
    }, { passive: true });

    // 3. Click-to-copy for server address & commands
    var toast = document.createElement('div');
    toast.className = 'copy-toast';
    document.body.appendChild(toast);
    var tmr = null;
    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(tmr);
      tmr = setTimeout(function () { toast.classList.remove('show'); }, 1700);
    }
    document.querySelectorAll('code').forEach(function (el) {
      var txt = (el.textContent || '').trim();
      if (txt === 'sur.condanmc.online' || txt.indexOf('/') === 0) {
        el.classList.add('copyable');
        el.title = 'Bấm để sao chép';
        el.addEventListener('click', function () {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(txt).then(function () { showToast('Đã sao chép: ' + txt); });
          }
        });
      }
    });
  });
})();

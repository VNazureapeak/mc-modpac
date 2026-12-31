(function () {
  var saved = null;
  try { saved = localStorage.getItem('condanmc_theme'); } catch (e) {}
  if (saved === 'light') document.documentElement.setAttribute('data-theme', 'light');

  window.CDMC_ASSET_VER = '20261231_v14';
  window.CDMC_SPRITE = function (sp, size, meta) {
    var sz = size || 32;
    if (!Array.isArray(sp) || sp.length < 3) {
      return '<span class="mc-ico" style="width:' + sz + 'px;height:' + sz + 'px"></span>';
    }
    var cols = (meta && meta.cols) || 64;
    var ext = (meta && meta.ext) || 'webp';
    var denom = Math.max(1, cols - 1);
    var xp = (sp[1] / denom * 100).toFixed(4);
    var yp = (sp[2] / denom * 100).toFixed(4);
    var bs = cols * 100;
    return '<span class="mc-ico" style="width:' + sz + 'px;height:' + sz + 'px;background-image:url(sprites/atlas_' + sp[0] + '.' + ext + '?v=' + window.CDMC_ASSET_VER + ');background-size:' + bs + '% ' + bs + '%;background-position:' + xp + '% ' + yp + '%;"></span>';
  };

  function updateBtn(btn) {
    if (!btn) return;
    var isLight = document.documentElement.getAttribute('data-theme') === 'light';
    btn.textContent = isLight ? 'Giao diện: Tối' : 'Giao diện: Sáng';
    btn.setAttribute('aria-label', isLight ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng');
  }

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Theme toggle in sidebar footer
    var btn = document.getElementById('themeToggle');
    if (btn) {
      updateBtn(btn);
      btn.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        if (next === 'light') document.documentElement.setAttribute('data-theme', 'light');
        else document.documentElement.removeAttribute('data-theme');
        try { localStorage.setItem('condanmc_theme', next); } catch (e) {}
        updateBtn(btn);
      });
    }

    // 2. Mobile drawer navigation
    var sidebar = document.getElementById('dashSidebar');
    var backdrop = document.getElementById('dashBackdrop');
    var toggle = document.getElementById('menuToggle');
    function setDrawer(open) {
      if (!sidebar || !backdrop) return;
      sidebar.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    if (toggle) toggle.addEventListener('click', function () { setDrawer(!sidebar.classList.contains('open')); });
    if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setDrawer(false); });
    if (sidebar) {
      sidebar.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { setDrawer(false); });
      });
    }

    // 3. Back-to-top button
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

    // 4. Click-to-copy for server address & commands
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
    // 5. Active scroll-spy highlight for .toc-bar links
    var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc-bar a[href^="#"]'));
    if (tocLinks.length > 0) {
      var pairs = tocLinks.map(function (a) {
        var id = a.getAttribute('href').slice(1);
        return { a: a, el: document.getElementById(id) };
      }).filter(function (p) { return !!p.el; });
      var syncToc = function () {
        var y = window.scrollY + 120;
        var active = pairs[0];
        for (var i = 0; i < pairs.length; i++) {
          if (pairs[i].el.offsetTop <= y) active = pairs[i];
        }
        pairs.forEach(function (p) { p.a.classList.toggle('active', p === active); });
      };
      window.addEventListener('scroll', syncToc, { passive: true });
      syncToc();
    }
  });
})();

/* Translate menu (menu bar) + language note (footer).
   The menu opens the current page through Google Translate in the chosen language.
   The note links the hand-translated gospel pages. */
(function () {
  try {
    var LANGS = [
      ['es', 'Español'], ['fr', 'Français'], ['pt', 'Português'], ['de', 'Deutsch'],
      ['ar', 'العربية'], ['fa', 'فارسی'], ['fa-AF', 'دری (Dari)'], ['ja', '日本語'], ['zh-CN', '中文'],
      ['ko', '한국어'], ['ru', 'Русский']
    ];
    var MORE = [
      ['hi', 'हिन्दी (Hindi)'], ['gu', 'ગુજરાતી (Gujarati)'], ['pa', 'ਪੰਜਾਬੀ (Punjabi)'],
      ['ur', 'اردو (Urdu)'], ['ta', 'தமிழ் (Tamil)'], ['te', 'తెలుగు (Telugu)'],
      ['uz', 'Oʻzbek (Uzbek)'], ['tg', 'Тоҷикӣ (Tajik)'], ['ps', 'پښتو (Pashto)'],
      ['km', 'ខ្មែរ (Khmer)'], ['th', 'ไทย (Thai)'], ['bs', 'Bosanski (Bosnian)'],
      ['ha', 'Hausa'], ['tr', 'Türkçe (Turkish)']
    ];
    var host = location.hostname;
    var onProxy = /\.translate\.goog$/.test(host);
    var pageLang = (document.documentElement.lang || 'en').slice(0, 2);

    function proxyUrl(tl) {
      var base, params;
      if (onProxy) {
        base = location.protocol + '//' + host + location.pathname;
        params = new URLSearchParams(location.search);
      } else {
        var realHost = /thegospelvault\.com$/.test(host) ? host : 'thegospelvault.com';
        base = 'https://' + realHost.replace(/-/g, '--').replace(/\./g, '-') + '.translate.goog' + location.pathname;
        params = new URLSearchParams(location.search);
      }
      params.set('_x_tr_sl', 'en'); params.set('_x_tr_tl', tl);
      params.set('_x_tr_hl', tl); params.set('_x_tr_pto', 'wapp');
      return base + '?' + params.toString() + location.hash;
    }
    function originalUrl() {
      var p = new URLSearchParams(location.search);
      ['_x_tr_sl', '_x_tr_tl', '_x_tr_hl', '_x_tr_pto'].forEach(function (k) { p.delete(k); });
      var q = p.toString();
      return 'https://thegospelvault.com' + location.pathname + (q ? '?' + q : '') + location.hash;
    }

    /* ---- styles ---- */
    if (!document.getElementById('tgv-tr-style')) {
      var st = document.createElement('style'); st.id = 'tgv-tr-style';
      st.textContent =
        '.tgv-tr{position:relative;list-style:none}' +
        '.tgv-tr>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:5px;color:inherit;font-size:.95rem}' +
        '.tgv-tr>summary::-webkit-details-marker{display:none}' +
        '.tgv-tr>summary::after{content:"\\25BE";font-size:.7em;color:#C9A24B}' +
        '.tgv-tr[open]>summary,.tgv-tr>summary:hover{color:#E3C77E}' +
        '.tgv-tr-menu{position:absolute;right:0;top:100%;z-index:1000;display:block!important;list-style:none;margin:10px 0 0;padding:8px 0;' +
        'background:#16263a;border:1px solid rgba(201,162,75,.35);border-radius:6px;min-width:190px;max-height:70vh;overflow-y:auto;box-shadow:0 8px 24px rgba(0,0,0,.35)}' +
        '.tgv-tr-menu li{display:block;margin:0}' +
        '.tgv-tr-menu a{display:block;padding:8px 16px;font-size:.88rem;color:#F4EFE4;text-decoration:none;border:none;white-space:nowrap}' +
        '.tgv-tr-menu a:hover{color:#E3C77E;background:rgba(201,162,75,.08)}' +
        '.tgv-tr-menu .tgv-tr-head{padding:10px 16px 4px;font-size:.72rem;letter-spacing:.06em;text-transform:uppercase;color:#C9A24B;border-top:1px solid rgba(201,162,75,.25);margin-top:6px}' +
        '.tgv-tr-menu .tgv-tr-hint{padding:8px 16px 4px;font-size:.72rem;opacity:.7;color:#F4EFE4;white-space:normal;border-top:1px solid rgba(201,162,75,.25);margin-top:6px}';
      document.head.appendChild(st);
    }

    /* ---- menu-bar dropdown ---- */
    var search = document.querySelector('li.nav-search');
    var navUl = search ? search.parentNode : document.querySelector('.main-nav ul, .gv-topnav ul');
    if (navUl && !document.querySelector('.tgv-tr')) {
      var li = document.createElement('li');
      var d = document.createElement('details'); d.className = 'tgv-tr';
      var s = document.createElement('summary'); s.textContent = 'Translate';
      s.setAttribute('aria-label', 'Translate this page');
      var ul = document.createElement('ul'); ul.className = 'tgv-tr-menu';
      if (onProxy) {
        var o = document.createElement('li'); o.innerHTML = '<a href="' + originalUrl() + '">English (original)</a>'; ul.appendChild(o);
      }
      function addLang(l) {
        var it = document.createElement('li');
        var a = document.createElement('a'); a.href = proxyUrl(l[0]); a.textContent = l[1];
        a.setAttribute('lang', l[0]); a.setAttribute('rel', 'nofollow');
        it.appendChild(a); ul.appendChild(it);
      }
      LANGS.forEach(addLang);
      var mh = document.createElement('li'); mh.className = 'tgv-tr-head'; mh.textContent = 'More languages';
      ul.appendChild(mh);
      MORE.forEach(addLang);
      var h = document.createElement('li'); h.className = 'tgv-tr-hint';
      h.textContent = 'Machine translation by Google. Scripture wording may differ from your Bible.';
      ul.appendChild(h);
      d.appendChild(s); d.appendChild(ul); li.appendChild(d);
      navUl.insertBefore(li, search || null);
      document.addEventListener('click', function (e) { if (!d.contains(e.target)) d.removeAttribute('open'); });
    }


    /* ---- keep the site name and text-size buttons from being translated ---- */
    function protect() {
      document.querySelectorAll('.brand, .gv-brand, .noTag, .tgv-tr > summary').forEach(function (el) {
        el.setAttribute('translate', 'no'); el.classList.add('notranslate');
      });
    }
    protect(); setTimeout(protect, 600);

    /* ---- footer note (English pages only) ---- */
    if (pageLang === 'en' && !onProxy && !document.querySelector('.tgv-lang-note')) {
      var p = document.createElement('p');
      p.className = 'tgv-lang-note';
      p.setAttribute('style', 'margin:1rem auto 0;max-width:720px;font-size:.82rem;opacity:.85;text-align:center;line-height:1.6');
      p.innerHTML = 'Reading in another language? Use <strong>Translate</strong> in the menu bar to read any page in your language.<br>' +
        'The gospel, carefully translated with your Bible: ' +
        '<a href="/es/he-aqui-el-cordero/" lang="es" hreflang="es">Espa&ntilde;ol</a> &middot; ' +
        '<a href="/fr/voici-l-agneau/" lang="fr" hreflang="fr">Fran&ccedil;ais</a> &middot; ' +
        '<a href="/pt/eis-o-cordeiro/" lang="pt" hreflang="pt">Portugu&ecirc;s</a> &middot; ' +
        '<a href="/de/siehe-das-lamm-gottes/" lang="de" hreflang="de">Deutsch</a>';
      var f = document.querySelector('footer.site-footer .container') || document.querySelector('footer') || document.body;
      f.appendChild(p);
    }
  } catch (e) {}
})();

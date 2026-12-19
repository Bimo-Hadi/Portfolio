/* ==========================================================================
   app.js — tanpa dependensi, tanpa build. Bisa dibuka langsung dari index.html.
   ========================================================================== */
(function () {
  'use strict';

  var S = window.SITE;
  var UI = window.UI_STRINGS;

  /* ---------- Util ---------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* abaikan */ } }
  };

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function icon(name, size) {
    size = size || 20;
    return '<svg class="i" width="' + size + '" height="' + size + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }

  /* ---------- State ---------- */
  var savedLang = store.get('lang');
  var state = {
    lang: (savedLang === 'id' || savedLang === 'en') ? savedLang :
          (String(navigator.language || 'id').toLowerCase().indexOf('id') === 0 ? 'id' : 'en'),
    page: 'about',
    pf: { track: S.tracks[0].id, cat: 'all', q: '' },
    bl: { cat: 'all', q: '' },
    counted: false
  };

  var PAGES = ['about', 'experiences', 'organizations', 'resume', 'portfolio', 'blog', 'contact'];
  var ACCENTS = ['iris', 'mint', 'amber', 'rose'];

  /* Ambil teks dua bahasa: { id, en } atau string biasa */
  function tr(v) {
    if (v && typeof v === 'object' && !Array.isArray(v)) return v[state.lang] != null ? v[state.lang] : v.id;
    return v;
  }
  /* Ambil teks UI dari kamus, contoh: ui('nav.about') */
  function ui(path) {
    function dig(lang) {
      return path.split('.').reduce(function (o, k) { return o && o[k] != null ? o[k] : null; }, UI[lang]);
    }
    var v = dig(state.lang);
    return v != null ? v : dig('id');
  }

  function locale() { return state.lang === 'id' ? 'id-ID' : 'en-US'; }
  function fmtDate(iso, opts) {
    // Boleh berupa teks dua bahasa {id, en}, mis. untuk "Tidak ingin disebutkan"
    if (iso && typeof iso === 'object') return tr(iso);
    // Bukan format YYYY-MM-DD: tampilkan apa adanya
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso))) return iso;
    var d = new Date(iso + 'T00:00:00');
    try { return new Intl.DateTimeFormat(locale(), opts).format(d); } catch (e) { return iso; }
  }

  /* ---------- Teks statis (data-i18n) ---------- */
  function applyStatic() {
    document.documentElement.lang = state.lang;
    $$('[data-i18n]').forEach(function (el) { el.textContent = ui(el.getAttribute('data-i18n')); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', ui(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-placeholder]').forEach(function (el) { el.setAttribute('placeholder', ui(el.getAttribute('data-i18n-placeholder'))); });

    document.title = tr(S.seo.title);
    var meta = $('meta[name="description"]');
    if (meta) meta.setAttribute('content', tr(S.seo.description));
    var og = $('meta[property="og:title"]');
    if (og) og.setAttribute('content', tr(S.seo.title));

    // Tombol sidebar mobile
    var sb = $('#sidebar');
    $('#sidebar-toggle-label').textContent = ui(sb.classList.contains('is-open') ? 'sidebar.hide' : 'sidebar.show');

    updateTools();
  }

  /* ---------- Sidebar ---------- */
  function renderSidebar() {
    var p = S.profile;
    $('#s-name').textContent = p.name;
    $('#s-avatar').src = p.avatar;
    $('#s-status').textContent = tr(p.status);
    $('#s-roles-sr').textContent = (p.roles[state.lang] || p.roles.id).join(', ');

    var items = [
      { ic: 'mail',     label: ui('sidebar.email'),    val: p.email, href: 'mailto:' + p.email },
      { ic: 'map-pin',  label: ui('sidebar.location'), val: tr(p.location) }
    ];
    $('#s-contacts').innerHTML = items.map(function (it) {
      var v = it.href
        ? '<a class="contacts__value" href="' + esc(it.href) + '">' + esc(it.val) + '</a>'
        : '<span class="contacts__value">' + esc(it.val) + '</span>';
      return '<li><span class="contacts__icon">' + icon(it.ic, 18) + '</span>' +
             '<span class="contacts__text"><span class="contacts__label">' + esc(it.label) + '</span>' + v + '</span></li>';
    }).join('');

    $('#s-socials').innerHTML = p.social.map(function (s) {
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.label) + '" title="' + esc(s.label) + '">' + icon(s.icon, 18) + '</a></li>';
    }).join('');
  }

  /* Efek mengetik pada peran */
  var typer = { t: null };
  function startTyping() {
    clearTimeout(typer.t);
    var el = $('#typed');
    var roles = S.profile.roles[state.lang] || S.profile.roles.id;
    if (reduced) { el.textContent = roles[0]; return; }
    var ri = 0, ci = 0, del = false;
    (function tick() {
      var word = roles[ri];
      el.textContent = word.slice(0, ci);
      var delay = del ? 32 : 68;
      if (!del && ci === word.length) { del = true; delay = 1700; }
      else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; delay = 380; }
      ci += del ? -1 : 1;
      typer.t = setTimeout(tick, delay);
    })();
  }

  /* ---------- About ---------- */
  function renderAbout() {
    $('#about-text').innerHTML = S.about.paragraphs.map(function (p) { return '<p>' + rich(tr(p)) + '</p>'; }).join('');
    var hl = S.about.highlights || [];
    $('#block-highlights').hidden = hl.length === 0;
    $('#about-points').innerHTML = hl.map(function (h) { return '<li>' + rich(tr(h)) + '</li>'; }).join('');

    $('#about-stats').innerHTML = S.about.stats.map(function (s) {
      var shown = state.counted || reduced ? s.value : 0;
      return '<li><div class="stats__value"><span data-count="' + s.value + '">' + shown + '</span>' + esc(s.suffix) + '</div>' +
             '<div class="stats__label">' + esc(tr(s.label)) + '</div></li>';
    }).join('');

    // Dua bidang: Programming dan Wet Lab Biology
    $('#about-duo').innerHTML = S.tracks.map(function (t) {
      return '<article class="dcard">' +
        '<div class="dcard__head"><span class="dcard__icon">' + icon(t.icon, 22) + '</span><h4>' + esc(tr(t.name)) + '</h4></div>' +
        '<p>' + esc(tr(t.blurb)) + '</p>' +
        '<ul class="dcard__list">' + t.offers.map(function (o) {
          return '<li>' + icon('check', 16) + '<span>' + esc(tr(o)) + '</span></li>';
        }).join('') + '</ul>' +
        '<a class="btn btn--ghost btn--small" href="#portfolio/' + esc(t.id) + '"><span>' + esc(ui('about.viewProjects')) + '</span>' + icon('arrow-right', 16) + '</a>' +
      '</article>';
    }).join('');

    // Bagian testimoni disembunyikan kalau datanya kosong
    var testi = S.testimonials || [];
    $('#block-testi').hidden = testi.length === 0;
    $('#about-testi').innerHTML = testi.map(function (t, i) {
      return '<li><button type="button" class="tcard" data-testi="' + i + '">' +
        '<span class="tcard__who"><span class="tcard__avatar" aria-hidden="true">' + esc(t.initials) + '</span>' +
        '<span><span class="tcard__name">' + esc(t.name) + '</span><span class="tcard__role">' + esc(tr(t.role)) + '</span></span></span>' +
        '<span class="tcard__text">' + esc(tr(t.text)) + '</span></button></li>';
    }).join('');

    $('#about-stack').innerHTML = S.tracks.map(function (t) {
      return '<div class="stackgroup"><h4 class="stackgroup__title"><span class="track__icon">' + icon(t.icon, 18) + '</span>' + esc(tr(t.name)) + '</h4>' +
        '<ul class="chips chips--static">' + (S.stack[t.id] || []).map(function (s) {
          return '<li class="chip">' + esc(tr(s)) + '</li>';
        }).join('') + '</ul></div>';
    }).join('');
  }

  function runCounters() {
    if (state.counted) return;
    state.counted = true;
    $$('[data-count]').forEach(function (el) {
      var target = Number(el.getAttribute('data-count'));
      if (reduced) { el.textContent = target; return; }
      var start = null, dur = 1200;
      function frame(now) {
        if (start === null) start = now;
        var p = Math.min(1, (now - start) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  /* ---------- Resume ---------- */
  /* ---------- Entri timeline (dipakai Resume, Pengalaman, dan Organisasi) ---------- */
  function tags(list) {
    return list && list.length
      ? '<ul class="timeline__tags">' + list.map(function (t) { return '<li class="mini">' + esc(tr(t)) + '</li>'; }).join('') + '</ul>'
      : '';
  }
  /* Teks dengan penanda **tebal**: di-escape dulu, baru penandanya diubah jadi <strong> */
  function rich(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }
  /* Isi entri: daftar poin (points) bila ada, kalau tidak paragraf biasa (text) */
  function body(x) {
    if (x.points && x.points.length) {
      return '<ul class="points">' + x.points.map(function (p) { return '<li>' + rich(tr(p)) + '</li>'; }).join('') + '</ul>';
    }
    return x.text ? '<p class="timeline__text">' + rich(tr(x.text)) + '</p>' : '';
  }
  /* Rotasi: sub-bagian di dalam satu entri (dipakai magang dengan beberapa penempatan) */
  function rotations(x, withPhotos, compact) {
    if (!x.rotations || !x.rotations.length) return '';
    return '<div class="rots"><p class="rots__head">' + esc(ui('experiences.rotations')) + ' \u00b7 ' + x.rotations.length + '</p>' +
      '<ol class="rots__list">' + x.rotations.map(function (r) {
        if (compact && r.brief) {
          return '<li><div class="rots__main"><h5 class="rots__name">' + esc(tr(r.name)) + '</h5>' +
            '<ul class="points"><li>' + rich(tr(r.brief)) + '</li></ul></div></li>';
        }
        var ph = withPhotos && r.photo
          ? '<img class="rots__photo" src="' + esc(r.photo.src) + '" alt="' + esc(tr(r.photo.alt)) + '" width="' + r.photo.w + '" height="' + r.photo.h + '" loading="lazy" decoding="async">'
          : '';
        return '<li' + (ph ? ' class="has-photo"' : '') + '>' + ph + '<div class="rots__main"><h5 class="rots__name">' + esc(tr(r.name)) + '</h5>' +
          '<ul class="points">' + (r.points || []).map(function (pt) { return '<li>' + rich(tr(pt)) + '</li>'; }).join('') + '</ul></div></li>';
      }).join('') + '</ol></div>';
  }
  function timelineItems(list, withPhotos, compact) {
    return list.map(function (x) {
      return '<li><span class="timeline__period">' + esc(tr(x.period)) + '</span>' +
             '<h4>' + esc(tr(x.title)) + '</h4><p class="timeline__org">' + esc(tr(x.org)) + '</p>' +
             body(x) + rotations(x, withPhotos, compact) + tags(x.tags) + '</li>';
    }).join('');
  }

  function renderResume() {
    var tl = function (list) { return timelineItems(list, false, true); };
    function head(t, text, id) {
      return '<h4 class="track__title"' + (id ? ' id="' + id + '"' : '') + '><span class="track__icon">' + icon(t.icon, 18) + '</span>' + esc(text) + '</h4>';
    }

    // Pengalaman dibagi per bidang: Programming dan Wet Lab Biology
    $('#r-exp').innerHTML = S.tracks.map(function (t) {
      var items = S.experience.filter(function (x) { return x.track === t.id; });
      return '<section class="track" aria-labelledby="h-exp-' + esc(t.id) + '">' +
        head(t, tr(t.expTitle), 'h-exp-' + t.id) +
        '<ol class="timeline">' + tl(items) + '</ol></section>';
    }).join('');

    // Organisasi dan kegiatan (di luar dua bidang), disembunyikan bila datanya kosong
    var orgs = S.organizations || [];
    $('#block-org').hidden = orgs.length === 0;
    $('#r-org').innerHTML = tl(orgs);

    $('#r-edu').innerHTML = tl(S.education);

    // Penghargaan dan sertifikasi: daftar singkat dengan baris keterangan
    function entries(list, line) {
      return list.map(function (x) {
        return '<li><strong>' + esc(tr(x.title)) + '</strong><span>' + esc(line(x)) + '</span></li>';
      }).join('');
    }
    var awards = S.awards || [], certs = S.certifications || [];
    $('#block-recog').hidden = awards.length === 0 && certs.length === 0;
    $('#block-awards').hidden = awards.length === 0;
    $('#block-certs').hidden = certs.length === 0;
    $('#r-awards').innerHTML = entries(awards, function (a) { return tr(a.by) + (a.year ? ' · ' + a.year : ''); });
    $('#r-certs').innerHTML = entries(certs, function (c) { return tr(c.issuer); });

    var skillsHtml = S.tracks.map(function (t) {
      return '<section class="track">' + head(t, tr(t.name)) +
        '<ul class="chips chips--static">' + (S.skills[t.id] || []).map(function (s) {
          return '<li class="chip">' + esc(tr(s)) + '</li>';
        }).join('') + '</ul></section>';
    }).join('');
    var langs = S.languages || [];
    if (langs.length) {
      skillsHtml += '<section class="track track--wide">' + head({ icon: 'globe' }, ui('resume.languages')) +
        '<ul class="chips chips--static">' + langs.map(function (l) {
          return '<li class="chip"><strong>' + esc(tr(l.name)) + '</strong> · ' + esc(tr(l.level)) + '</li>';
        }).join('') + '</ul></section>';
    }
    $('#r-skills').innerHTML = skillsHtml;
  }

  /* ---------- Halaman Pengalaman ---------- */
  /* Entri dikelompokkan per jenis (kind); urutan kelompok tetap supaya kerja formal tampil lebih dulu. */
  var EXP_KINDS = ['work', 'research', 'teaching', 'coursework'];

  function statList(list) {
    return (list || []).map(function (s2) {
      return '<li><span class="stats__value">' + esc(tr(s2.value)) + '</span>' +
             '<span class="stats__label">' + esc(tr(s2.label)) + '</span></li>';
    }).join('');
  }

  function renderExperiences() {
    var groups = EXP_KINDS.map(function (k) {
      return { kind: k, items: S.experience.filter(function (x) { return x.kind === k; }) };
    }).filter(function (g) { return g.items.length; });

    $('#x-stats').innerHTML = statList(S.experienceStats);
    $('#x-stats').hidden = !(S.experienceStats || []).length;

    $('#x-groups').innerHTML = groups.map(function (g) {
      return '<section class="block" aria-labelledby="h-x-' + esc(g.kind) + '">' +
        '<h3 class="block__title block__title--icon" id="h-x-' + esc(g.kind) + '">' +
        icon(({ work: 'briefcase', research: 'flask', teaching: 'book', coursework: 'grid' })[g.kind], 20) +
        '<span>' + esc(ui('experiences.' + g.kind)) + '</span>' +
        '<span class="block__count">' + g.items.length + '</span></h3>' +
        '<ol class="timeline timeline--rich">' + timelineItems(g.items, true) + '</ol></section>';
    }).join('') +
      '<p class="note note--estimate">' + esc(ui('experiences.estimate')) + '</p>';
  }

  /* ---------- Halaman Organisasi ---------- */
  function renderOrganizations() {
    var orgs = S.organizations || [], awards = S.awards || [];
    $('#o-stats').innerHTML = statList(S.orgStats);
    $('#o-stats').hidden = !(S.orgStats || []).length;
    $('#block-org-list').hidden = orgs.length === 0;
    $('#o-list').innerHTML = timelineItems(orgs);
    $('#block-org-awards').hidden = awards.length === 0;
    $('#o-awards').innerHTML = awards.map(function (a) {
      return '<li><strong>' + esc(tr(a.title)) + '</strong><span>' + esc(tr(a.by)) + (a.year ? ' \u00b7 ' + esc(a.year) : '') + '</span></li>';
    }).join('');
  }

  /* ---------- Chip filter (dipakai Portofolio & Blog) ---------- */
  function renderChips(container, cats, labelPrefix, current, onPick) {
    container.innerHTML = cats.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + c + '" aria-pressed="' + (c === current) + '">' + esc(ui(labelPrefix + '.' + c)) + '</button>';
    }).join('');
    $$('.chip', container).forEach(function (b) {
      b.addEventListener('click', function () { onPick(b.getAttribute('data-cat')); });
    });
  }

  /* ---------- Portofolio ---------- */
  function trackById(id) {
    return S.tracks.filter(function (t) { return t.id === id; })[0] || S.tracks[0];
  }
  function projectsOf(trackId) {
    return S.projects.filter(function (p) { return p.track === trackId; });
  }

  // Tombol pilih bidang (Programming / Wet Lab Biology) beserta jumlah proyek
  function renderPortfolioTracks() {
    var box = $('#p-tracks');
    box.innerHTML = S.tracks.map(function (t) {
      return '<button type="button" data-track="' + esc(t.id) + '" aria-pressed="' + (t.id === state.pf.track) + '">' +
        icon(t.icon, 20) + '<span class="trackswitch__name">' + esc(tr(t.name)) + '</span>' +
        '<span class="trackswitch__count">' + projectsOf(t.id).length + '</span></button>';
    }).join('');
    $$('button', box).forEach(function (b) {
      b.addEventListener('click', function () { setPortfolioTrack(b.getAttribute('data-track'), true); });
    });
  }

  function setPortfolioTrack(id, updateHash) {
    state.pf.track = trackById(id).id;
    state.pf.cat = 'all';
    renderPortfolio();
    // Perbarui alamat supaya bidang yang dipilih bisa dibagikan, tanpa menggulir halaman
    if (updateHash && window.history && history.replaceState) history.replaceState(null, '', '#portfolio/' + state.pf.track);
  }

  function renderPortfolio() {
    renderPortfolioTracks();
    renderPortfolioChips();
    renderPortfolioGrid();
  }

  // Kategori diambil dari proyek pada bidang yang aktif, jadi tidak perlu daftar tetap
  function renderPortfolioChips() {
    var cats = ['all'];
    projectsOf(state.pf.track).forEach(function (p) { if (cats.indexOf(p.category) < 0) cats.push(p.category); });
    renderChips($('#p-chips'), cats, 'portfolio', state.pf.cat, function (c) {
      state.pf.cat = c; renderPortfolioChips(); renderPortfolioGrid();
    });
  }

  function renderPortfolioGrid() {
    var q = state.pf.q.trim().toLowerCase();
    var list = projectsOf(state.pf.track).filter(function (p) {
      if (state.pf.cat !== 'all' && p.category !== state.pf.cat) return false;
      if (!q) return true;
      var hay = [tr(p.title), tr(p.summary), ui('portfolio.' + p.category), p.tech.join(' ')].join(' ').toLowerCase();
      return hay.indexOf(q) > -1;
    });
    $('#p-grid').innerHTML = list.map(function (p) {
      return '<li><button type="button" class="pcard" data-project="' + esc(p.id) + '">' +
        '<span class="pcard__img"><img src="' + esc(p.cover) + '" alt="" loading="lazy" width="800" height="500"></span>' +
        '<span class="pcard__body"><span class="pcard__title">' + esc(tr(p.title)) + '</span>' +
        '<span class="pcard__meta"><span class="tag">' + esc(ui('portfolio.' + p.category)) + '</span><span>' + esc(tr(p.summary)) + '</span></span></span>' +
        '</button></li>';
    }).join('');
    var empty = $('#p-empty');
    empty.textContent = ui('portfolio.empty');
    empty.hidden = list.length > 0;
  }

  /* Deskripsi panjang boleh dipecah jadi paragraf dengan baris kosong ("\n\n") di data.js */
  function descParagraphs(text) {
    return String(text).split(/\n\s*\n/).map(function (blk) {
      var lines = blk.trim().split('\n');
      if (lines.every(function (l) { return /^-\s/.test(l); })) {
        return '<ul class="points">' + lines.map(function (l) { return '<li>' + rich(l.replace(/^-\s+/, '')) + '</li>'; }).join('') + '</ul>';
      }
      return '<p>' + rich(blk.trim()) + '</p>';
    }).join('');
  }

  function openProject(id, trigger) {
    var p = S.projects.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    var t = trackById(p.track);
    var links = '';
    if (p.links && p.links.demo) links += '<a class="btn" href="' + esc(p.links.demo) + '" target="_blank" rel="noopener">' + icon('external', 18) + '<span>' + esc(ui('portfolio.demo')) + '</span></a>';
    if (p.links && p.links.repo) links += '<a class="btn btn--ghost" href="' + esc(p.links.repo) + '" target="_blank" rel="noopener">' + icon('github', 18) + '<span>' + esc(ui('portfolio.repo')) + '</span></a>';
    var hl = (p.highlights || []).map(function (h) {
      return '<li><strong>' + esc(tr(h.value)) + '</strong><span>' + esc(tr(h.label)) + '</span></li>';
    }).join('');
    // Daftar repositori tambahan (links.repos), untuk proyek dengan banyak repo
    var repos = ((p.links && p.links.repos) || []).map(function (r) {
      return '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + icon('github', 18) + '<span>' + esc(tr(r.label)) + '</span></a></li>';
    }).join('');
    // Galeri foto (opsional): p.gallery = [{ src, w, h, alt, caption }], dibuka lebih besar lewat lightbox
    var shots = p.gallery || [];
    var gal = shots.map(function (g) {
      var size = g.w && g.h ? ' width="' + g.w + '" height="' + g.h + '"' : '';
      return '<li class="gallery__item' + (g.wide ? ' gallery__item--wide' : '') + '"><figure>' +
        '<button type="button" class="gallery__btn" aria-haspopup="dialog">' +
          '<img src="' + esc(g.src) + '" alt="' + esc(g.alt ? tr(g.alt) : '') + '"' + size + ' loading="lazy" decoding="async">' +
        '</button>' +
        (g.caption ? '<figcaption>' + esc(tr(g.caption)) + '</figcaption>' : '') +
      '</figure></li>';
    }).join('');
    var gcols = shots.length <= 1 ? 1 : (shots.length === 2 || shots.length === 4) ? 2 : 3;
    // Sampul foto/gambar bisa dibuka lebih besar (lightbox); ilustrasi SVG tidak perlu
    var coverImg = '<img src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt ? tr(p.coverAlt) : '') + '">';
    var cover = /\.svg(\?|#|$)/i.test(p.cover) ? coverImg :
      '<button type="button" class="mbody__zoom" aria-haspopup="dialog">' + coverImg + '</button>';
    openModal(
      '<div class="mbody mbody--split">' +
        '<div class="mbody__img">' + cover + '</div>' +
        '<div class="mbody__text">' +
          '<h2 id="m-title">' + esc(tr(p.title)) + '</h2>' +
          '<div class="mbody__meta"><span class="tag">' + esc(ui('portfolio.' + p.category)) + '</span><span>' + esc(tr(t.name)) + '</span><span>' + esc(ui('portfolio.year')) + ' ' + p.year + '</span></div>' +
          '<div class="prose">' + descParagraphs(tr(p.description)) + '</div>' +
          (hl ? '<ul class="hl">' + hl + '</ul>' : '') +
          '<h3>' + esc(tr(t.toolsLabel)) + '</h3>' +
          '<ul class="chips chips--static">' + p.tech.map(function (t) { return '<li class="chip">' + esc(t) + '</li>'; }).join('') + '</ul>' +
          (repos ? '<h3>' + esc(ui('portfolio.repos')) + '</h3><ul class="repos">' + repos + '</ul>' : '') +
          (links ? '<div class="mbody__actions">' + links + '</div>' : '') +
        '</div>' +
      '</div>' +
      // Galeri di luar grid dua kolom, supaya gambar sampul yang sticky tidak menimpa foto saat modal di-scroll
      (gal ? '<section class="mbody__gallery" aria-labelledby="m-gallery"><h3 id="m-gallery">' + esc(ui('portfolio.gallery')) + '</h3>' +
             '<ul class="gallery gallery--c' + gcols + '">' + gal + '</ul></section>' : ''), trigger);
  }

  /* ---------- Blog ---------- */
  function renderBlogChips() {
    var cats = ['all'];
    S.posts.forEach(function (p) { if (cats.indexOf(p.category) < 0) cats.push(p.category); });
    if (cats.indexOf(state.bl.cat) < 0) state.bl.cat = 'all';
    renderChips($('#b-chips'), cats, 'blog', state.bl.cat, function (c) {
      state.bl.cat = c; renderBlogChips(); renderBlogList();
    });
  }

  function renderBlogList() {
    var q = state.bl.q.trim().toLowerCase();
    var posts = S.posts.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var list = posts.filter(function (p) {
      if (state.bl.cat !== 'all' && p.category !== state.bl.cat) return false;
      if (!q) return true;
      return [tr(p.title), tr(p.excerpt), ui('blog.' + p.category)].join(' ').toLowerCase().indexOf(q) > -1;
    });
    $('#b-list').innerHTML = list.map(function (p) {
      return '<li><button type="button" class="post" data-post="' + esc(p.id) + '">' +
        '<span class="post__img"><img src="' + esc(p.cover) + '" alt="" loading="lazy" width="800" height="450"></span>' +
        '<span class="post__text">' +
          '<span class="post__meta"><span class="tag">' + esc(ui('blog.' + p.category)) + '</span>' +
          '<time datetime="' + esc(p.date) + '">' + esc(fmtDate(p.date, { day: 'numeric', month: 'long', year: 'numeric' })) + '</time>' +
          '<span>' + p.minutes + ' ' + esc(ui('blog.minutes')) + '</span></span>' +
          '<span class="post__title" style="display:block">' + esc(tr(p.title)) + '</span>' +
          '<span class="post__excerpt" style="display:block">' + esc(tr(p.excerpt)) + '</span>' +
        '</span></button></li>';
    }).join('');
    var empty = $('#b-empty');
    empty.textContent = ui('blog.empty');
    empty.hidden = list.length > 0;
    // Tautan BlogSpot: tampil hanya kalau S.blogLink.url diisi di data.js
    var ext = S.blogLink && S.blogLink.url;
    $('#b-ext').hidden = !ext;
    if (ext) $('#b-ext-link').href = S.blogLink.url;
  }

  function openPost(id, trigger) {
    var p = S.posts.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    var paras = tr(p.content) || [];
    openModal(
      '<div class="mbody mbody--blog">' +
        '<div class="mbody__img"><img src="' + esc(p.cover) + '" alt=""></div>' +
        '<div class="mbody__text">' +
          '<h2 id="m-title">' + esc(tr(p.title)) + '</h2>' +
          '<div class="mbody__meta"><span class="tag">' + esc(ui('blog.' + p.category)) + '</span>' +
          '<time datetime="' + esc(p.date) + '">' + esc(fmtDate(p.date, { day: 'numeric', month: 'long', year: 'numeric' })) + '</time>' +
          '<span>' + p.minutes + ' ' + esc(ui('blog.minutes')) + '</span></div>' +
          '<div class="prose">' + paras.map(function (t) { return '<p>' + rich(t) + '</p>'; }).join('') + '</div>' +
        '</div>' +
      '</div>', trigger);
  }

  function openTestimonial(i, trigger) {
    var t = S.testimonials[i];
    if (!t) return;
    openModal(
      '<div class="mbody mbody--quote"><div class="mbody__text">' +
        '<div class="tcard__who"><span class="tcard__avatar" aria-hidden="true">' + esc(t.initials) + '</span>' +
        '<span><h2 id="m-title" style="font-size:1.15rem;letter-spacing:0">' + esc(t.name) + '</h2><span class="tcard__role">' + esc(tr(t.role)) + '</span></span></div>' +
        '<p class="quote__text">' + esc(tr(t.text)) + '</p>' +
      '</div></div>', trigger);
  }

  /* ---------- Modal ---------- */
  var modal = $('#modal');
  var lastTrigger = null;

  function openModal(html, trigger) {
    lastTrigger = trigger || document.activeElement;
    $('#modal-body').innerHTML = html;
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
    $('#modal-body').scrollTop = 0;
  }
  function closeModal() {
    if (modal.open) modal.close();
  }
  modal.addEventListener('close', function () {
    $('#modal-body').innerHTML = '';
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
  });
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  $('#modal-close').addEventListener('click', closeModal);

  /* ---------- Pratinjau foto (lightbox) untuk galeri proyek ---------- */
  var lightbox = $('#lightbox');
  var lbTrigger = null;
  function openLightbox(btn) {
    var img = btn.querySelector('img');
    var cap = btn.parentNode.querySelector('figcaption');
    lbTrigger = btn;
    $('#lightbox-img').src = img.getAttribute('src');
    $('#lightbox-img').alt = img.alt;
    $('#lightbox-cap').textContent = cap ? cap.textContent : '';
    $('#lightbox-cap').hidden = !cap;
    lightbox.setAttribute('aria-label', img.alt);
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
    else lightbox.setAttribute('open', '');
  }
  function closeLightbox() {
    if (lightbox.open) lightbox.close();
  }
  lightbox.addEventListener('close', function () {
    $('#lightbox-img').removeAttribute('src');
    if (lbTrigger && document.contains(lbTrigger)) lbTrigger.focus();
  });
  lightbox.addEventListener('click', closeLightbox);
  $('#modal-body').addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.gallery__btn, .mbody__zoom') : null;
    if (b) openLightbox(b);
  });

  /* ---------- Kontak ---------- */
  function renderContact() {
    var p = S.profile;
    var a = $('#c-email');
    a.textContent = p.email;
    a.href = 'mailto:' + p.email;
    $('#c-wa').hidden = true;
    $('#c-reply').textContent = tr(S.contact.replyTime);
    $('#c-links').innerHTML = (p.social || []).map(function (s) {
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + icon(s.icon, 18) + '<span>' + esc(s.label) + '</span></a></li>';
    }).join('');
  }

  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 3600);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-100px;opacity:0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  var form = $('#contact-form');
  var fields = {
    name:    { el: $('#f-name'),    err: $('#e-name'),    msg: 'contact.errName',    ok: function (v) { return v.trim().length > 0; } },
    email:   { el: $('#f-email'),   err: $('#e-email'),   msg: 'contact.errEmail',   ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } },
    message: { el: $('#f-message'), err: $('#e-message'), msg: 'contact.errMessage', ok: function (v) { return v.trim().length >= 10; } }
  };

  function validateField(key) {
    var f = fields[key];
    var good = f.ok(f.el.value);
    f.el.setAttribute('aria-invalid', good ? 'false' : 'true');
    f.err.hidden = good;
    f.err.textContent = good ? '' : ui(f.msg);
    return good;
  }

  Object.keys(fields).forEach(function (k) {
    fields[k].el.addEventListener('blur', function () { if (fields[k].el.value) validateField(k); });
    fields[k].el.addEventListener('input', function () { if (fields[k].el.getAttribute('aria-invalid') === 'true') validateField(k); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstBad = null;
    Object.keys(fields).forEach(function (k) {
      if (!validateField(k) && !firstBad) firstBad = fields[k].el;
    });
    if (firstBad) { firstBad.focus(); return; }

    var data = {
      name: fields.name.el.value.trim(),
      email: fields.email.el.value.trim(),
      subject: $('#f-subject').value.trim() || ui('contact.defaultSubject'),
      message: fields.message.el.value.trim()
    };

    function viaMailto() {
      var body = data.message + '\n\n— ' + data.name + ' (' + data.email + ')';
      window.location.href = 'mailto:' + S.profile.email + '?subject=' + encodeURIComponent(data.subject) + '&body=' + encodeURIComponent(body);
      toast(ui('contact.sentMail'));
      form.reset();
    }

    if (S.contact.endpoint) {
      var btn = $('#f-submit');
      var label = $('span', btn);
      var old = label.textContent;
      btn.disabled = true; label.textContent = ui('contact.sending');
      fetch(S.contact.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        toast(ui('contact.sent')); form.reset();
      }).catch(function () {
        toast(ui('contact.failed'));
      }).then(function () {
        btn.disabled = false; label.textContent = old;
      });
    } else {
      viaMailto();
    }
  });

  $('#c-copy').addEventListener('click', function () {
    copyText(S.profile.email).then(function () { toast(ui('contact.copied')); }, function () { toast(S.profile.email); });
  });

  /* ---------- Tema, bahasa, aksen ---------- */
  var root = document.documentElement;

  function updateTools() {
    var theme = root.getAttribute('data-theme');
    var accent = root.getAttribute('data-accent');
    var tbtn = $('#t-theme');
    tbtn.setAttribute('aria-label', ui(theme === 'dark' ? 'tools.toLight' : 'tools.toDark'));
    tbtn.setAttribute('title', tbtn.getAttribute('aria-label'));
    $('#t-theme-icon').setAttribute('href', theme === 'dark' ? '#i-sun' : '#i-moon');

    var lbtn = $('#t-lang');
    lbtn.setAttribute('aria-label', ui('tools.lang'));
    lbtn.setAttribute('title', ui('tools.lang'));
    $$('.seg', lbtn).forEach(function (s) { s.classList.toggle('is-on', s.getAttribute('data-lang') === state.lang); });

    var abtn = $('#t-accent');
    abtn.setAttribute('aria-label', ui('tools.accent'));
    abtn.setAttribute('title', ui('tools.accent'));
    $$('.swatch').forEach(function (s) {
      var a = s.getAttribute('data-accent');
      s.setAttribute('aria-label', ui('tools.' + a));
      s.setAttribute('title', ui('tools.' + a));
      s.setAttribute('aria-pressed', String(a === accent));
    });

    var themeColor = $('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#0d0f15' : '#e8ecf3');
  }

  $('#t-theme').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    store.set('theme', next);
    updateTools();
  });

  $('#t-lang').addEventListener('click', function () {
    state.lang = state.lang === 'id' ? 'en' : 'id';
    store.set('lang', state.lang);
    closeModal();
    renderAll();
  });

  var swatches = $('#swatches');
  var accentBtn = $('#t-accent');
  function toggleSwatches(show) {
    swatches.hidden = !show;
    accentBtn.setAttribute('aria-expanded', String(show));
  }
  accentBtn.addEventListener('click', function () { toggleSwatches(swatches.hidden); });
  $$('.swatch').forEach(function (s) {
    s.addEventListener('click', function () {
      var a = s.getAttribute('data-accent');
      if (ACCENTS.indexOf(a) < 0) return;
      root.setAttribute('data-accent', a);
      store.set('accent', a);
      updateTools();
    });
  });
  document.addEventListener('click', function (e) {
    if (!swatches.hidden && !e.target.closest('.tool-wrap')) toggleSwatches(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !swatches.hidden) { toggleSwatches(false); accentBtn.focus(); }
  });

  /* ---------- Sidebar mobile ---------- */
  $('#sidebar-toggle').addEventListener('click', function () {
    var sb = $('#sidebar');
    var open = sb.classList.toggle('is-open');
    this.setAttribute('aria-expanded', String(open));
    $('#sidebar-toggle-label').textContent = ui(open ? 'sidebar.hide' : 'sidebar.show');
  });

  /* ---------- Gerbang Portofolio dan Blog: isi dienkripsi (AES-GCM), dibuka dengan kata sandi dari pemilik ---------- */
  var GATED = {};
  var vaultOpen = false;
  function b64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function openVault(pw) {
    if (!(window.crypto && crypto.subtle)) return Promise.reject(new Error('nocrypto'));
    return fetch('Folders/js/vault.json?v=4', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (v) {
      return crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']).then(function (k) {
        return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(v.salt), iterations: v.iter, hash: 'SHA-256' }, k,
          { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      }).then(function (key) {
        return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(v.iv) }, key, b64(v.ct));
      });
    }).then(function (buf) {
      var d = JSON.parse(new TextDecoder().decode(buf));
      S.projects = d.projects; S.posts = d.posts;
      vaultOpen = true;
      try { sessionStorage.setItem('vk', pw); } catch (e) {}
      $$('.page').forEach(function (p) { p.classList.remove('is-locked'); });
      renderPortfolio(); renderBlogChips(); renderBlogList();
    });
  }
  function applyGate(id) {
    var page = $('#page-' + id);
    if (!page || !GATED[id]) return;
    if (vaultOpen) { page.classList.remove('is-locked'); return; }
    var g = page.querySelector('.gate');
    var en = (state.lang === 'en');
    var what = id === 'portfolio' ? (en ? 'Portfolio' : 'Portofolio') : 'Blog';
    if (!g) {
      g = document.createElement('div');
      g.className = 'gate';
      g.innerHTML = '<span class="gate__icon"><svg class="i" width="36" height="36" aria-hidden="true"><use href="#i-lock"/></svg></span>' +
        '<p class="gate__text"></p>' +
        '<form class="gate__form"><input type="password" class="gate__pw" autocomplete="off" required><button type="submit" class="btn gate__open"></button></form>' +
        '<p class="gate__err" role="alert" hidden></p>' +
        '<a class="btn btn--ghost gate__btn"></a>';
      page.insertBefore(g, page.firstChild);
      g.querySelector('form').addEventListener('submit', function (ev) {
        ev.preventDefault();
        var err = g.querySelector('.gate__err');
        err.hidden = true;
        openVault(g.querySelector('.gate__pw').value.trim()).catch(function () {
          err.textContent = state.lang === 'en' ? 'Wrong password.' : 'Kata sandi salah.';
          err.hidden = false;
        });
      });
    }
    g.querySelector('.gate__text').textContent = en
      ? 'The ' + what + ' is locked. Request access by email and I will send you the password.'
      : what + ' dikunci. Minta akses lewat email, nanti saya kirimkan kata sandinya.';
    g.querySelector('.gate__pw').placeholder = en ? 'Password' : 'Kata sandi';
    g.querySelector('.gate__open').textContent = en ? 'Unlock' : 'Buka';
    var btn = g.querySelector('a');
    btn.textContent = en ? 'Request access by email' : 'Minta akses lewat email';
    var subj = (en ? 'Access request: ' : 'Permintaan akses: ') + what;
    var body = en
      ? 'Hello Bimo,\n\nI would like to request access to your ' + what + '.\n\nName:\nOrganization:\nPosition:\n\nThank you.'
      : 'Halo Bimo,\n\nSaya ingin meminta akses ke ' + what + ' Anda.\n\nNama:\nInstansi:\nPosisi:\n\nTerima kasih.';
    btn.href = 'mailto:' + S.profile.email + '?cc=' + encodeURIComponent(S.profile.emailBackup || '') + '&subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
    page.classList.add('is-locked');
  }

  /* ---------- Penghitung pengunjung (opsional, tanpa cookie) ----------
     Pemilik: buka situs sekali dengan ?owner=1 (matikan dengan ?owner=0) di browser sendiri.
     Di browser itu kunjungan tidak dihitung dan muncul tautan kecil "Statistik" ke dasbor,
     yang tetap butuh login akun GoatCounter pemilik. */
  (function () {
    var code = S.analytics && S.analytics.goatcounter;
    if (!code || !/^[a-z0-9-]+$/i.test(code)) return;
    try {
      var q = /[?&]owner=([01])/.exec(location.search);
      if (q) localStorage.setItem('ownerMode', q[1]);
    } catch (e) {}
    var owner = false;
    try { owner = localStorage.getItem('ownerMode') === '1'; } catch (e) {}
    if (owner) {
      var a = document.createElement('a');
      a.className = 'owner-stats';
      a.href = 'https://' + code + '.goatcounter.com/';
      a.target = '_blank'; a.rel = 'noopener';
      a.textContent = 'Statistik';
      document.body.appendChild(a);
      return;
    }
    var sc = document.createElement('script');
    sc.async = true;
    sc.src = 'https://gc.zgo.at/count.js';
    sc.setAttribute('data-goatcounter', 'https://' + code + '.goatcounter.com/count');
    document.head.appendChild(sc);
  })();

  /* ---------- Routing berbasis hash ---------- */
  function showPage(id, moveFocus) {
    state.page = id;
    applyGate(id);
    $$('.page').forEach(function (p) {
      var on = p.getAttribute('data-page') === id;
      p.hidden = !on;
      p.classList.remove('is-visible');
      if (on) {
        void p.offsetWidth;
        requestAnimationFrame(function () { p.classList.add('is-visible'); });
      }
    });
    $$('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (moveFocus) {
      if (window.innerWidth < 1024) {
        // Mobile: tutup sidebar lalu gulir ke awal konten, bukan ke paling atas
        var sb = $('#sidebar');
        if (sb.classList.contains('is-open')) {
          sb.classList.remove('is-open');
          $('#sidebar-toggle').setAttribute('aria-expanded', 'false');
          $('#sidebar-toggle-label').textContent = ui('sidebar.show');
        }
        var top = $('.main').getBoundingClientRect().top + window.pageYOffset - 60;
        window.scrollTo(0, Math.max(0, top));
      } else {
        window.scrollTo(0, 0);
      }
      var h = $('#h-' + id);
      if (h) h.focus({ preventScroll: true });
    }
    if (id === 'about') setTimeout(runCounters, 250);
  }

  // Alamat bisa berupa #resume atau #portfolio/wetlab (halaman + bidang yang dipilih)
  function route(moveFocus) {
    var parts = location.hash.replace('#', '').split('/');
    var page = PAGES.indexOf(parts[0]) > -1 ? parts[0] : 'about';
    if (page === 'portfolio' && parts[1]) {
      var want = S.tracks.filter(function (t) { return t.id === parts[1]; })[0];
      if (want && want.id !== state.pf.track) {
        state.pf.track = want.id;
        state.pf.cat = 'all';
        renderPortfolio();
      }
    }
    showPage(page, moveFocus);
  }
  window.addEventListener('hashchange', function () { route(true); });

  /* ---------- Delegasi klik untuk kartu ---------- */
  document.addEventListener('click', function (e) {
    var el;
    if ((el = e.target.closest('[data-project]'))) openProject(el.getAttribute('data-project'), el);
    else if ((el = e.target.closest('[data-post]'))) openPost(el.getAttribute('data-post'), el);
    else if ((el = e.target.closest('[data-testi]'))) openTestimonial(Number(el.getAttribute('data-testi')), el);
  });

  $('#btn-print').addEventListener('click', function () { window.print(); });

  var pTimer, bTimer;
  $('#p-search').addEventListener('input', function (e) {
    clearTimeout(pTimer);
    var v = e.target.value;
    pTimer = setTimeout(function () { state.pf.q = v; renderPortfolioGrid(); }, 120);
  });
  $('#b-search').addEventListener('input', function (e) {
    clearTimeout(bTimer);
    var v = e.target.value;
    bTimer = setTimeout(function () { state.bl.q = v; renderBlogList(); }, 120);
  });

  /* ---------- Render semua ---------- */
  function renderAll() {
    applyStatic();
    renderSidebar();
    renderAbout();
    renderResume();
    renderExperiences();
    renderOrganizations();
    renderPortfolio();
    renderBlogChips();
    renderBlogList();
    renderContact();
    // Validasi ulang pesan galat yang sedang tampil agar bahasanya ikut berubah
    Object.keys(fields).forEach(function (k) {
      if (fields[k].el.getAttribute('aria-invalid') === 'true') validateField(k);
    });
    startTyping();
  }

  renderAll();
  route(false);
})();

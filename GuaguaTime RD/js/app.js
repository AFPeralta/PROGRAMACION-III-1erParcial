/* ============================================================
   app.js — Punto de entrada principal, event listeners
   Depende de: data.js, i18n.js, storage.js, router.js,
               map.js, ui.js   (cargados antes en index.html)
   ============================================================ */

/* ── Estado global de la app ── */
var appState = {
  conditions: [],   /* clon mutable de CONDITIONS */
  routes:     [],   /* rutas calculadas actualmente */
  sortBy:     'time',
  _debTimer:  null
};

/* ── Búsqueda ── */
function doSearch() {
  var from = document.getElementById('sel-or').value;
  var to   = document.getElementById('sel-de').value;
  var err  = document.getElementById('ferr');
  err.textContent = '';

  if (!from || !to)  { err.textContent = t('select_origin'); return; }
  if (from === to)   { err.textContent = t('same_sector');   return; }

  var paths  = findPaths(from, to);
  var routes = paths.map(function (segs) {
    return applyConditions(segs, appState.conditions);
  });
  appState.routes = sortRoutes(routes, appState.sortBy);

  renderList(appState.routes, 'results-list');
  if (appState.routes.length) highlightRoute(appState.routes[0]);
  document.getElementById('results-list').scrollIntoView({ behavior: 'smooth' });
}

function onCondChange() {
  if (appState.routes.length === 0) return;
  clearTimeout(appState._debTimer);
  appState._debTimer = setTimeout(doSearch, 300);
}

/* ── Modo oscuro ── */
function initDark() {
  var btn     = document.getElementById('btn-dark');
  var stored  = localStorage.getItem('gt_dark');
  var isDark  = stored !== null
    ? stored === '1'
    : window.matchMedia('(prefers-color-scheme:dark)').matches;
  document.documentElement.classList.toggle('dark', isDark);
  btn.setAttribute('aria-pressed', String(isDark));
  btn.addEventListener('click', function () {
    var d = document.documentElement.classList.toggle('dark');
    localStorage.setItem('gt_dark', d ? '1' : '0');
    btn.setAttribute('aria-pressed', String(d));
  });
}

/* ── Modo ahorro de datos ── */
function initSaver() {
  var btn = document.getElementById('btn-saver');
  var on  = localStorage.getItem('gt_saver') === '1';
  document.documentElement.classList.toggle('saver', on);
  btn.setAttribute('aria-pressed', String(on));
  btn.addEventListener('click', function () {
    var d = document.documentElement.classList.toggle('saver');
    localStorage.setItem('gt_saver', d ? '1' : '0');
    btn.setAttribute('aria-pressed', String(d));
  });
}

/* ── Idioma ── */
function initLang() {
  var btn = document.getElementById('btn-lang');
  btn.textContent = GT_lang === 'es' ? 'EN' : 'ES';
  btn.addEventListener('click', function () {
    setLang(GT_lang === 'es' ? 'en' : 'es');
    btn.textContent = GT_lang === 'es' ? 'EN' : 'ES';
    applyI18n();
    renderConditions(appState.conditions, onCondChange);
    renderList(appState.routes, 'results-list');
    renderFavs();
  });
}

/* ── Ordenar ── */
function initSort() {
  document.querySelectorAll('.srt').forEach(function (btn) {
    btn.addEventListener('click', function () {
      appState.sortBy = btn.dataset.sort;
      document.querySelectorAll('.srt').forEach(function (b) { b.classList.remove('on'); });
      btn.classList.add('on');
      if (appState.routes.length) {
        appState.routes = sortRoutes(appState.routes, appState.sortBy);
        renderList(appState.routes, 'results-list');
        if (appState.routes.length) highlightRoute(appState.routes[0]);
      }
    });
  });
}

/* ── Swap origen / destino ── */
function initSwap() {
  document.getElementById('btn-swap').addEventListener('click', function () {
    var o = document.getElementById('sel-or');
    var d = document.getElementById('sel-de');
    var tmp = o.value; o.value = d.value; d.value = tmp;
  });
}

/* ── Arranque ── */
window.addEventListener('load', function () {
  /* Clonar CONDITIONS para que active sea mutable sin afectar la fuente */
  appState.conditions = CONDITIONS.map(function (c) { return Object.assign({}, c); });

  buildGraph();        /* router.js */
  buildSectorNames();  /* ui.js    */

  initDark();
  initSaver();
  initLang();
  applyI18n();
  populateSelects();
  renderConditions(appState.conditions, onCondChange);
  buildMap('map-wrap');
  renderFavs();

  /* Ocultar overlay con style directo (más fiable que el atributo hidden) */
  document.getElementById('ov').style.display = 'none';

  /* Formulario de búsqueda */
  document.getElementById('frm').addEventListener('submit', function (e) {
    e.preventDefault();
    doSearch();
  });

  initSwap();
  initSort();
});

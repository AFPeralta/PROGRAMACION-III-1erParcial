/* ============================================================
   ui.js — Renderizado de componentes DOM
   Depende de: data.js, i18n.js, storage.js, router.js, map.js
   ============================================================ */

var SNAMES = {};
function buildSectorNames() {
  SECTORS.forEach(function (s) { SNAMES[s.id] = s.name; });
}

var TMETA = {
  guagua:        { icon: '🚌', color: '#2196F3' },
  concho:        { icon: '🚗', color: '#4CAF50' },
  carro_publico: { icon: '🚕', color: '#FF9800' },
  motoconcho:    { icon: '🛵', color: '#E91E63' }
};

/* ── Selectores de origen / destino ── */
function populateSelects() {
  var sorted = SECTORS.slice().sort(function (a, b) {
    return a.name.localeCompare(b.name);
  });
  ['sel-or', 'sel-de'].forEach(function (id) {
    var sel = document.getElementById(id);
    /* conservar placeholder */
    while (sel.options.length > 1) sel.remove(1);
    sorted.forEach(function (s) {
      var o = document.createElement('option');
      o.value = s.id;
      o.textContent = s.name;
      sel.appendChild(o);
    });
  });
}

/* ── Panel de condiciones ── */
function renderConditions(conditions, onChangeCb) {
  var panel = document.getElementById('cond-panel');
  panel.innerHTML = '';
  conditions.forEach(function (cond) {
    var lbl = document.createElement('label');
    lbl.className = 'chip' + (cond.active ? ' on' : '');

    var cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = cond.active;
    cb.addEventListener('change', function () {
      cond.active = cb.checked;
      lbl.classList.toggle('on', cond.active);
      if (typeof onChangeCb === 'function') onChangeCb();
    });

    lbl.appendChild(cb);
    lbl.insertAdjacentHTML('beforeend',
      '<span>' + cond.icon + '</span><span>' + t(cond.id) + '</span>');
    panel.appendChild(lbl);
  });
}

/* ── Lista de tarjetas ── */
function renderList(routes, elId) {
  var el = document.getElementById(elId);
  if (!el) return;
  el.innerHTML = '';
  if (!routes || routes.length === 0) {
    el.innerHTML = '<p class="empty">' + t(elId === 'fav-list' ? 'no_favorites' : 'no_results') + '</p>';
    return;
  }
  routes.forEach(function (r, i) { el.appendChild(buildCard(r, i)); });
}

function renderFavs() {
  renderList(getFavs(), 'fav-list');
}

/* ── Tarjeta individual ── */
function buildCard(route, idx) {
  var from = SNAMES[route.segments[0].from] || '?';
  var to   = SNAMES[route.segments[route.segments.length - 1].to] || '?';
  var fav  = isFav(route);

  /* Tramos */
  var segsHtml = '';
  route.segments.forEach(function (seg) {
    var m = TMETA[seg.transport] || { icon: '🚍', color: '#888' };
    segsHtml +=
      '<li class="seg">' +
        '<span class="seg__badge" style="background:' + m.color + '">' + m.icon + ' ' + t('transport_' + seg.transport) + '</span>' +
        '<span class="seg__line">'  + seg.line + '</span>' +
        '<span class="seg__from">'  + SNAMES[seg.from] + ' → ' + SNAMES[seg.to] + '</span>' +
        '<span class="seg__time">'  + seg.tiempo_min + ' ' + t('min') + ' · RD$' + seg.costo + '</span>' +
      '</li>';
  });

  var trTxt = route.transbordos === 0
    ? t('direct')
    : route.transbordos + ' ' + t(route.transbordos === 1 ? 'transfer' : 'transfers');

  var warn = route.activas && route.activas.length
    ? '<p class="card__warn">⚠ ' + route.activas.map(function (c) { return t(c); }).join(', ') + '</p>'
    : '';

  var card = document.createElement('article');
  card.className = 'card';
  card.tabIndex  = 0;
  card.innerHTML =
    '<div class="card__hdr">' +
      '<span class="card__num">' + t('route') + ' ' + (idx + 1) + '</span>' +
      '<span class="card__ep">' + from + ' → ' + to + '</span>' +
    '</div>' +
    '<div class="card__stats">' +
      '<div class="stat"><span>⏱</span><span class="stat__v">' + route.tiempo_total + ' ' + t('min') + '</span></div>' +
      '<div class="stat"><span>💰</span><span class="stat__v">RD$' + route.costo_total + '</span></div>' +
      '<div class="stat"><span>🔄</span><span class="stat__v">' + trTxt + '</span></div>' +
    '</div>' +
    warn +
    '<ol class="segs">' + segsHtml + '</ol>' +
    '<div class="card__acts">' +
      '<button class="btn btn-out btn-sm btn-map">🗺 ' + t('map_title') + '</button>' +
      '<button class="btn btn-sm btn-fav ' + (fav ? 'btn-danger' : 'btn-pri') + '">' +
        (fav ? '★ ' + t('remove_favorite') : '☆ ' + t('save_favorite')) +
      '</button>' +
    '</div>';

  /* Botón mapa */
  card.querySelector('.btn-map').addEventListener('click', function (e) {
    e.stopPropagation();
    highlightRoute(route);
    document.getElementById('map-wrap').scrollIntoView({ behavior: 'smooth' });
  });

  /* Botón favorito */
  card.querySelector('.btn-fav').addEventListener('click', function (e) {
    e.stopPropagation();
    toggleFav(route);
    var nowFav = isFav(route);
    var btn = e.currentTarget;
    btn.className = 'btn btn-sm btn-fav ' + (nowFav ? 'btn-danger' : 'btn-pri');
    btn.textContent = nowFav ? '★ ' + t('remove_favorite') : '☆ ' + t('save_favorite');
    renderFavs();
  });

  /* Click en tarjeta → resalta en mapa */
  card.addEventListener('click', function () {
    document.querySelectorAll('.card').forEach(function (c) { c.classList.remove('sel'); });
    card.classList.add('sel');
    highlightRoute(route);
  });
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') card.click();
  });

  return card;
}

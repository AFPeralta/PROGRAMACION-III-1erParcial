/* ============================================================
   storage.js — Favoritos en localStorage
   ============================================================ */

var FAV_KEY = 'gt_favs';

function getFavs() {
  try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; }
  catch (e) { return []; }
}

function saveFavs(favs) {
  localStorage.setItem(FAV_KEY, JSON.stringify(favs));
}

function routeId(r) {
  return r.segments.map(function (s) {
    return s.from + '-' + s.to + '-' + s.transport;
  }).join('|');
}

function isFav(r) {
  return getFavs().some(function (f) { return routeId(f) === routeId(r); });
}

function toggleFav(r) {
  var favs = getFavs();
  var id   = routeId(r);
  var idx  = favs.findIndex(function (f) { return routeId(f) === id; });
  if (idx >= 0) favs.splice(idx, 1);
  else          favs.push(r);
  saveFavs(favs);
}

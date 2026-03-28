/* ============================================================
   i18n.js — Internacionalización ES / EN
   Depende de: data.js (variable global I18N)
   ============================================================ */

var GT_lang = localStorage.getItem('gt_lang') || 'es';

function t(key) {
  return (I18N[GT_lang] || {})[key] || key;
}

function setLang(l) {
  GT_lang = l;
  localStorage.setItem('gt_lang', l);
}

function applyI18n() {
  document.getElementById('sub').textContent         = t('app_subtitle');
  document.getElementById('lbl-search').textContent  = t('find_routes');
  document.getElementById('lbl-or').textContent      = t('origin');
  document.getElementById('lbl-de').textContent      = t('destination');
  document.getElementById('btn-search').innerHTML    = '🗺 ' + t('find_routes');
  document.getElementById('lbl-alerts').textContent  = t('conditions');
  document.getElementById('lbl-rules').textContent   = t('calc_rules');
  document.getElementById('r1').textContent          = t('calc_rule1');
  document.getElementById('r2').textContent          = t('calc_rule2');
  document.getElementById('r3').textContent          = t('calc_rule3');
  document.getElementById('r4').textContent          = t('calc_rule4');
  document.getElementById('lbl-routes').textContent  = t('results');
  document.getElementById('lbl-sort').textContent    = t('sort_by');
  document.getElementById('srt-time').textContent    = t('sort_time');
  document.getElementById('srt-cost').textContent    = t('sort_cost');
  document.getElementById('srt-tr').textContent      = t('sort_transfers');
  document.getElementById('lbl-map').textContent     = t('map_title');
  document.getElementById('lbl-favs').textContent    = t('favorites');
  document.getElementById('lbl-footer').textContent  = t('footer_text');
  document.getElementById('lt-guagua').textContent   = t('transport_guagua');
  document.getElementById('lt-concho').textContent   = t('transport_concho');
  document.getElementById('lt-carro').textContent    = t('transport_carro_publico');
  document.getElementById('lt-moto').textContent     = t('transport_motoconcho');
  document.querySelector('#sel-or option[value=""]').textContent = t('select_origin');
  document.querySelector('#sel-de option[value=""]').textContent = t('select_destination');
  document.documentElement.lang = GT_lang;
}

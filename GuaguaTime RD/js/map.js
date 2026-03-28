/* ============================================================
   map.js — Mini-mapa esquemático SVG (sin librerías)
   Depende de: data.js (SECTORS, CONNECTIONS globales)
   ============================================================ */

var SVG_NS = 'http://www.w3.org/2000/svg';
var TC     = {
  guagua:        '#2196F3',
  concho:        '#4CAF50',
  carro_publico: '#FF9800',
  motoconcho:    '#E91E63'
};

/* Índice id → sector para acceso rápido */
var SMAP = {};
function buildSectorMap() {
  SECTORS.forEach(function (s) { SMAP[s.id] = s; });
}

function svgEl(tag, attrs) {
  var el = document.createElementNS(SVG_NS, tag);
  Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
  return el;
}

function buildMap(containerId) {
  buildSectorMap();
  var W = 490, H = 320, R = 7;
  var svg = svgEl('svg', {
    viewBox: '0 0 ' + W + ' ' + H,
    'aria-label': 'Mapa esquemático de rutas',
    id: 'gt-svg'
  });
  svg.style.cssText = 'width:100%;height:auto;display:block';

  /* ── Aristas base ── */
  var edgeG = svgEl('g', { id: 'map-eg' });
  var drawn = {};
  CONNECTIONS.forEach(function (c) {
    var key = [c.from, c.to].sort().join('|');
    if (drawn[key]) return;
    drawn[key] = true;
    var a = SMAP[c.from], b = SMAP[c.to];
    if (!a || !b) return;
    edgeG.appendChild(svgEl('line', {
      x1: a.x, y1: a.y, x2: b.x, y2: b.y,
      stroke: 'var(--me)', 'stroke-width': '1.5', 'stroke-linecap': 'round'
    }));
  });
  svg.appendChild(edgeG);

  /* ── Capa de resaltado (vacía al inicio) ── */
  svg.appendChild(svgEl('g', { id: 'map-hl' }));

  /* ── Nodos ── */
  var nodeG = svgEl('g', { id: 'map-ng' });
  SECTORS.forEach(function (s) {
    var g = document.createElementNS(SVG_NS, 'g');
    g.dataset.id = s.id;

    var ci = svgEl('circle', {
      cx: s.x, cy: s.y, r: R,
      fill: 'var(--srf)', stroke: 'var(--mn)', 'stroke-width': '1.5'
    });
    var tx = svgEl('text', {
      x: s.x, y: s.y - R - 3,
      'text-anchor': 'middle', 'font-size': '7',
      fill: 'var(--ml)', 'font-family': 'system-ui,sans-serif'
    });
    tx.textContent = s.name.split(' ').slice(0, 2).join(' ');

    g.appendChild(ci);
    g.appendChild(tx);
    nodeG.appendChild(g);
  });
  svg.appendChild(nodeG);

  document.getElementById(containerId).appendChild(svg);
}

function highlightRoute(route) {
  var hl = document.getElementById('map-hl');
  if (!hl) return;
  hl.innerHTML = '';

  /* Reset nodos */
  document.querySelectorAll('#map-ng circle').forEach(function (c) {
    c.setAttribute('fill', 'var(--srf)');
    c.setAttribute('r', 7);
  });

  if (!route) return;

  /* Dibujar tramos resaltados */
  var ids = {};
  route.segments.forEach(function (s) { ids[s.from] = true; ids[s.to] = true; });

  route.segments.forEach(function (seg) {
    var a = SMAP[seg.from], b = SMAP[seg.to];
    if (!a || !b) return;
    hl.appendChild(svgEl('line', {
      x1: a.x, y1: a.y, x2: b.x, y2: b.y,
      stroke: TC[seg.transport] || '#888',
      'stroke-width': '4', 'stroke-linecap': 'round', opacity: '0.9'
    }));
  });

  /* Colorear nodos de la ruta */
  var first = route.segments[0].from;
  var last  = route.segments[route.segments.length - 1].to;
  document.querySelectorAll('#map-ng g').forEach(function (g) {
    if (!ids[g.dataset.id]) return;
    var ci = g.querySelector('circle');
    var isEnd = g.dataset.id === first || g.dataset.id === last;
    ci.setAttribute('fill', isEnd ? 'var(--pri)' : 'var(--acc)');
    ci.setAttribute('r', isEnd ? 11 : 9);
  });
}

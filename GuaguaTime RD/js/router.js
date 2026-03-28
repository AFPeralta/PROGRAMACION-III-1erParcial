/* ============================================================
   router.js — Motor de búsqueda BFS y cálculo de rutas
   Depende de: data.js (CONNECTIONS, CONDITIONS globales)

   REGLAS DE CÁLCULO DETERMINISTAS:
   1. tiempo_base  = Σ tiempo_min de todos los tramos
   2. Por cada condición activa:
        tiempo = tiempo × (1 + tiempo_pct / 100)
        → resultado redondeado al minuto (Math.round)
   3. costo_total  = Σ costo de tramos
                   + Σ costo_extra de condiciones activas
   4. Ranking por defecto: tiempo_total ascendente.
      Alternativas: costo_total o número de transbordos.
   ============================================================ */

var GT_graph = {};

function buildGraph() {
  GT_graph = {};
  for (var i = 0; i < CONNECTIONS.length; i++) {
    var c = CONNECTIONS[i];
    if (!GT_graph[c.from]) GT_graph[c.from] = [];
    GT_graph[c.from].push(c);
    if (c.bidirectional) {
      if (!GT_graph[c.to]) GT_graph[c.to] = [];
      // copia invertida
      GT_graph[c.to].push({
        id: c.id + '_r', from: c.to, to: c.from,
        transport: c.transport, line: c.line,
        tiempo_min: c.tiempo_min, costo: c.costo,
        bidirectional: false
      });
    }
  }
}

/* BFS — hasta 7 rutas simples con máximo 5 tramos (4 transbordos) */
function findPaths(from, to) {
  var MAX_SEGS   = 5;
  var MAX_ROUTES = 7;
  var results    = [];
  var queue      = [{ cur: from, segs: [], vis: { [from]: true } }];

  while (queue.length > 0 && results.length < MAX_ROUTES) {
    var state = queue.shift();
    var neighbors = GT_graph[state.cur] || [];

    for (var i = 0; i < neighbors.length; i++) {
      var conn = neighbors[i];
      if (state.vis[conn.to]) continue;

      var newSegs = state.segs.concat([conn]);

      if (conn.to === to) {
        results.push(newSegs);
        if (results.length >= MAX_ROUTES) break;
      } else if (newSegs.length < MAX_SEGS) {
        var newVis = Object.assign({}, state.vis);
        newVis[conn.to] = true;
        queue.push({ cur: conn.to, segs: newSegs, vis: newVis });
      }
    }
  }
  return results;
}

/* Aplica condiciones activas a un conjunto de tramos */
function applyConditions(segs, conditions) {
  var active = conditions.filter(function (c) { return c.active; });

  /* Regla 1 — tiempo base */
  var timeBase = segs.reduce(function (s, c) { return s + c.tiempo_min; }, 0);

  /* Regla 2 — multiplicar por cada condición activa, redondear al final */
  var time = timeBase;
  for (var i = 0; i < active.length; i++) {
    time = time * (1 + active[i].tiempo_pct / 100);
  }
  time = Math.round(time);

  /* Regla 3 — costo base + extras de condiciones */
  var costBase  = segs.reduce(function (s, c) { return s + c.costo; }, 0);
  var costExtra = active.reduce(function (s, c) { return s + c.costo_extra; }, 0);
  var cost      = costBase + costExtra;

  return {
    segments:     segs,
    tiempo_base:  timeBase,
    tiempo_total: time,
    costo_total:  cost,
    transbordos:  segs.length - 1,
    activas:      active.map(function (c) { return c.id; })
  };
}

/* Regla 4 — ordenar */
function sortRoutes(routes, by) {
  var r = routes.slice();
  if (by === 'cost')
    return r.sort(function (a, b) { return a.costo_total  - b.costo_total; });
  if (by === 'transfers')
    return r.sort(function (a, b) { return a.transbordos  - b.transbordos; });
  return r.sort(function (a, b) { return a.tiempo_total - b.tiempo_total; });
}

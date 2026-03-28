/* ============================================================
   data.js — Datos embebidos como variables JS globales.
   El contenido refleja exactamente los archivos en /data/*.json
   ============================================================ */

var SECTORS     = [
  {
    "id": "zona_colonial",
    "name": "Zona Colonial",
    "x": 340,
    "y": 245
  },
  {
    "id": "gazcue",
    "name": "Gazcue",
    "x": 265,
    "y": 232
  },
  {
    "id": "villa_consuelo",
    "name": "Villa Consuelo",
    "x": 308,
    "y": 200
  },
  {
    "id": "bella_vista",
    "name": "Bella Vista",
    "x": 210,
    "y": 250
  },
  {
    "id": "la_feria",
    "name": "La Feria",
    "x": 185,
    "y": 285
  },
  {
    "id": "piantini",
    "name": "Piantini",
    "x": 198,
    "y": 188
  },
  {
    "id": "naco",
    "name": "Naco",
    "x": 185,
    "y": 162
  },
  {
    "id": "arroyo_hondo",
    "name": "Arroyo Hondo",
    "x": 138,
    "y": 138
  },
  {
    "id": "cristo_rey",
    "name": "Cristo Rey",
    "x": 158,
    "y": 208
  },
  {
    "id": "herrera",
    "name": "Herrera",
    "x": 88,
    "y": 225
  },
  {
    "id": "los_alcarrizos",
    "name": "Los Alcarrizos",
    "x": 45,
    "y": 225
  },
  {
    "id": "gualey",
    "name": "Gualey",
    "x": 240,
    "y": 158
  },
  {
    "id": "capotillo",
    "name": "Capotillo",
    "x": 278,
    "y": 138
  },
  {
    "id": "los_jardines",
    "name": "Los Jardines del Norte",
    "x": 255,
    "y": 108
  },
  {
    "id": "villa_mella",
    "name": "Villa Mella",
    "x": 312,
    "y": 85
  },
  {
    "id": "mirador_norte",
    "name": "Mirador Norte",
    "x": 170,
    "y": 108
  },
  {
    "id": "ensanche_ozama",
    "name": "Ensanche Ozama",
    "x": 368,
    "y": 178
  },
  {
    "id": "alma_rosa",
    "name": "Alma Rosa",
    "x": 405,
    "y": 158
  },
  {
    "id": "los_minas",
    "name": "Los Minas",
    "x": 445,
    "y": 175
  },
  {
    "id": "los_cacicazgos",
    "name": "Los Cacicazgos",
    "x": 118,
    "y": 178
  }
];

var CONNECTIONS = [
  {
    "id": "c01",
    "from": "zona_colonial",
    "to": "gazcue",
    "transport": "guagua",
    "line": "OMSA Línea A",
    "tiempo_min": 12,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c02",
    "from": "zona_colonial",
    "to": "villa_consuelo",
    "transport": "concho",
    "line": "Concho Ruta 4",
    "tiempo_min": 8,
    "costo": 50,
    "bidirectional": true
  },
  {
    "id": "c03",
    "from": "zona_colonial",
    "to": "capotillo",
    "transport": "guagua",
    "line": "OMSA Línea F",
    "tiempo_min": 22,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c04",
    "from": "zona_colonial",
    "to": "ensanche_ozama",
    "transport": "concho",
    "line": "Concho Ruta 9",
    "tiempo_min": 15,
    "costo": 50,
    "bidirectional": true
  },
  {
    "id": "c05",
    "from": "gazcue",
    "to": "bella_vista",
    "transport": "guagua",
    "line": "OMSA Línea B",
    "tiempo_min": 10,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c06",
    "from": "gazcue",
    "to": "piantini",
    "transport": "carro_publico",
    "line": "Carro Cervantes",
    "tiempo_min": 14,
    "costo": 60,
    "bidirectional": true
  },
  {
    "id": "c07",
    "from": "gazcue",
    "to": "villa_consuelo",
    "transport": "motoconcho",
    "line": "Moto Gazcue",
    "tiempo_min": 6,
    "costo": 75,
    "bidirectional": true
  },
  {
    "id": "c08",
    "from": "gazcue",
    "to": "gualey",
    "transport": "guagua",
    "line": "OMSA Línea G",
    "tiempo_min": 12,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c09",
    "from": "bella_vista",
    "to": "piantini",
    "transport": "concho",
    "line": "Concho Ruta 7",
    "tiempo_min": 8,
    "costo": 50,
    "bidirectional": true
  },
  {
    "id": "c10",
    "from": "bella_vista",
    "to": "la_feria",
    "transport": "guagua",
    "line": "OMSA Línea D",
    "tiempo_min": 12,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c11",
    "from": "bella_vista",
    "to": "cristo_rey",
    "transport": "concho",
    "line": "Concho Ruta 11",
    "tiempo_min": 12,
    "costo": 50,
    "bidirectional": true
  },
  {
    "id": "c12",
    "from": "piantini",
    "to": "naco",
    "transport": "carro_publico",
    "line": "Carro Naco",
    "tiempo_min": 7,
    "costo": 50,
    "bidirectional": true
  },
  {
    "id": "c13",
    "from": "piantini",
    "to": "cristo_rey",
    "transport": "guagua",
    "line": "OMSA Línea C",
    "tiempo_min": 18,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c14",
    "from": "naco",
    "to": "arroyo_hondo",
    "transport": "concho",
    "line": "Concho Ruta 13",
    "tiempo_min": 12,
    "costo": 60,
    "bidirectional": true
  },
  {
    "id": "c15",
    "from": "naco",
    "to": "gualey",
    "transport": "motoconcho",
    "line": "Moto Naco-Gualey",
    "tiempo_min": 10,
    "costo": 75,
    "bidirectional": true
  },
  {
    "id": "c16",
    "from": "naco",
    "to": "mirador_norte",
    "transport": "guagua",
    "line": "OMSA Línea H",
    "tiempo_min": 15,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c17",
    "from": "arroyo_hondo",
    "to": "mirador_norte",
    "transport": "carro_publico",
    "line": "Carro Arroyo Hondo",
    "tiempo_min": 8,
    "costo": 60,
    "bidirectional": true
  },
  {
    "id": "c18",
    "from": "arroyo_hondo",
    "to": "los_cacicazgos",
    "transport": "concho",
    "line": "Concho Cacicazgos",
    "tiempo_min": 10,
    "costo": 50,
    "bidirectional": true
  },
  {
    "id": "c19",
    "from": "cristo_rey",
    "to": "herrera",
    "transport": "guagua",
    "line": "OMSA Línea E",
    "tiempo_min": 20,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c20",
    "from": "cristo_rey",
    "to": "la_feria",
    "transport": "carro_publico",
    "line": "Carro Cristo Rey",
    "tiempo_min": 15,
    "costo": 60,
    "bidirectional": true
  },
  {
    "id": "c21",
    "from": "cristo_rey",
    "to": "los_cacicazgos",
    "transport": "concho",
    "line": "Concho Ruta 21",
    "tiempo_min": 8,
    "costo": 50,
    "bidirectional": true
  },
  {
    "id": "c22",
    "from": "herrera",
    "to": "los_alcarrizos",
    "transport": "guagua",
    "line": "OMSA Línea I",
    "tiempo_min": 15,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c23",
    "from": "herrera",
    "to": "la_feria",
    "transport": "carro_publico",
    "line": "Carro La Feria",
    "tiempo_min": 18,
    "costo": 60,
    "bidirectional": true
  },
  {
    "id": "c24",
    "from": "gualey",
    "to": "capotillo",
    "transport": "concho",
    "line": "Concho Ruta 15",
    "tiempo_min": 8,
    "costo": 50,
    "bidirectional": true
  },
  {
    "id": "c25",
    "from": "gualey",
    "to": "villa_consuelo",
    "transport": "motoconcho",
    "line": "Moto Gualey",
    "tiempo_min": 8,
    "costo": 75,
    "bidirectional": true
  },
  {
    "id": "c26",
    "from": "capotillo",
    "to": "los_jardines",
    "transport": "guagua",
    "line": "OMSA Línea J",
    "tiempo_min": 10,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c27",
    "from": "capotillo",
    "to": "villa_mella",
    "transport": "concho",
    "line": "Concho Ruta 17",
    "tiempo_min": 20,
    "costo": 50,
    "bidirectional": true
  },
  {
    "id": "c28",
    "from": "los_jardines",
    "to": "villa_mella",
    "transport": "guagua",
    "line": "OMSA Línea K",
    "tiempo_min": 15,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c29",
    "from": "los_jardines",
    "to": "mirador_norte",
    "transport": "concho",
    "line": "Concho Ruta 19",
    "tiempo_min": 12,
    "costo": 50,
    "bidirectional": true
  },
  {
    "id": "c30",
    "from": "villa_consuelo",
    "to": "ensanche_ozama",
    "transport": "guagua",
    "line": "OMSA Línea L",
    "tiempo_min": 15,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c31",
    "from": "ensanche_ozama",
    "to": "alma_rosa",
    "transport": "concho",
    "line": "Concho Ruta 22",
    "tiempo_min": 10,
    "costo": 50,
    "bidirectional": true
  },
  {
    "id": "c32",
    "from": "alma_rosa",
    "to": "los_minas",
    "transport": "guagua",
    "line": "OMSA Línea M",
    "tiempo_min": 12,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c33",
    "from": "los_cacicazgos",
    "to": "herrera",
    "transport": "guagua",
    "line": "OMSA Línea N",
    "tiempo_min": 18,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c34",
    "from": "mirador_norte",
    "to": "los_cacicazgos",
    "transport": "motoconcho",
    "line": "Moto Mirador",
    "tiempo_min": 12,
    "costo": 75,
    "bidirectional": true
  },
  {
    "id": "c35",
    "from": "villa_mella",
    "to": "ensanche_ozama",
    "transport": "guagua",
    "line": "OMSA Línea Ñ",
    "tiempo_min": 25,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c36",
    "from": "los_alcarrizos",
    "to": "mirador_norte",
    "transport": "guagua",
    "line": "OMSA Línea O",
    "tiempo_min": 20,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c37",
    "from": "los_alcarrizos",
    "to": "cristo_rey",
    "transport": "guagua",
    "line": "OMSA Línea P",
    "tiempo_min": 25,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c38",
    "from": "herrera",
    "to": "piantini",
    "transport": "carro_publico",
    "line": "Carro Herrera-Piantini",
    "tiempo_min": 22,
    "costo": 60,
    "bidirectional": true
  },
  {
    "id": "c39",
    "from": "la_feria",
    "to": "gazcue",
    "transport": "concho",
    "line": "Concho Ruta 30",
    "tiempo_min": 15,
    "costo": 50,
    "bidirectional": true
  },
  {
    "id": "c40",
    "from": "villa_mella",
    "to": "gualey",
    "transport": "guagua",
    "line": "OMSA Línea Q",
    "tiempo_min": 28,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c41",
    "from": "alma_rosa",
    "to": "villa_mella",
    "transport": "concho",
    "line": "Concho Ruta 32",
    "tiempo_min": 18,
    "costo": 50,
    "bidirectional": true
  },
  {
    "id": "c42",
    "from": "los_minas",
    "to": "ensanche_ozama",
    "transport": "motoconcho",
    "line": "Moto Los Minas",
    "tiempo_min": 10,
    "costo": 75,
    "bidirectional": true
  },
  {
    "id": "c43",
    "from": "zona_colonial",
    "to": "los_minas",
    "transport": "guagua",
    "line": "OMSA Línea R",
    "tiempo_min": 30,
    "costo": 35,
    "bidirectional": true
  },
  {
    "id": "c44",
    "from": "piantini",
    "to": "la_feria",
    "transport": "carro_publico",
    "line": "Carro Piantini-Feria",
    "tiempo_min": 20,
    "costo": 60,
    "bidirectional": true
  },
  {
    "id": "c45",
    "from": "mirador_norte",
    "to": "capotillo",
    "transport": "concho",
    "line": "Concho Ruta 33",
    "tiempo_min": 15,
    "costo": 50,
    "bidirectional": true
  }
];

var CONDITIONS  = [
  {
    "id": "lluvia",
    "icon": "🌧️",
    "tiempo_pct": 30,
    "costo_extra": 20,
    "active": false
  },
  {
    "id": "hora_pico_am",
    "icon": "🌅",
    "tiempo_pct": 40,
    "costo_extra": 0,
    "active": false
  },
  {
    "id": "hora_pico_pm",
    "icon": "🌆",
    "tiempo_pct": 45,
    "costo_extra": 0,
    "active": false
  },
  {
    "id": "paro",
    "icon": "⛔",
    "tiempo_pct": 80,
    "costo_extra": 50,
    "active": false
  },
  {
    "id": "feriado",
    "icon": "🎉",
    "tiempo_pct": -20,
    "costo_extra": 0,
    "active": false
  }
];

var I18N        = {
  "es": {
    "app_title": "GuaguaTime RD",
    "app_subtitle": "Simulador de rutas y costos del transporte público",
    "origin": "Origen",
    "destination": "Destino",
    "select_origin": "Selecciona el origen",
    "select_destination": "Selecciona el destino",
    "find_routes": "Buscar rutas",
    "conditions": "Alertas activas",
    "lluvia": "Lluvia",
    "hora_pico_am": "Hora pico AM",
    "hora_pico_pm": "Hora pico PM",
    "paro": "Paro / Huelga",
    "feriado": "Feriado",
    "results": "Rutas encontradas",
    "no_results": "No se encontraron rutas. Intenta con otro origen o destino.",
    "sort_by": "Ordenar por",
    "sort_time": "Tiempo",
    "sort_cost": "Costo",
    "sort_transfers": "Transbordos",
    "favorites": "Favoritos",
    "save_favorite": "Guardar favorita",
    "remove_favorite": "Eliminar favorita",
    "no_favorites": "Aún no tienes rutas favoritas.",
    "min": "min",
    "transfer": "transbordo",
    "transfers": "transbordos",
    "direct": "Directo",
    "total_time": "Tiempo total",
    "total_cost": "Costo total",
    "map_title": "Mapa esquemático",
    "transport_guagua": "Guagua",
    "transport_concho": "Concho",
    "transport_carro_publico": "Carro público",
    "transport_motoconcho": "Motoconcho",
    "calc_rules": "Reglas de cálculo",
    "calc_rule1": "Tiempo base = suma de tiempo_min de todos los tramos.",
    "calc_rule2": "Por cada condición activa: tiempo = tiempo × (1 + tiempo_pct / 100). Resultado redondeado al minuto.",
    "calc_rule3": "Costo total = suma de costos de tramos + suma de costo_extra de condiciones activas.",
    "calc_rule4": "Ranking por defecto: tiempo total. El usuario puede alternar a costo o transbordos.",
    "dark_mode": "Modo oscuro",
    "data_saver": "Modo ahorro",
    "language": "Idioma",
    "same_sector": "El origen y el destino no pueden ser iguales.",
    "route": "Ruta",
    "via": "vía",
    "footer_text": "Proyecto académico — Datos ilustrativos de Santo Domingo, RD",
    "selected_route": "Ruta seleccionada en el mapa",
    "loading": "Cargando datos..."
  },
  "en": {
    "app_title": "GuaguaTime RD",
    "app_subtitle": "Public transport route & cost simulator",
    "origin": "Origin",
    "destination": "Destination",
    "select_origin": "Select origin",
    "select_destination": "Select destination",
    "find_routes": "Find routes",
    "conditions": "Active alerts",
    "lluvia": "Rain",
    "hora_pico_am": "AM Rush hour",
    "hora_pico_pm": "PM Rush hour",
    "paro": "Strike / Stoppage",
    "feriado": "Public holiday",
    "results": "Routes found",
    "no_results": "No routes found. Try a different origin or destination.",
    "sort_by": "Sort by",
    "sort_time": "Time",
    "sort_cost": "Cost",
    "sort_transfers": "Transfers",
    "favorites": "Favorites",
    "save_favorite": "Save as favorite",
    "remove_favorite": "Remove from favorites",
    "no_favorites": "You have no favorite routes yet.",
    "min": "min",
    "transfer": "transfer",
    "transfers": "transfers",
    "direct": "Direct",
    "total_time": "Total time",
    "total_cost": "Total cost",
    "map_title": "Schematic map",
    "transport_guagua": "Bus (Guagua)",
    "transport_concho": "Shared taxi (Concho)",
    "transport_carro_publico": "Public car",
    "transport_motoconcho": "Motorcycle taxi",
    "calc_rules": "Calculation rules",
    "calc_rule1": "Base time = sum of tiempo_min across all segments.",
    "calc_rule2": "For each active condition: time = time × (1 + tiempo_pct / 100). Result rounded to nearest minute.",
    "calc_rule3": "Total cost = sum of segment costs + sum of costo_extra from active conditions.",
    "calc_rule4": "Default ranking: total time. User may switch to cost or number of transfers.",
    "dark_mode": "Dark mode",
    "data_saver": "Data saver",
    "language": "Language",
    "same_sector": "Origin and destination cannot be the same.",
    "route": "Route",
    "via": "via",
    "footer_text": "Academic project — Illustrative data for Santo Domingo, RD",
    "selected_route": "Selected route on map",
    "loading": "Loading data..."
  }
};

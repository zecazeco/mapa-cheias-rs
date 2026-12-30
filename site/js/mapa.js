const D = window.__D || JSON.parse(document.getElementById('dados').textContent);
function guardarRodada(A) { const k = A.teste || 'agora';
  D.teste = A.teste; D.calculado = A.calculado; D.ana = A.ana; D.momentos = { [k]: A.carimbo }; D.reguas = { [k]: A.reguas };
  D.mancha = { u: A.u, mancha: A.mancha, ha: A.ha }; D.trechos = A.trechos;
  for (const h of D.hex) { const a = A.hex[h.h]; h.dom = a ? a[0] : 0; h.m = { [k]: a ? [a[1], 0, a[2]] : [0, 0, 0] }; h.fr = a ? [a[3], a[3]] : [0, 0]; } }
guardarRodada(window.__A || JSON.parse(document.getElementById('agora').textContent));
const LINK_3D = D.link_3d || 'prototipo_aproximar.html';
performance.mark('json');
const Q = new URLSearchParams(location.search);
const ALERTA = [["Normal","#9aa7b3","menos de 5 ha alagados"],["Água rasa","#e8c547","até 0,5 m de fundo"],["Água perigosa","#f08a3c","de 0,5 a 1,5 m"],["Água funda","#d63a2f","mais de 1,5 m"]];
const COTA = [["sem cota oficial","#cfd8e0"],["abaixo da atenção","#5fbf7a"],["atenção","#e8c547"],["alerta","#f08a3c"],["inundação","#d63a2f"]];
const LAT0 = -30, K = Math.cos(LAT0 * Math.PI / 180);
const px = lon => (lon + 53) * K, py = lat => -(lat - LAT0);   // só para o minimapa
const mom = D.teste || Object.keys(D.momentos)[0];
const Z_DET = D.z_detalhe || 10;
const comDado = h => h.dom >= 50;
const FK = Q.get('demo_parada') ? 1 : 0, FMIN = D.fresco_min || 0.5;
const F_DOM = 3, F_AL = 4, F_CL = 5, F_FR = 6, F_3D = 7;
const parado = h => comDado(h) && (h.fr ? h.fr[FK] : 1) < FMIN, paradoF = f => f[F_CL] >= 0 && f[F_FR] && f[F_FR][FK] < FMIN;
const OPAC = 0.8, ALFA = { normal: 0, sem: .5 * OPAC, parado: .8 * OPAC, cheia: .6 * OPAC };
const COR_SEM = '#3a4652';
const DUAS = [['Normal', '#8fd0ff', 'menos de 5 ha fora do leito'], ['Alagado', ALERTA[3][1], '5 ha ou mais fora do leito']];
const estilo = (nv, par) => nv < 0 ? { cor: COR_SEM, alfa: ALFA.sem, pat: 0 } : par ? { cor: '#4a5866', alfa: ALFA.parado, pat: 1 }
  : nv > 0 ? { cor: DUAS[1][1], alfa: ALFA.cheia, pat: 0 } : { cor: DUAS[0][1], alfa: 0.18, pat: 0 };
const estiloHex = h => estilo(comDado(h) ? h.m[mom][2] : -1, parado(h));
const estiloFilho = f => estilo(f[F_CL], paradoF(f));
const anel = v => { const r = v.map(p => [p[0], p[1]]); const a = r[0], b = r[r.length - 1]; if (a[0] !== b[0] || a[1] !== b[1]) r.push([a[0], a[1]]); return r; };
const fc = features => ({ type: 'FeatureCollection', features });
const F8 = D.f8 || [];
for (const f of F8) { f.lon = f[0] / 1e5; f.lat = f[1] / 1e5; const v = f[2]; f.pts = []; for (let i = 0; i < v.length; i += 2) f.pts.push([f.lon + v[i] / 1e5, f.lat + v[i + 1] / 1e5]); }
D.hex.forEach((h, i) => { h.i = i; if (typeof h.v[0] === 'number') { const v = h.v; h.v = []; for (let k = 0; k < v.length; k += 2) h.v.push([+(h.lon + v[k] / 1e4).toFixed(4), +(h.lat + v[k + 1] / 1e4).toFixed(4)]); } });
const GJ_HEX = fc(D.hex.map(h => ({ type: 'Feature', id: h.i, properties: { ...estiloHex(h), dado: comDado(h) ? 1 : 0 }, geometry: { type: 'Polygon', coordinates: [anel(h.v)] } })));
let MANCHA = D.mancha || null;
const GJ_F8 = fc(F8.map((f, i) => ({ type: 'Feature', id: i, properties: { ...estiloFilho(f), p: f[F_3D] ? 1 : 0 }, geometry: { type: 'Polygon', coordinates: [anel(f.pts)] } })));
const PERTO = [['#4d9be0', 'Normal', 'rio no leito'], [ALERTA[3][1], 'Alagado', 'água fora do leito, mesmo descontando a margem de erro'],
  [ALERTA[1][1], 'Incerteza', 'pode alagar ou não (margem de erro' + (MANCHA ? ` ±${MANCHA.u.toFixed(1).replace('.', ',')} m` : '') + ')']];
const textoMargem = () => { PERTO[2][2] = 'pode alagar ou não (margem de erro' + (MANCHA ? ` ±${MANCHA.u.toFixed(1).replace('.', ',')} m` : '') + ')'; };
textoMargem();
const COR_MANCHA = ['match', ['get', 'c'], 1, PERTO[0][0], 2, PERTO[1][0], PERTO[2][0]];
const GJ_MASC = fc([{ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[[-179, -85], [179, -85], [179, 85], [-179, 85], [-179, -85]], ...D.contorno.map(anel)] } }]);
const GJ_CONT = fc(D.contorno.map(c => ({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: anel(c) } })));
const GJ_RIOS = fc(D.rios.filter(r => r.p.length > 1).map(r => ({ type: 'Feature', properties: { w: Math.max(0.35, Math.min(3, Math.log10(r.a) - 2.6)) }, geometry: { type: 'LineString', coordinates: r.p } })));
function corRegua(r) { if (r.niv === null) return '#6b7785'; return COTA[(r.nc ?? -1) + 1][1]; }
const gjReguas = () => fc(D.reguas[mom].map(r => ({ type: 'Feature', properties: { cor: corRegua(r) }, geometry: { type: 'Point', coordinates: [r.lon, r.lat] } })));
const GJ_REG = gjReguas();
let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
for (const h of D.hex) { x0 = Math.min(x0, h.lon); x1 = Math.max(x1, h.lon); y0 = Math.min(y0, h.lat); y1 = Math.max(y1, h.lat); }
const RS = [[x0, y0], [x1, y1]];
const SAT = {
  esri: { n: 'Imagem © Esri, Maxar, Earthstar Geographics', maxzoom: 19,
    tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'] },
  nasa: { n: 'Imagem: Blue Marble, NASA GIBS', maxzoom: 8,
    tiles: ['https://gibs.earthdata.nasa.gov/wms/epsg3857/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.1.1&LAYERS=BlueMarble_NextGeneration&STYLES=&SRS=EPSG:3857&BBOX={bbox-epsg-3857}&WIDTH=256&HEIGHT=256&FORMAT=image/jpeg'] } };
let fonte = Q.get('sat') === 'nasa' ? 'nasa' : 'esri', falhas = 0;
const CAIXA_SAT = [RS[0][0] - 0.3, RS[0][1] - 0.3, RS[1][0] + 0.3, RS[1][1] + 0.3], Z_PERTO = 8;
const fonteSat = (f, t) => ({ type: 'raster', tiles: SAT[f].tiles, tileSize: t, maxzoom: SAT[f].maxzoom, bounds: CAIXA_SAT });
const camadasSat = () => [{ id: 'satL', type: 'raster', source: 'satL', maxzoom: Z_PERTO, paint: { 'raster-saturation': -0.2, 'raster-fade-duration': 0 } },
  { id: 'sat', type: 'raster', source: 'sat', minzoom: Z_PERTO, paint: { 'raster-saturation': -0.2, 'raster-fade-duration': 0 } }];
function atribuicao() { document.getElementById('atrib').textContent = SAT[fonte].n; }
function hachura() { const t = document.createElement('canvas'); t.width = t.height = 16; const x = t.getContext('2d');
  x.fillStyle = '#4a5866'; x.fillRect(0, 0, 16, 16); x.strokeStyle = '#8a97a4'; x.lineWidth = 4;
  x.beginPath(); x.moveTo(-4, 20); x.lineTo(20, -4); x.moveTo(12, 20); x.lineTo(20, 12); x.moveTo(-4, 4); x.lineTo(4, -4); x.stroke();
  return x.getImageData(0, 0, 16, 16); }
performance.mark('geo');
const map = new maplibregl.Map({
  pixelRatio: Math.min(window.devicePixelRatio || 1, +(Q.get('dpr') || 1.5)), fadeDuration: 0,
  hash: true,
  container: 'mapa', attributionControl: false, dragRotate: false, pitchWithRotate: false, touchPitch: false,
  bounds: RS, fitBoundsOptions: { padding: { top: 100, bottom: 160, left: 10, right: 10 } }, minZoom: 3.5, maxZoom: 17, renderWorldCopies: false,
  style: { version: 8, sources: {
      satL: fonteSat(fonte, 512), sat: fonteSat(fonte, 256),
      masc: { type: 'geojson', data: GJ_MASC },
      hex: { type: 'geojson', data: GJ_HEX, maxzoom: 11 },
      f8: { type: 'geojson', data: fc([]), maxzoom: 14 },
      mancha: { type: 'geojson', data: MANCHA ? MANCHA.mancha : fc([]), tolerance: 0.2 },
      hl: { type: 'geojson', data: fc([]) },
      rios: { type: 'geojson', data: GJ_RIOS },
      cont: { type: 'geojson', data: GJ_CONT },
      reg: { type: 'geojson', data: GJ_REG } },
    layers: [
      { id: 'fundo', type: 'background', paint: { 'background-color': '#0b1622' } },
      ...camadasSat(),
      { id: 'masc', type: 'fill', source: 'masc', paint: { 'fill-color': '#08131d', 'fill-opacity': 0.82 } },
      { id: 'hex-fill', type: 'fill', source: 'hex', maxzoom: Z_DET, filter: ['all', ['==', ['get', 'pat'], 0], ['==', ['get', 'dado'], 1]], paint: { 'fill-color': ['get', 'cor'], 'fill-opacity': ['get', 'alfa'] } },
      { id: 'hex-pat', type: 'fill', source: 'hex', maxzoom: Z_DET, filter: ['==', ['get', 'pat'], 1], paint: { 'fill-pattern': 'hachura', 'fill-opacity': ALFA.parado } },
      { id: 'hex-grade', type: 'fill', source: 'hex', minzoom: 6.5, maxzoom: Z_DET, filter: ['==', ['get', 'dado'], 1], paint: { 'fill-color': 'rgba(0,0,0,0)', 'fill-outline-color': 'rgba(8,16,24,.5)' } },
      { id: 'hex-ouro', type: 'line', source: 'hex', minzoom: 6.2, maxzoom: Z_DET, filter: ['==', ['get', 'dado'], 1], paint: { 'line-color': 'rgba(216,178,90,.55)', 'line-width': 1 } },
      { id: 'hex-contorno', type: 'line', source: 'hex', minzoom: Z_DET, filter: ['==', ['get', 'dado'], 1], paint: { 'line-color': 'rgba(235,240,245,.35)', 'line-width': 1 } },
      { id: 'mancha', type: 'fill', source: 'mancha', minzoom: Z_DET, paint: { 'fill-color': COR_MANCHA, 'fill-opacity': ['match', ['get', 'c'], 3, 0.55, 0.65] } },
      { id: 'rios', type: 'line', source: 'rios', layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#4d9be0', 'line-width': ['interpolate', ['exponential', 1.6], ['zoom'], 5, ['*', 0.6, ['get', 'w']], 8, ['*', 1.4, ['get', 'w']], 12, ['*', 4, ['get', 'w']]] } },
      { id: 'cont', type: 'line', source: 'cont', paint: { 'line-color': 'rgba(216,178,90,.8)', 'line-width': 1.4 } },
      { id: 'hl', type: 'line', source: 'hl', paint: { 'line-color': '#ffffff', 'line-width': 2 } },
      { id: 'reg', type: 'circle', source: 'reg', paint: { 'circle-color': ['get', 'cor'], 'circle-stroke-color': '#08131d',
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 5, 2.4, 7, 3.5], 'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 5, 1, 7, 1.5] } }] }
});
map.touchZoomRotate.disableRotation();
map.addImage('hachura', hachura());
map.on('error', e => {
  if (e.sourceId !== 'sat' && e.sourceId !== 'satL') { console.error(e.error || e); return; }
  if (fonte !== 'esri' || ++falhas < 3) return;
  trocarFundo('nasa');
});
function trocarFundo(f) {
  fonte = f; falhas = 0; atribuicao();
  for (const l of ['satL', 'sat']) { map.removeLayer(l); map.removeSource(l); }
  map.addSource('satL', fonteSat(f, 512)); map.addSource('sat', fonteSat(f, 256));
  for (const l of camadasSat()) map.addLayer(l, 'masc');
}
const rot = document.getElementById('rot'), ctx = rot.getContext('2d');
let W = 0, H = 0, DPR = 1;
const escala = () => 512 * 2 ** map.getZoom() / 360 / K;   // mesma escala da versão anterior (px por grau de latitude)
const dec2 = v => v.toFixed(2).replace('.', ',');
const ORDEM = D.cidades.slice().sort((a, b) => b.pop - a.pop);
const fonteCid = c => `${c.pop > 3e5 ? 700 : 600} ${c.pop > 1e6 ? 13 : c.pop > 1e5 ? 12 : 11}px Inter, system-ui, sans-serif`;
let achada = null;   // cidade buscada: sempre com nome, em dourado
function rotulos() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H); ctx.textBaseline = 'middle';
  const s = escala(), caixas = [], minPop = s < 130 ? 20000 : s < 300 ? 5000 : 0;
  for (const c of achada ? [achada, ...ORDEM] : ORDEM) {
    if (c.pop < minPop && c !== achada) continue;
    const { x, y } = map.project([c.lon, c.lat]); if (x < -10 || x > W + 10 || y < 0 || y > H) continue;
    ctx.font = fonteCid(c); const txt = c.n.toUpperCase(), w = c.w || (c.w = ctx.measureText(txt).width);
    const esq = x + 5 + w > W - 6, tx = esq ? x - 5 - w : x + 5, cx0 = Math.min(tx, x) - 4, cx1 = Math.max(tx + w, x) + 4;
    if (c !== achada && caixas.some(b => cx0 < b[1] && b[0] < cx1 && Math.abs(b[2] - y) < 16)) continue;
    caixas.push([cx0, cx1, y]); const cor = c === achada ? '#ffd166' : '#f1e7cf';
    ctx.fillStyle = cor; ctx.beginPath(); ctx.arc(x, y, c === achada ? 4 : 2.6, 0, 7); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(8,16,24,.85)'; ctx.strokeText(txt, tx, y); ctx.fillStyle = cor; ctx.fillText(txt, tx, y);
  }
  if (s >= 220) etiquetasReguas(s, caixas);
}
function etiquetasReguas(s, cidades = []) {
  ctx.font = '600 11.5px Inter, system-ui, sans-serif'; const usadas = [], h = 20;
  const livre = (bx, by, w) => !usadas.some(u => bx < u[0] + u[2] && u[0] < bx + w && Math.abs(u[1] - by) < h)
    && !cidades.some(c => bx < c[1] && c[0] < bx + w && Math.abs(c[2] - (by + h / 2)) < 18);
  for (const r of D.reguas[mom]) {
    const { x, y } = map.project([r.lon, r.lat]); if (x < -10 || x > W || y < 0 || y > H) continue;
    const num = r.niv === null ? 'sem leitura' : (r.leit === null ? `≈${r.niv.toFixed(1).replace('.', ',')} m*` : `${dec2(r.leit)} m`)
      + (r.nc >= 1 ? ` · ${COTA[r.nc + 1][0]}` : '') + (r.id >= 0.5 ? ` · há ${r.id < 1 ? Math.round(r.id * 60) + ' min' : r.id.toFixed(0).replace('.', ',') + ' h'}` : '') + (r.leit !== null && r.fo ? ` · ${r.fo}` : '') + (r.al ? ' ⚠' : ''), nome = r.n.replace(' (DCRS)', '');
    const w1 = ctx.measureText(num).width + 12, wn = s >= 400 ? ctx.measureText(nome).width + 12 : 0, by = y - h / 2;
    let bx = null, w2 = 0;
    for (const [lado, ww] of [[1, wn], [-1, wn], [1, 0], [-1, 0]]) {
      if (lado === 1 && ww === 0 && wn === 0) continue;
      const tx = lado > 0 ? x + 6 : x - 6 - w1 - ww;
      if (livre(tx, by, w1 + ww)) { bx = tx; w2 = ww; break; }
    }
    if (bx === null) continue;
    usadas.push([bx, by, w1 + w2]);
    ctx.fillStyle = corRegua(r); ctx.fillRect(bx, by, w1, h);
    if (w2) { ctx.fillStyle = '#0d1823'; ctx.fillRect(bx + w1, by, w2, h); }
    ctx.strokeStyle = 'rgba(216,178,90,.7)'; ctx.lineWidth = 1; ctx.strokeRect(bx, by, w1 + w2, h);
    ctx.fillStyle = '#0b1622'; ctx.fillText(num, bx + 6, y); if (w2) { ctx.fillStyle = '#e7edf3'; ctx.fillText(nome, bx + w1 + 6, y); }
  }
}
const aoMover = () => { rotulos(); if (innerWidth >= 900) desenharMini(); };
map.on('move', aoMover); map.on('load', aoMover);
const MED = window.__medidas = { quadros: [], blocos: 0, kb: 0 };
map.on('sourcedata', e => { for (const f of ['hex', 'satL']) if (e.sourceId === f && !performance.getEntriesByName('f_' + f).length && map.getSource(f) && map.isSourceLoaded(f)) performance.mark('f_' + f); });
map.once('load', () => { for (const l of (Q.get('ocultar') || '').split(',').concat(Q.get('sat') === '0' ? ['sat', 'satL'] : [])) if (l && map.getLayer(l)) map.setLayoutProperty(l, 'visibility', 'none'); });
{ let ult = 0; map.on('render', () => { const t = performance.now(); if (map.isMoving() && ult && t - ult < 1000) { MED.quadros.push(t - ult); if (MED.quadros.length > 300) MED.quadros.shift(); } ult = t; }); }
new PerformanceObserver(l => { for (const e of l.getEntries()) if (/arcgisonline|gibs/.test(e.name)) { MED.blocos++; MED.kb += (e.encodedBodySize || 0) / 1024; } }).observe({ type: 'resource', buffered: true });
function tempos() {
  const m = n => (performance.getEntriesByName(n)[0] || {}).startTime, nav = performance.getEntriesByType('navigation')[0] || {};
  const q = MED.quadros.slice().sort((a, b) => a - b), pq = k => q.length ? q[Math.min(q.length - 1, Math.floor(q.length * k))].toFixed(0) : '–';
  const d = (a, b) => (a != null && b != null) ? Math.round(b - a) : '–';
  return { arquivo: Math.round(nav.responseEnd || 0), maplibre: d(m('lib0'), m('lib1')), dados: d(m('lib1'), m('json')), preparo: d(m('json'), m('geo')),
    mapa: d(m('geo'), m('load')), hex: d(m('geo'), m('f_hex')), sat: d(m('geo'), m('f_satL')), pronto: Math.round(m('idle') || 0), blocos: MED.blocos, quadro_med: pq(0.5), quadro_p95: pq(0.95) };
}
if (Q.get('medir')) { const e = document.createElement('div'); e.className = 'medir'; document.body.appendChild(e);
  setInterval(() => { const t = tempos(); e.innerHTML = `arquivo ${t.arquivo} ms · MapLibre ${t.maplibre} · dados ${t.dados} · preparo ${t.preparo} · mapa ${t.mapa} · <b>pronto ${t.pronto} ms</b><br>blocos de imagem ${t.blocos} · quadro ao mexer: mediana ${t.quadro_med} ms, pior 5% ${t.quadro_p95} ms`; }, 500); }
const mv = document.getElementById('mini'), mx = mv.getContext('2d');
let miniBase = null, miniR = null;
function desenharMini() {
  const r = miniR || (miniR = mv.getBoundingClientRect()); if (!r.width) return;
  let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const h of D.hex) { a = Math.min(a, px(h.lon)); b = Math.max(b, px(h.lon)); c = Math.min(c, py(h.lat)); d = Math.max(d, py(h.lat)); }
  const s = Math.min((r.width - 16) / (b - a), (r.height - 16) / (d - c)), ox = (r.width - (b - a) * s) / 2, oy = (r.height - (d - c) * s) / 2;
  if (!miniBase || miniBase.width !== Math.round(r.width * DPR)) {
    miniBase = document.createElement('canvas'); miniBase.width = Math.round(r.width * DPR); miniBase.height = Math.round(r.height * DPR);
    const m = miniBase.getContext('2d'); m.setTransform(DPR, 0, 0, DPR, 0, 0);
    for (const h of D.hex) { const e = estiloHex(h); m.fillStyle = !comDado(h) ? '#2b3846' : e.alfa ? e.cor : '#53606c'; m.fillRect(ox + (px(h.lon) - a) * s - 1, oy + (py(h.lat) - c) * s - 1, 2.2, 2.2); }
  }
  if (mv.width !== miniBase.width) { mv.width = miniBase.width; mv.height = miniBase.height; }
  mx.setTransform(1, 0, 0, 1, 0, 0); mx.clearRect(0, 0, mv.width, mv.height); mx.drawImage(miniBase, 0, 0); mx.setTransform(DPR, 0, 0, DPR, 0, 0);
  const B = map.getBounds(), qx = px(B.getWest()), qy = py(B.getNorth());
  mx.strokeStyle = '#d8b25a'; mx.lineWidth = 1.2; mx.strokeRect(ox + (qx - a) * s, oy + (qy - c) * s, (px(B.getEast()) - qx) * s, (py(B.getSouth()) - qy) * s);
}
const folha = document.getElementById('folha'), corpo = document.getElementById('corpo');
const folhaAltura = () => folha.getBoundingClientRect().height || 120;
function posZoom() { const z = document.getElementById('zoomb'), h = folhaAltura(), at = document.getElementById('atrib'), larga = innerWidth >= 900;
  at.style.bottom = (h + (larga ? 22 : 4)) + 'px'; at.style.left = larga ? 'auto' : '8px'; at.style.right = larga ? '470px' : 'auto';
  z.style.bottom = (h + (larga ? 26 : 10)) + 'px'; z.style.display = !larga && h > innerHeight * 0.45 ? 'none' : 'flex'; }
const areaHa = h => h.area || 3600;
const km2 = ha => ha < 10 ? `${Math.round(ha)} ha` : ha < 1000 ? `${(ha / 100).toFixed(1).replace('.', ',')} km²` : `${Math.round(ha / 100).toLocaleString('pt-BR')} km²`;
function noPoligono(x, y, v) { let d = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) { const [xi, yi] = v[i], [xj, yj] = v[j]; if (((yi > y) != (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) d = !d; } return d; }
function atualizarStats() {
  let al = 0; const nv = [0, 0, 0, 0];
  for (const h of D.hex) { const m = h.m[mom]; al += m[0]; if (comDado(h) && !parado(h)) nv[m[2]]++; }
  const rr = D.reguas[mom], lendo = rr.filter(r => r.leit !== null).length;
  document.getElementById('stats').innerHTML = [[`${lendo}/${rr.length}`, 'réguas lendo'], [`${nv[0]}`, 'áreas com o rio normal'], [`${nv[1] + nv[2] + nv[3]}`, 'áreas alagadas'], [km2(al), 'alagado além do leito']]
    .map(s => `<div class="stat"><b>${s[0]}</b><span>${s[1]}</span></div>`).join('');
}
function legenda() {
  const it = (cor, n, d) => `<div><i style="background:${cor}"></i><b>${n}</b> <span>${d}</span></div>`;
  return `<div class="legenda"><div class="itens">${DUAS.map(a => it(a[1], a[0], a[2])).join('')}${it('repeating-linear-gradient(135deg,#8a97a4 0 2px,#4a5866 2px 5px)', 'Sem leitura recente', 'régua parada há mais de 3 h')}</div></div>`;
}
function margens(extra = 0) {
  const larga = innerWidth >= 900, t = larga ? 64 : 96, b = folhaAltura() + (larga ? 24 : 0), ex = innerWidth * extra, ey = (innerHeight - t - b) * extra;
  return { top: t + ey, bottom: b + ey, left: 10 + ex, right: 10 + ex };
}
const enquadrar = (dur = 550) => map.fitBounds(RS, { padding: margens(0.03), duration: dur });
let f8Pronto = false;
function carregarF8(ja) { if (!f8Pronto && (ja || map.getZoom() >= Z_DET - 1.5)) { f8Pronto = true; map.getSource('f8').setData(GJ_F8); } }
map.on('zoom', carregarF8);
let hv = { src: null, id: null };
function marcar(src, id) {
  if (hv.src === src && hv.id === id) return;
  hv = { src, id }; const f = src === 'hex' ? GJ_HEX.features[id] : src === 'f8' ? GJ_F8.features[id] : null;
  map.getSource('hl').setData(fc(f ? [f] : []));
}
function achar(p) {
  if (map.getZoom() >= Z_DET) {
    const mm = MANCHA && map.queryRenderedFeatures(p, { layers: ['mancha'] })[0]; return mm ? { src: 'mancha', c: mm.properties.c } : null;
  }
  const h = map.queryRenderedFeatures(p, { layers: ['hex-fill', 'hex-pat'] })[0];
  return h ? { src: 'hex', id: h.id, h: D.hex[h.id] } : null;
}
const Z_TOQUE = Z_DET + 0.7;
map.doubleClickZoom.disable();
let alvoToque = null, fimToque = 0;
map.on('click', e => {
  const agora = performance.now();
  if (agora < fimToque) { if (alvoToque) map.easeTo({ ...alvoToque, duration: Math.max(150, fimToque - agora) }); return; }
  const a = achar(e.point);
  if (a && a.f && a.f[F_3D]) { location.href = `${LINK_3D}?momento=${D.momentos[mom]}&abrir=${a.f[F_3D]}`; return; }
  if (a && a.src === 'mancha') return;
  const comDadoAqui = a && (a.f ? a.f[F_CL] >= 0 : comDado(a.h));
  if (!comDadoAqui) return;
  if (map.getZoom() < Z_DET) { alvoToque = { center: e.lngLat, zoom: Z_TOQUE }; fimToque = agora + 700; map.easeTo({ ...alvoToque, duration: 600 }); }
});
function dist(a, b, c, d) { const dx = (a - c) * K, dy = b - d; return Math.sqrt(dx * dx + dy * dy) * 111; }
function cidadePerto(h) { let best = null, bd = 1e9; for (const c of D.cidades) { const d = dist(c.lon, c.lat, h.lon, h.lat); if (d < bd) { bd = d; best = c; } } return bd < 12 ? best : null; }
const dicaEl = document.getElementById('dica'), cv = map.getCanvas();
const situacao = (nv, par) => nv < 0 ? 'Sem dado' : par ? 'Sem leitura recente' : `<span style="color:${DUAS[nv > 0 ? 1 : 0][1]}">${DUAS[nv > 0 ? 1 : 0][0]}</span>`;
const COM_MOUSE = matchMedia('(hover: hover)').matches;   // no celular, o toque também gera 'mousemove': sem dica nem marca
map.on('mousemove', e => {
  if (!COM_MOUSE) return;
  const a = achar(e.point);
  if (!a) { marcar(null, null); dicaEl.style.display = 'none'; cv.style.cursor = ''; return; }
  if (a.src === 'mancha') { marcar(null, null); cv.style.cursor = '';
    const t = PERTO[a.c - 1]; dicaEl.innerHTML = `<span style="color:${t[0]}"><b>${t[1]}</b></span><br>${t[2]}`;
    dicaEl.style.display = 'block'; dicaEl.style.left = (e.originalEvent.clientX + 14) + 'px'; dicaEl.style.top = (e.originalEvent.clientY + 14) + 'px'; return; }
  marcar(a.src, a.id); const u = a.f || a.h, c = cidadePerto(u);
  const st = a.f ? situacao(a.f[F_CL], paradoF(a.f)) : situacao(comDado(a.h) ? a.h.m[mom][2] : -1, parado(a.h));
  dicaEl.innerHTML = `<b>${c ? c.n : 'Área'}</b><br>${st}${a.f && a.f[F_3D] ? '<br><small>toque para ver de perto em 3D</small>' : ''}`;
  cv.style.cursor = (a.f ? a.f[F_3D] : comDado(a.h) && map.getZoom() < Z_DET) ? 'pointer' : '';
  dicaEl.style.display = 'block'; dicaEl.style.left = (e.originalEvent.clientX + 14) + 'px'; dicaEl.style.top = (e.originalEvent.clientY + 14) + 'px';
});
map.on('mouseout', () => { marcar(null, null); dicaEl.style.display = 'none'; });
document.getElementById('zMais').onclick = () => map.zoomIn();
document.getElementById('zMenos').onclick = () => map.zoomOut();
document.getElementById('zTudo').onclick = () => enquadrar();
const busca = document.getElementById('busca'), sugest = document.getElementById('sugest');
const sem = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
for (const c of D.cidades) c.k = sem(c.n);
let achadas = [], escolha = 0;
function sugerir() {
  const bruto = busca.value.trim().toLowerCase(), q = sem(bruto), acento = bruto !== q;
  const nota = c => (c.k.startsWith(q) ? 0 : c.k.includes(' ' + q) ? 1 : c.k.includes(q) ? 2 : 9) + (acento && !c.n.toLowerCase().includes(bruto) ? 3 : 0);
  achadas = !q ? [] : ORDEM.map(c => [c, nota(c)]).filter(a => a[1] < 9)
    .sort((a, b) => a[1] - b[1] || b[0].pop - a[0].pop).slice(0, 6).map(a => a[0]);
  escolha = 0;
  sugest.innerHTML = achadas.length ? achadas.map((c, i) => `<button data-i="${i}" class="${i ? '' : 'ativo'}">${c.n}<small>${c.pop.toLocaleString('pt-BR')} hab.</small></button>`).join('')
    : q ? '<button disabled>Nenhuma cidade com esse nome no RS</button>' : '';
  sugest.style.display = q ? 'block' : 'none';
}
function irPara(c) {
  achada = c; busca.value = c.n; sugest.style.display = 'none'; busca.blur();
  map.flyTo({ center: [c.lon, c.lat], zoom: Z_TOQUE + 0.3, duration: 1200 }); rotulos();
}
busca.addEventListener('input', () => { if (!busca.value) { achada = null; rotulos(); } sugerir(); });
busca.addEventListener('focus', () => { document.body.classList.add('buscando'); if (busca.value) sugerir(); });
busca.addEventListener('blur', () => setTimeout(() => { document.body.classList.remove('buscando'); sugest.style.display = 'none'; }, 200));
busca.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); escolha = (escolha + (e.key === 'ArrowDown' ? 1 : achadas.length - 1)) % Math.max(1, achadas.length);
    [...sugest.children].forEach((b, i) => b.classList.toggle('ativo', i === escolha)); }
  if (e.key === 'Enter' && achadas[escolha]) irPara(achadas[escolha]);
  if (e.key === 'Escape') { busca.value = ''; achada = null; sugerir(); busca.blur(); rotulos(); }
});
sugest.addEventListener('mousedown', e => e.preventDefault());   // não perde o foco antes do clique
sugest.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) irPara(achadas[+b.dataset.i]); });
function redimensionar() { DPR = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; rot.width = W * DPR; rot.height = H * DPR; rot.style.width = W + 'px'; rot.style.height = H + 'px'; miniBase = null; miniR = null; posZoom(); rotulos(); }
addEventListener('resize', redimensionar);
let PASSADO = null;   // hora mostrada quando não é a de agora (linha do tempo)
const SEMANA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const horaLocal = s => new Date(s.replace(' ', 'T') + ':00Z');   // só para contas de calendário: a hora escrita é a de Brasília
const horaExtenso = s => `${SEMANA[horaLocal(s).getUTCDay()]}, ${s.slice(8, 10)}/${s.slice(5, 7)}, ${+s.slice(11, 13)}h${s.slice(14, 16) === '00' ? '' : s.slice(14, 16)}`;
function mostrarHora() { const calc = D.calculado || D.ref, e = document.getElementById('momento');
  document.body.classList.toggle('passado', !!PASSADO); e.classList.toggle('passado', !!PASSADO); e.classList.toggle('sim', !!D.teste && !PASSADO);
  if (PASSADO) { e.textContent = `Você está vendo ${horaExtenso(PASSADO)}. Não é agora.` + (D.teste ? ` (Teste com a ${D.teste})` : ''); return; }
  const dt = calc ? `${calc.slice(8, 10)}/${calc.slice(5, 7)}/${calc.slice(0, 4)} ${calc.slice(11, 16)}` : '?';
  if (D.teste) e.textContent = `TESTE com a ${D.teste} · dados de ${dt}, não é agora`;
  else e.textContent = `Dados de ${dt}`; }
function mostrarAviso() { const calc = D.calculado || D.ref, e = document.getElementById('parado');
  const velho = !D.teste && calc && Date.now() - Date.parse(calc.replace(' ', 'T') + '-03:00') > 30 * 60e3;
  let txt = '';
  if (PASSADO) txt = '';   // no passado, a faixa roxa já diz a hora
  else if ((velho || Q.get('parado')) && calc) txt = `Mapa sem atualizar desde ${calc.slice(8, 10)}/${calc.slice(5, 7)} ${calc.slice(11, 16)}`;
  else if (D.ana && D.ana.pedidos && !D.ana.ok && !D.teste) { const u = D.ana.ultima;
    const desde = u ? ` desde ${u.slice(8, 10)}/${u.slice(5, 7)} ${u.slice(11, 16)}` : '';
    const outras = [...new Set(Object.values(D.ana.outra_fonte || {}))].map(f => f === 'SGB' ? 'do SGB' : `da ${f}`).sort().reverse().join(' e ');
    txt = outras ? `A ANA não responde${desde}: leituras vindas ${outras}` : D.ana.guardadas.length ? `A ANA não responde${desde}: mapa com as últimas leituras, de até 3 h` : `A ANA não responde${desde}: sem leitura recente das réguas`; }
  e.textContent = txt; e.style.display = txt ? 'block' : 'none'; }
mostrarHora(); mostrarAviso();
const legendaPerto = () => `<div class="legenda"><div class="itens" style="grid-template-columns:1fr">${PERTO.map(([c, n, d]) => `<div><i style="background:${c}"></i><b>${n}</b> <span>${d}</span></div>`).join('')}</div></div>`;
let pertoAgora = null;
function painel() { const p = map.getZoom() >= Z_DET; if (p === pertoAgora) return; pertoAgora = p;
  document.getElementById('stats').style.display = p ? 'none' : ''; corpo.innerHTML = p ? legendaPerto() : legenda(); posZoom(); }
map.on('zoom', painel);
atribuicao(); atualizarStats(); painel(); redimensionar();
function trocarRodada(A) {
  guardarRodada(A); MANCHA = D.mancha; textoMargem();
  for (const h of D.hex) Object.assign(GJ_HEX.features[h.i].properties, estiloHex(h));
  map.getSource('hex').setData(GJ_HEX); map.getSource('mancha').setData(MANCHA.mancha); map.getSource('reg').setData(gjReguas());
  miniBase = null; dicaEl.style.display = 'none';
  mostrarHora(); mostrarAviso(); atualizarStats(); pertoAgora = null; painel(); aoMover();
}
const VERSOES = [...document.scripts].flatMap(s => [...(s.src + s.textContent).matchAll(/\?v=(\w+)/g)].map(m => m[1]));
async function mudouVersao() {
  try {
    const r = await fetch('index.html', { cache: 'no-cache', signal: AbortSignal.timeout(30e3) }), h = r.ok ? await r.text() : '';
    const nova = (h.match(/js\/mapa\.js\?v=(\w+)/) || [])[1];
    if (!nova || VERSOES.every(v => h.includes('?v=' + v)) || document.body.classList.contains('buscando') || sessionStorage.getItem('versao') === nova) return false;
    sessionStorage.setItem('versao', nova); return true;
  } catch (e) { return false; }
}
let RODADA = window.__A || null, LISTA = [], INI_T = 0, alvoT = null, carregandoT = false, arrastando = false;
const T = { caixa: document.getElementById('tempo'), txt: document.getElementById('tempoTxt'), volta: document.getElementById('tempoVolta'),
  svg: document.getElementById('tempoSvg'), barra: document.getElementById('tempoBarra'), dias: document.getElementById('tempoDias') };
const HORA = 3600e3, ms = s => +horaLocal(s), guardadas = new Map();
const posT = s => Math.floor((ms(s) - INI_T) / HORA);   // lugar na barra: a hora cheia em que a rodada saiu (14h03 e 14h41 são as 14h)
async function lerLista() {
  try {
    const r = await fetch('dados/passado/lista.json', { cache: 'no-cache', signal: AbortSignal.timeout(30e3) });
    if (!r.ok) return;
    const l = (await r.json()).horas.filter(x => x[0] < RODADA.calculado);
    if (l.length < 2) return;
    const em = PASSADO || null; LISTA = l; INI_T = Math.floor(ms(l[0][0]) / HORA) * HORA;
    T.barra.max = Math.ceil((ms(RODADA.calculado) - INI_T) / HORA);
    T.barra.value = em ? posT(em) : T.barra.max;
    T.caixa.style.display = 'block'; desenharTempo(); textoTempo(); posZoom();
  } catch (e) { /* sem lista: a página fica como sempre foi, só com o mapa de agora */ }
}
function desenharTempo() {
  const n = +T.barra.max, topo = Math.max(2000, ...LISTA.map(x => x[2])), al = v => 38 * v / topo;
  T.svg.setAttribute('viewBox', `0 0 ${n} 42`);
  let s = `<rect x="0" y="40" width="${n}" height="2" fill="#33506a"/>`;
  for (const [h, , ha] of LISTA) { const x = posT(h) - 0.5; s += `<rect x="${x}" y="${(40 - al(ha)).toFixed(1)}" width="1.03" height="${al(ha).toFixed(1)}" fill="#d63a2f" opacity=".8"/><rect x="${x}" y="40" width="1.03" height="2" fill="#8fd0ff"/>`; }
  let d = '';
  for (let t = Math.ceil(INI_T / 864e5) * 864e5; t < INI_T + n * HORA; t += 864e5) { const x = (t - INI_T) / HORA, dia = new Date(t);
    s += `<rect x="${x}" y="0" width="${(n / 400).toFixed(3)}" height="42" fill="#6d8299"/>`;
    if (x / n < 0.86) d += `<span style="left:${(100 * x / n).toFixed(1)}%">${SEMANA[dia.getUTCDay()].slice(0, 3)} ${dia.getUTCDate()}</span>`; }
  T.svg.innerHTML = s; T.dias.innerHTML = d + '<span style="right:-10px;color:#fff">agora</span>';
}
const horaDaBarra = () => { const v = +T.barra.value; if (v >= +T.barra.max) return null;
  return LISTA.reduce((a, b) => Math.abs(posT(b[0]) - v) < Math.abs(posT(a[0]) - v) ? b : a); };
function textoTempo(estado) {
  const x = horaDaBarra(), dias = Math.max(1, Math.round((ms(RODADA.calculado) - INI_T) / 864e5));
  const nome = x ? horaExtenso(x[0]) : 'agora'; T.barra.setAttribute('aria-valuetext', nome);
  T.txt.innerHTML = x ? `<b>${nome}</b>${estado ? ` · ${estado}` : ''}` : `Arraste para ver ${dias > 1 ? `os últimos ${dias} dias` : 'as últimas horas'}`;
  T.volta.hidden = !x;
}
async function baixarHora(x) {
  if (guardadas.has(x[1])) return guardadas.get(x[1]);
  const r = await fetch(`dados/passado/${x[1]}.json`, { signal: AbortSignal.timeout(30e3) }); if (!r.ok) throw new Error(r.status);
  const A = await r.json(); guardadas.set(x[1], A); if (guardadas.size > 10) guardadas.delete(guardadas.keys().next().value); return A;
}
async function irParaHora() {
  alvoT = horaDaBarra(); textoTempo(); if (carregandoT) return; carregandoT = true;
  let falhou = false;
  try {
    for (;;) { const x = alvoT, chave = x ? x[0] : null; if (chave === PASSADO) break;
      const espera = setTimeout(() => textoTempo('carregando'), 250);
      let A; try { A = x ? await baixarHora(x) : RODADA; } finally { clearTimeout(espera); }
      if (x !== alvoT && !arrastando) continue;
      PASSADO = chave; trocarRodada(A); textoTempo(); await new Promise(requestAnimationFrame);
    }
  } catch (e) { falhou = true; } finally { carregandoT = false; }
  if (falhou) { const i = PASSADO; T.barra.value = i ? posT(i) : T.barra.max; textoTempo(); T.txt.append(' · sem conexão, não deu para abrir essa hora'); }
}
T.barra.addEventListener('pointerdown', () => { arrastando = true; });
for (const n of ['pointerup', 'pointercancel', 'blur']) T.barra.addEventListener(n, () => { arrastando = false; });
T.barra.addEventListener('input', irParaHora);
T.volta.onclick = () => { T.barra.value = T.barra.max; irParaHora(); };
let ultimaBusca = Date.now(), buscando = false;
async function buscarRodada() {
  if (buscando || document.hidden || D.teste || !window.__A) return;
  buscando = true; ultimaBusca = Date.now();
  try {
    const r = await fetch('dados/agora.json', { cache: 'no-cache', signal: AbortSignal.timeout(30e3) });
    const A = r.ok ? await r.json() : null;
    if (A && !A.teste && A.calculado > RODADA.calculado && A.reguas && A.hex && A.mancha) {
      if (!PASSADO && await mudouVersao()) { location.reload(); return; }
      RODADA = A; if (!PASSADO) trocarRodada(A);   // vendo o passado: guarda a nova para quando voltar, sem mexer na tela
      if (!arrastando) await lerLista();
    }
  } catch (e) { /* sem rede ou resposta cortada: fica a rodada que está na tela; o aviso cuida do resto */ }
  finally { buscando = false; }
}
map.once('load', () => {
  setInterval(buscarRodada, 120e3); setInterval(mostrarAviso, 60e3);
  const voltou = () => { if (document.hidden) return; mostrarAviso(); if (Date.now() - ultimaBusca > 20e3) buscarRodada(); };
  document.addEventListener('visibilitychange', voltou); addEventListener('online', voltou); addEventListener('pageshow', voltou);
});
map.once('load', () => {
  performance.mark('load');
  const h = Q.get('foco') && D.hex.find(h => h.h === Q.get('foco'));
  if (h) map.jumpTo({ center: [h.lon, h.lat], zoom: Z_TOQUE }); else if (!/^#[\d.]+\/-?[\d.]+\/-?[\d.]+/.test(location.hash)) enquadrar(0);
  carregarF8(); if (RODADA) lerLista();
  map.once('idle', () => { performance.mark('idle'); window.__pronto = true; setTimeout(() => carregarF8(true), 200); });
});

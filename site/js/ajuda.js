// Botão "?" e painel "Sobre", iguais em todas as telas do protótipo (embutido pelos scripts 110 e 114 em __AJUDA__).
// A página pode definir window.verHistorico() para o link discreto do histórico no fim do painel.
(function () {
  const css = `
#ajudaBt{position:fixed;z-index:50;top:calc(8px + env(safe-area-inset-top,0px));right:10px;width:40px;height:40px;border-radius:50%;
  border:1px solid rgba(0,0,0,.18);background:#fff;color:#1d2733;font:700 18px system-ui;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.25)}
#ajuda{position:fixed;inset:0;z-index:60;display:none;background:rgba(10,20,30,.55)}
#ajuda .cx{position:absolute;left:0;right:0;bottom:0;max-height:88vh;overflow:auto;background:#fff;color:#1d2733;border-radius:16px 16px 0 0;
  padding:16px 18px calc(18px + env(safe-area-inset-bottom,0px));font:14px/1.45 system-ui,sans-serif}
@media (min-width:700px){#ajuda .cx{left:50%;right:auto;bottom:auto;top:50%;transform:translate(-50%,-50%);width:560px;border-radius:16px}}
#ajuda h2{font-size:18px;margin:0 40px 6px 0}
#ajuda h3{font-size:15px;margin:16px 0 4px}
#ajuda p{margin:4px 0}
#ajuda a{color:#1d5fa8}
#ajuda .fx{position:absolute;top:10px;right:10px;width:40px;height:40px;border:0;background:#eef1f4;border-radius:50%;font-size:16px;cursor:pointer}
#ajuda .it{display:flex;gap:8px;align-items:flex-start;margin:5px 0}
#ajuda .it i{flex:none;width:18px;height:13px;border-radius:3px;margin-top:3px;border:1px solid rgba(0,0,0,.1)}
#ajuda .av{background:#fff4e0;border:1px solid #e6c58a;border-radius:10px;padding:8px 10px;margin:10px 0}
#ajuda .hist{display:block;margin-top:22px;color:#8a949e;font-size:12px;text-align:center;text-decoration:underline;background:none;border:0;width:100%;cursor:pointer}
`;
  const it = (cor, txt) => `<div class="it"><i style="background:${cor}"></i><div>${txt}</div></div>`;
  const html = `<div class="cx" role="dialog" aria-label="Sobre">
<button class="fx" aria-label="Fechar">✕</button>
<h2>Sobre este mapa</h2>
<p>Mostra onde o rio está <b>agora</b>, onde a água já saiu do leito e até onde ela pode chegar, nos rios Taquari, Caí,
Sinos e Gravataí, no Delta do Jacuí e no Guaíba. É refeito a cada 15 minutos com o nível medido nas réguas dos rios.
É uma estimativa feita por computador.</p>
<div class="av"><b>Não é alerta oficial.</b> Avisos e ordens de saída vêm da Defesa Civil. Em emergência ligue <b>199</b>.</div>

<h3>De longe: áreas de ~36 km²</h3>
${it('#8fd0ff', '<b>Normal</b>: menos de 5 hectares com água fora do leito.')}
${it('#d63a2f', '<b>Alagado</b>: 5 hectares ou mais com água fora do leito (uns 7 campos de futebol). Menos que isso só aparece de perto.')}
${it('repeating-linear-gradient(135deg,#8a97a4 0 2px,#4a5866 2px 5px)', '<b>Sem leitura recente</b>: há régua no rio, mas ela e as vizinhas que a substituem estão sem dado há mais de 3 h; a cor de antes já não vale.')}
${it('#3a4652', '<b>Sem dado</b>: nenhum rio com régua passa por ali.')}
<p>Tocar numa área aproxima o mapa naquele ponto. A busca leva direto à cidade.</p>

<h3>De perto: a água em blocos de 60 m</h3>
${it('#4d9be0', '<b>Normal</b>: rio no leito. Nos canais do Delta e no Guaíba o azul é fixo: ali é sempre água.')}
${it('#d63a2f', '<b>Alagado</b>: água fora do leito, mesmo descontando a margem de erro.')}
${it('#e8c547', '<b>Incerteza</b>: pode alagar ou não, conforme a margem de erro.')}
<p>O <b>leito</b> é a calha do rio: os blocos por onde passa a linha do rio ou a água permanente dele, vista por satélite. Fora
dela, a água conta como alagado, também na várzea, que em alguns lugares enche várias vezes por ano. Por isso o mapa pode
mostrar alagado bem antes da cota oficial de inundação da régua, que marca o primeiro dano na cidade. O banhado do Gravataí,
por exemplo, já tem água com o rio mais de 1 m abaixo da cota; ele chega a essa altura em uns 80 dias por ano.</p>
<p>Onde o satélite já mostrou o lugar <b>seco com o rio mais alto</b>, a água só aparece no mapa quando o rio passa daquele
nível: ali algo segura a água, como um dique, um aterro ou uma estrada. A medida usa imagens de maio de 2024 em diante e não vale na mata nem
perto de prédios, onde o satélite não vê a água no chão.</p>

<h3>Os últimos dias</h3>
<p>Arraste a linha branca do painel para ver como o mapa estava em cada hora dos últimos 4 dias: a água, as áreas, as réguas e
as cores mudam juntas. As barras vermelhas mostram quanto havia de água fora do leito em cada hora. É o mapa que o site mostrou
naquela hora, com as leituras que tinham chegado; ele não é refeito depois. Longe do agora, uma faixa roxa e uma moldura roxa
avisam que aquilo é passado. <b>Voltar para agora</b> traz o mapa atual.</p>

<h3>Réguas</h3>
<p>De longe aparecem só os pontos. Aproximando, cada régua ganha uma caixa com a leitura em metros; todas aparecem juntas e sempre
no mesmo lugar. <b>Toque na caixa ou no ponto</b> para ver a hora da leitura, se o rio subiu ou baixou nas últimas 3 horas, as
cotas oficiais, de onde veio a leitura, o zero da régua (medido em campo ou estimado) e as observações sobre ela. <b>≈</b>: a régua parou e o nível foi estimado pelas vizinhas. <b>–</b>: sem leitura. <b>⚠</b>: leitura que
pede conferência (salto que o rio não faz, valor parado há horas com o rio alto, nível fora de tudo o que a régua já mediu). A cor
compara o nível com as <b>cotas oficiais</b> da régua: verde abaixo da atenção, amarelo atenção, laranja alerta, vermelho inundação,
cinza-claro onde não há cota oficial, cinza-escuro sem leitura.</p>
<p><b>De onde vêm as leituras.</b> A cada 15 minutos o mapa pede todas as réguas à ANA e insiste por até 3 minutos. As que
ela não entrega são buscadas em outra fonte, também por até 3 minutos: no sistema de alerta do SGB ou na rede da Defesa Civil.
É sempre a mesma régua, com o mesmo zero, nunca uma vizinha. Se ninguém responde, vale a última leitura, de até 3 h; depois
disso a régua fica sem leitura. Quando a ANA não responde nenhuma régua, uma faixa no alto avisa.</p>
<p>As caixas do painel contam as réguas lendo, as áreas com o rio normal e alagadas, e a área alagada além do leito
(1 km² = 100 hectares). No topo fica a hora dos dados. A página aberta se atualiza sozinha
quando sai um mapa novo; se o mapa parar de atualizar, uma faixa avisa desde quando.</p>

<h3>Como é calculado</h3>
<p>Cada leitura vira metros acima do nível do mar (referencial oficial de Imbituba) com o zero oficial da régua. Entre
duas réguas, o nível é a reta entre elas mais a forma da linha d'água medida por satélite (SWOT e ICESat-2) e pelo relevo.
Um bloco alaga quando esse nível passa da altura que a água precisa subir para chegar até ele <b>pelo caminho do
rio</b> (relevo FABDEM). Áreas com dique ficam secas até o rio passar do nível em que alagaram em 2024; nos afluentes, a
água do rio principal entra pelo vale.</p>

<h3>Margem de erro (±)</h3>
<p>O nível entre as réguas tem erro, medido tirando uma régua de cada vez. Ele muda com
o rio e com a onda da cheia. Sem onda no trecho: rio baixo ou médio, ±0,4 a 0,8 m; cheio, ±0,5 a 1,0 m; acima
da cheia comum (o nível atingido em 2 de cada 3 anos, nunca acima da cota oficial), ±0,4 m no Delta e no Guaíba e ±0,7 a 1,8 m nos outros. Com a onda ainda a caminho da régua de baixo, a margem
cresce: até ±1,2 m com o rio médio, ±1,8 m cheio e ±2,3 m acima da cheia comum. Com réguas paradas no
meio do trecho, vale o erro medido com as mesmas réguas paradas, se for maior: em cheia grande no Taquari chega a vários metros. Numa cheia como a de maio de 2024 o erro pode passar disso, e no baixo Caí, com o rio subindo rápido, o
mapa tende a mostrar água a mais. Some-se o erro da régua: ±0,3 m lendo agora, mais com uma leitura antiga e o rio subindo ou baixando, mais
ainda quando estimada. A mancha é feita com o nível menos e mais a margem: daí o vermelho e o amarelo. No teste às cegas
da cheia de setembro de 2026, a margem cobriu o erro em 86 a 98% das horas; o cálculo recebeu correções
depois disso e ainda não passou por outra cheia.</p>
<p>O mapa não vê a calha debaixo d'água, diques pequenos, bueiros nem a chuva que alaga a cidade: só a cheia dos rios,
e só onde há régua.</p>

<h3>Ajustes em uso</h3>
<p>A regra é uma só para todos os rios, e o que foi medido vem primeiro. Onde falta a medida, há ajustes: o zero de 11
réguas é estimado por satélite (±0,1 a 0,5 m); o zero de Barca do Caí usa o sinal negativo, contra a nota do SGB; o de Montenegro
tem 0,40 m a mais, provisório, porque a régua lê abaixo da água; o nível em que cada dique deixa passar a água vem das cheias de 2023 e 2024; e uma régua parada é estimada pela vizinha. A lista completa
está no <a href="https://github.com/zecazeco/mapa-cheias-rs#ajustes-em-uso" target="_blank" rel="noopener">repositório do mapa</a>.</p>

<h3>De onde vêm os dados</h3>
<p>Réguas: ANA (telemetria e séries históricas), SGB (sistema de alerta) e Defesa Civil do RS. Zeros e cotas das réguas: SGB e Governo do RS.
Relevo: FABDEM e Copernicus DEM. Água permanente e cidades: ESA WorldCover. Satélites: SWOT, ICESat-2, Sentinel e Landsat.
Rios: © colaboradores do OpenStreetMap. Cheias de 2023 e 2024: UFRGS/IPH. Municípios: IBGE. Imagem de fundo: Esri e NASA.</p>
<p>Mais detalhes no <a href="https://github.com/zecazeco/mapa-cheias-rs#readme" target="_blank" rel="noopener">repositório do mapa</a>.</p>
<button class="hist" id="ajudaHist">histórico: cheia de maio/2024</button>
</div>`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const bt = document.createElement('button'); bt.id = 'ajudaBt'; bt.textContent = '?'; bt.setAttribute('aria-label', 'Sobre este mapa');
  const ov = document.createElement('div'); ov.id = 'ajuda'; ov.innerHTML = html;
  document.body.append(bt, ov);
  const fechar = () => { ov.style.display = 'none'; };
  window.abrirAjuda = () => { ov.querySelector('#ajudaHist').style.display = window.verHistorico ? 'block' : 'none'; ov.style.display = 'block'; ov.querySelector('.cx').scrollTop = 0; };
  bt.onclick = window.abrirAjuda;
  ov.querySelector('.fx').onclick = fechar;
  ov.addEventListener('click', e => { if (e.target === ov) fechar(); });
  const h = ov.querySelector('#ajudaHist');
  h.onclick = () => { fechar(); if (window.verHistorico) window.verHistorico(); };
})();

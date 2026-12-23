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
<p>Mostra onde o rio está <b>agora</b> e até onde a água chega, a partir das réguas dos rios (nível medido a cada 15 minutos).
É uma estimativa feita por computador.</p>
<div class="av"><b>Não é alerta oficial.</b> Avisos e ordens de saída vêm da Defesa Civil. Em emergência ligue <b>199</b>.</div>

<h3>O que querem dizer as cores</h3>
<p>O estado é dividido em áreas de ~36 km² (hexágonos). A cor diz <b>quão funda</b> fica a água <b>além do leito do rio</b>
(hoje o leito é o rio baixo, com os lagos e os banhados de sempre). A regra é a mesma nas áreas grandes e nas menores.</p>
${it('linear-gradient(90deg,#3f7a3a,#d8c072)', '<b>Normal</b>: menos de 1 hectare com água além do leito.')}
${it('#e8c547', '<b>Água rasa</b>: até 0,5 m de fundo.')}
${it('#f08a3c', '<b>Água perigosa</b>: de 0,5 a 1,5 m. Com meio metro, a água já derruba uma pessoa e arrasta um carro.')}
${it('#d63a2f', '<b>Água funda</b>: mais de 1,5 m, acima da cintura de um adulto.')}
${it('#3a4652', '<b>Sem dado</b>: nenhum rio com régua passa por ali.')}
${it('repeating-linear-gradient(135deg,#8a97a4 0 2px,#4a5866 2px 5px)', '<b>Sem leitura recente</b>: há régua no rio, mas ela (e as vizinhas que a substituem) não manda dado há mais de 3 h; a cor de antes já não vale.')}
<p>Quando uma régua para, o nível é estimado pelas vizinhas e a área continua com cor; a etiqueta da régua mostra "≈". Se a leitura tem mais de meia hora, a etiqueta diz a idade ("há 2 h"). O símbolo ⚠ marca uma leitura que pede conferência: salto que o rio não faz, valor parado há horas com o rio alto, nível fora de tudo o que a régua já mediu, ou um perfil do rio que sobe rio abaixo. A leitura marcada não é apagada. No topo fica sempre a data dos dados; se o mapa parar de atualizar, a faixa avisa desde quando.</p>
<p>A cor da etiqueta da régua compara o nível com as <b>cotas oficiais</b> daquela régua (SGB e Estado): verde abaixo da
atenção, amarelo na atenção, laranja no alerta, vermelho na inundação; cinza claro onde não achamos cota oficial.</p>
<p>As caixas mostram sempre o estado inteiro: as réguas lendo, com leitura de até 3 h, quantas áreas grandes estão com água
e com água perigosa (meio metro ou mais), e a área alagada além do leito em km² (1 km² = 100 hectares, uns 140 campos de futebol).
Essas cores são calculadas pelo modelo; não são os avisos da Defesa Civil.</p>

<h3>Áreas menores (ao aproximar)</h3>
<p>Ao aproximar o mapa, as áreas grandes se dividem em áreas menores, de ~0,7 km² (uns 900 m de um lado ao outro), com as mesmas cores
e a mesma regra; ao afastar, voltam as grandes. De longe, tocar numa área com dado aproxima naquele ponto, uma vez, direto às áreas menores; de perto o toque não aproxima mais (use os dedos ou os botões + e −). Longe dos rios com régua, onde não há dado,
fica só um cinza contínuo. A busca leva direto à cidade. Onde já existe a vista de perto, tocar na área menor abre essa vista.</p>

<h3>Vista de perto (3D)</h3>
<p>Relevo simplificado, com as alturas aumentadas 1,5 vez para ler melhor. Azul forte: o rio de sempre, à vista também na cheia. A água da cheia é a mesma mancha do mapa, do azul claro (rasa) ao azul médio (3 m ou mais), com uma linha escura na beira; na parede de um prédio, o azul mostra até onde a água sobe. Âmbar: a faixa que pode alagar pela margem de erro. Cinza: fora do cálculo do modelo.
Os prédios têm altura genérica. Serve para ter uma ideia do lugar, não para medir.</p>

<h3>Margem de erro (±)</h3>
<p>O nível em cada lugar é estimado a partir das réguas. Com a régua lendo agora, a margem é de <b>±0,3 m</b> (provisória); com uma leitura de algumas horas e o rio subindo, ela cresce com a idade da leitura e a velocidade da subida.
Se a régua parou, o nível é <b>estimado</b> pelas réguas vizinhas e pela vazão rio acima, com margem de <b>±0,6 m</b> (o pior erro num teste com cheias que o modelo não viu).</p>
${it('#fff4e0', '<b>estimado</b>: a régua daquele ponto não está lendo agora.')}
<p>Os níveis estão em metros acima do nível do mar (referencial oficial de Imbituba), não na leitura da régua.</p>

<h3>De onde vêm os dados</h3>
<p>Réguas: ANA (telemetria) e Defesa Civil; zeros das réguas: SGB/ANA. Relevo: FABDEM e Copernicus DEM.
Uso do solo e cidades: ESA WorldCover 2021. Prédios: Overture Maps. Rios: MGB/UFRGS. Áreas: grade H3.</p>
<p>"Agora" é a última leitura recebida; a hora aparece no topo.</p>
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

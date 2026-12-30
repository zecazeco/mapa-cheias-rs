# Mapa de cheias do RS

### ➜ Abrir o mapa: **https://zecazeco.github.io/mapa-cheias-rs/**

Mapa da água nos rios **Taquari, Caí, Sinos e Gravataí, no Delta do Jacuí e no Guaíba**, refeito a cada 15 minutos com o
nível medido nas réguas dos rios. Mostra onde o rio está agora, onde a água já saiu do leito e até onde ela pode chegar
dentro da margem de erro.

> **Não é alerta oficial.** Avisos e ordens de saída vêm da Defesa Civil. Em emergência, ligue **199**.
> O mapa é uma estimativa feita por computador a partir de medições; pode errar, e a margem de erro aparece no próprio mapa.

---

## O projeto

O objetivo é mostrar **em tempo real a mancha de cheia crescendo**, alimentada pelos dados que estão chegando, e
principalmente o **momento em que a água sai da calha** e a sequência de lugares que alagam. A ideia nasceu depois das
cheias de 2023 e 2024 no Rio Grande do Sul.

A regra do projeto é que o modelo represente o **rio físico**: cada número tem origem medida (réguas, satélite, relevo)
ou da literatura, e nada é ajustado só para "fechar" com uma cheia conhecida. Onde o método erra, o erro medido vira a
**margem de erro** mostrada no mapa, em vez de ser escondido.

## Como ler o mapa

**De longe**, o estado aparece dividido em áreas de ~36 km² (hexágonos):

| Cor | Significado |
|---|---|
| Azul claro (**Normal**) | menos de 5 hectares com água fora do leito |
| Vermelho (**Alagado**) | 5 hectares ou mais com água fora do leito (uns 7 campos de futebol); menos que isso só aparece de perto |
| Hachurado (**Sem leitura recente**) | há régua no rio, mas ela e as vizinhas que a substituem estão sem dado há mais de 3 h |
| Cinza escuro (**Sem dado**) | nenhum rio com régua passa por ali; o modelo não calcula |

**De perto**, a água aparece em blocos de 60 m:

| Cor | Significado |
|---|---|
| Azul (**Normal**) | rio no leito |
| Vermelho (**Alagado**) | água fora do leito, mesmo descontando a margem de erro |
| Amarelo (**Incerteza**) | pode alagar ou não, conforme a margem de erro |

O azul dos canais do Delta e do Guaíba é fixo, em todo zoom: ali é sempre água e o modelo não calcula alagamento. O que alaga em
volta vem do modelo.

**Réguas:** de longe aparecem só os pontos; aproximando, cada régua ganha uma caixa com a leitura em metros, todas juntas e sempre
no mesmo lugar. "≈" quer dizer que a régua parou e o nível foi estimado pelas vizinhas; "–", que está sem leitura; ⚠ marca uma
leitura que pede conferência (salto que o rio não faz, valor parado há horas com o rio alto, nível fora de tudo o que a régua já
mediu). A cor compara o nível com as **cotas oficiais** da régua: verde abaixo da atenção, amarelo atenção, laranja alerta,
vermelho inundação, cinza claro onde não há cota oficial, cinza escuro sem leitura.
Tocando na caixa ou no ponto, abre um cartão com a hora da leitura, quanto o rio subiu ou baixou em cerca de 3 horas, as cotas
oficiais, de onde veio a leitura (**ANA**, **SGB** ou **Defesa Civil**), o zero da régua (confirmado, estimado, provisório ou em
dúvida) e as observações, com a fonte de cada uma. Quando a ANA não responde, uma faixa avisa no alto; se ninguém responde, valem as
últimas leituras, de até 3 h, e numa subida rápida uma leitura de 3 h pode estar 2 a 3 m abaixo do rio.

No topo fica a hora dos dados. A página aberta se atualiza sozinha: a cada 2 minutos ela confere se saiu um mapa novo e, se
saiu, troca os dados sem sair do lugar. Se o mapa parar de atualizar, uma faixa avisa desde quando.

**Os últimos 4 dias.** Arrastando a linha branca do painel, o mapa mostra cada hora dos últimos 4 dias: água, áreas, réguas e
cores mudam juntas. É o mapa que o site mostrou naquela hora, sem recalcular. Fora do agora, uma faixa e uma moldura roxas
avisam que aquilo é passado. As barras vermelhas são a área com água fora do leito em cada hora.

## Como é calculado

A cada 15 minutos:

1. **Leitura das réguas.** Cerca de 30 réguas do SGB/ANA e da Defesa Civil do RS, com dado a cada 15 min, nesta ordem:
   - **ANA**, com novas tentativas por até 3 minutos;
   - as réguas que ela não entregou, no **sistema de alerta do SGB** ou na **rede da Defesa Civil**, por até 3 minutos:
     sempre a mesma régua, com o mesmo zero, nunca uma vizinha;
   - se ninguém respondeu, a **última leitura guardada**, de até 3 h; depois disso, a régua fica sem leitura.

   O cartão da régua diz de onde veio a leitura. Cada leitura vira **metros acima do nível do mar** (referencial oficial de Imbituba) com o zero nivelado
   oficial de cada régua (SGB/ANA). As réguas da Defesa Civil no Delta e no Guaíba ainda não têm zero oficial: o zero
   foi estimado pelo satélite SWOT e é provisório (±0,1 m). Uma régua fora da linha do rio entra no cálculo
   se estiver ligada a ela por água permanente (ESA WorldCover): no Guaíba, Barra do Ribeiro entra; Itapuã e Eldorado
   do Sul não.
2. **Conferência automática.** Saltos impossíveis, sensor travado e valores fora de tudo o que a régua já mediu ganham
   a marca ⚠.
3. **Régua parada.** O nível é estimado pela régua vizinha (relação entre as duas, testada em cheias que o cálculo não
   tinha visto). A caixa da régua mostra "≈" e a margem de erro cresce.
4. **Nível entre as réguas.** Entre duas réguas, o nível é a reta entre elas mais a forma da linha d'água medida por
   satélite: altimetria da superfície da água do **SWOT** (NASA/CNES), laser do **ICESat-2** (NASA) e o perfil do rio no
   relevo. Uma medida do SWOT só entra se as outras medidas da mesma passagem, a até 2 km, a confirmarem (até 1 m da
   reta delas); e sai a medida que faz a linha d'água subir rio abaixo (mais de 1 m acima de uma régua ou das medidas
   rio acima, na mesma passagem). Assim a água ao lado do rio e as medidas isoladas ficam fora. Das
   passagens, valem as cinco com o rio mais parecido com o de agora; cada uma vira uma linha contínua com as próprias
   medidas, e o nível usa a mediana das cinco linhas. Cada fonte entra com
   peso pelo seu erro, medido tirando uma régua de cada vez e tentando adivinhá-la (no Delta, só em réguas a pelo
   menos 500 m da vizinha: mais perto, qualquer fonte acerta). Nas barragens a linha d'água tem um degrau. Em Bom
   Retiro do Sul, o nível logo acima da barragem vem da relação medida pelo SWOT com a régua de jusante: o lago fica em
   ~12,2 m e, quando a cheia afoga a barragem, ~1,4 m acima da régua. Em Amarópolis, sem régua junto, cada lado usa só
   as medidas daquele lado. A linha dos rios vem do OpenStreetMap, conferida com imagens do Sentinel-2.
5. **Mancha.** O relevo (FABDEM, 30 m) foi preparado uma vez: para cada bloco de 60 m, a altura que a água
   precisa subir para chegar até ele **pelo caminho do rio** (uma baixada isolada atrás de um morro não enche só porque
   está baixa). O "rio de sempre" é a água permanente do ESA WorldCover ligada à linha do rio. Na rodada, alaga o
   bloco onde o nível do rio passa dessa altura.
6. **Leito.** O leito é a **calha do rio**: os blocos por onde passa a linha do rio (OpenStreetMap) ou a água permanente
   dele, vista por satélite (ESA WorldCover). A regra é a mesma em todos os rios. Fora da calha, a água conta como
   alagado, também na várzea, que em alguns lugares enche várias vezes por ano. Por isso o mapa pode mostrar alagado
   bem antes da cota oficial de inundação da régua, que marca o primeiro dano na cidade.
   O banhado do Gravataí, por exemplo, já tem água com o rio mais de 1 m abaixo da cota; ele chega a essa altura em uns
   80 dias por ano.
   Onde imagens de satélite (Sentinel-2, 116 datas de maio de 2024 a dezembro de 2026) já mostraram o bloco seco com o
   rio mais alto, ele só alaga acima desse nível: ali um dique, um aterro ou uma estrada segura a água. A medida não vale
   na mata nem perto de prédios, onde o satélite não vê a água no chão.
7. **Diques e afluentes.** Áreas protegidas por diques (pôlderes) ficam secas enquanto o rio não passa do nível em que
   elas alagaram em 2024; se alagam, continuam alagadas. Nos afluentes, a água do rio principal entra pelo vale até o
   nível do rio (remanso).
8. **Margem de erro.** A mancha é calculada três vezes: com o nível estimado, com o nível menos a margem e com o nível
   mais a margem. O que alaga até no nível mais baixo é **Alagado**; o que só alaga no mais alto é **Incerteza**.

## Margem de erro e validação

A margem junta o erro da régua (±0,3 m com a régua lendo agora, mais conforme a idade da leitura e a velocidade com
que o rio sobe ou baixa; o pior erro do teste para régua estimada) com o erro do nível entre as réguas, **medido tirando uma régua
de cada vez**, em todos os rios pela mesma regra. É o valor que cobre 9 de cada 10 horas medidas e muda com o estado do rio e
com a onda da cheia: na tabela, **sem onda / com onda** no trecho. Há onda quando uma régua subiu mais de 30 cm em 3 h e ainda não
passou o tempo que a cheia leva até a régua de baixo, medido nas cheias (1 a 5 h no vale do Taquari, 14 h de Barca do Caí a
Montenegro):

| Rio | baixo | médio | cheio | acima da cheia comum |
|---|---|---|---|---|
| Taquari | ±0,6 / ±0,5 m | ±0,6 / ±0,5 m | ±0,8 / ±1,0 m | ±1,8 / ±2,2 m |
| Caí acima de Barca | ±0,7 / ±0,7 m | ±0,8 / ±0,8 m | ±1,0 / ±0,8 m | ±1,6 / ±1,6 m |
| Baixo Caí | ±0,4 / ±0,3 m | ±0,5 / ±1,2 m | ±0,6 / ±1,8 m | ±0,7 / ±2,3 m |
| Delta do Jacuí e Guaíba | ±0,6 / ±0,6 m | ±0,5 / ±0,8 m | ±0,5 / ±0,5 m | ±0,5 / ±0,5 m |
| Sinos acima de Campo Bom | ±0,7 / ±0,7 m | ±0,8 / ±1,2 m | ±1,0 / ±1,8 m | ±1,8 / ±2,3 m |

Cheia comum é o nível que a régua atinge em 2 de cada 3 anos (série histórica da ANA), nunca acima da cota oficial de inundação.
No Sinos acima de Campo Bom não há régua no meio para medir; usa-se a maior margem medida nos outros rios.

**Com réguas paradas:** o trecho entre duas réguas lendo, com outras paradas no meio, usa o erro medido tirando esse mesmo grupo de
réguas, se for maior que o da tabela. No Taquari, com quatro réguas paradas, a margem passou de cobrir 77% para 96% das horas
medidas (50% para 88% na cheia de maio de 2024), e acima da cheia comum chega a ±2,8 a 4,9 m. No Caí acima de Barca ainda há poucas medidas para isso.

**Onde a margem não basta:** numa cheia como a de maio de 2024 o erro acima da cheia comum passou da margem em 3 de cada 10 horas
medidas (até 6,9 m em Estrela). No baixo Caí, com o rio subindo rápido, o mapa tende a mostrar água a mais, porque a onda
ainda não chegou a Montenegro: na cheia de setembro de 2026, acima da cheia comum e com onda, a margem cobriu 6 de cada 10 horas.

Conferências feitas:
- **Cheia de maio de 2024:** manchas da UFRGS/IPH e marcas de cheia niveladas pelo SGB. No Taquari, 79% das marcas
  ficaram dentro da margem.
- **Teste às cegas na cheia de setembro de 2026**, com o método congelado antes: a margem cobriu o erro em 86% das horas
  no Taquari, 90% no baixo Caí, 98% no Caí alto e 97% no Delta; o erro no pico ficou dentro de ±1 m em 9 de 12 réguas.
  O cálculo recebeu correções em dezembro de 2026 e ainda não passou por outra cheia.

## Limitações

- O satélite e o relevo não veem a **calha debaixo d'água** nem a parte da várzea que escoa: entre réguas distantes o
  erro na cheia pode passar de 1,5 m. Por isso a faixa amarela.
- Pontos fracos conhecidos: Montenegro (zero da régua com correção provisória, pouco conferida acima de 5 m de régua; perto dela o SWOT mede água fora do rio, e
  essas medidas saem pela regra de não subir rio abaixo) e a barragem de Bom Retiro do Sul na cheia (a perda de
  ~1,4 m com a barragem afogada foi medida em só 3 passagens).
- Encantado: na cheia de setembro de 2023 a régua mudou de lugar, 1,1 km rio abaixo (posição do cadastro da ANA). O
  cálculo usa a régua no lugar em que ela estava em cada data, com o zero oficial, sem correção no nível. No lugar novo, a
  leitura bate com a água medida pelo SWOT (diferença mediana de 4 cm).
- Em alguns trechos o nível calculado ainda sobe rio abaixo, o que um rio não faz: até 1,0 m logo acima da barragem de
  Bom Retiro do Sul e 0,8 m uns 8 km acima de Estrela, na reprodução de maio de 2024. É ruído das medidas de satélite; não foi
  tirado à mão.
- No Jacuí (São Jerônimo e Charqueadas) o cálculo só foi testado com o rio baixo e médio, de agosto a dezembro de 2026,
  quando as réguas da Defesa Civil passaram a ter dados. A margem dali vem de outras réguas do Delta.
- O relevo de 30 m não vê diques pequenos, bueiros e valas; a água pode aparecer onde não chega, ou o contrário.
- Só a cheia dos rios: alagamento por chuva forte na cidade, falta de drenagem ou enxurrada em arroio não entram.
- Só onde há régua: rios sem régua, ou com todas as réguas paradas, ficam sem cálculo.

## Ajustes em uso

O que foi medido no rio vem primeiro, e a regra de cálculo é uma só para todos os rios. Onde falta a medida, há estes
ajustes:

| Onde | O que é feito | Por quê |
|---|---|---|
| Barca do Caí | zero da régua em −0,76 m, com o sinal trocado em relação à nota do SGB (+0,756) | o HidroWeb e o relatório do sistema de alerta do Caí dão o valor negativo |
| Montenegro | zero oficial mais 0,40 m (±0,15 m), provisório | a régua lê abaixo da água medida pelo satélite (0,40 m, em 42 passagens de 2023 a 2026) e pela régua da Defesa Civil a 1,9 km (0,37 m); com o zero oficial, ficava abaixo de Porto Alegre com o rio baixo |
| Defesa Civil no Delta e no Guaíba: São Jerônimo, Charqueadas, Eldorado do Sul, Ipanema, Barra do Ribeiro e Itapuã | zero estimado pelo SWOT (±0,1 m) | sem zero nivelado |
| Caí: Nova Petrópolis-Caxias, Vale Real, Feliz e Bom Princípio | zero estimado pelo SWOT (±0,5 m) | sem zero nivelado |
| Sinos: Foz do Paranhana | zero estimado pelo SWOT e pelo ICESat-2 (±0,3 m) | sem zero nivelado |
| Ipanema (Defesa Civil) | leitura abaixo de 0,85 m não vale | o sensor não desce disso |
| Ponte da BR-386, Triunfo e São Jerônimo (SGB) | fora do cálculo | zero incoerente, ou sem telemetria |
| Régua parada | nível estimado pela vizinha ("≈") | sem leitura |
| Régua da cidade de Taquari parada | nível do Delta na foz do Taquari | fecha o trecho final do rio |
| Diques | área seca até o nível em que alagou nas cheias de 2023 e 2024 | altura do dique não medida |
| Sinos acima de Campo Bom | peso das fontes arbitrado e a maior margem medida nos outros rios | nenhuma régua no meio para medir |

## Fontes de dados

| Dado | Fonte |
|---|---|
| Nível das réguas (tempo real e séries históricas) | ANA (telemetria e HidroWeb); se ela não responde, sistema de alerta do SGB |
| Réguas da Defesa Civil | Defesa Civil do RS (pela telemetria da ANA ou, se ela não responde, direto da rede da Defesa Civil) |
| Zeros das réguas, cotas de atenção, alerta e inundação, marcas de 2024 | SGB (Serviço Geológico do Brasil) e Governo do RS |
| Relevo | FABDEM (Universidade de Bristol / Fathom, CC BY-NC-SA 4.0) e Copernicus DEM |
| Água permanente e áreas urbanas | ESA WorldCover 2021 (CC BY 4.0) |
| Linha d'água por satélite | SWOT (NASA/CNES, PO.DAAC) e ICESat-2 (NASA/NSIDC) |
| Imagens para conferência | Sentinel-1 e Sentinel-2 (Copernicus) e Landsat (USGS/NASA) |
| Linha dos rios | © colaboradores do OpenStreetMap (ODbL) |
| Cheias de 2023 e 2024, modelo MGB | Pacote UFRGS/IPH (Paiva et al., 2025, Zenodo 16929471, CC BY) |
| Municípios e população | IBGE (Censo 2022) |
| Áreas do mapa | grade hexagonal H3 |
| Imagem de fundo | Esri World Imagery e NASA GIBS (Blue Marble) |

## Como o site é atualizado

- `site/`: o site estático (MapLibre GL), publicado no GitHub Pages. Fontes Inter e Cinzel em `site/fontes/` (licença
  SIL OFL 1.1).
- `.github/workflows/rodada.yml`: a cada 15 minutos um agendador externo dispara o fluxo pela API do GitHub (o
  agendamento do próprio GitHub fica de reserva). O fluxo busca o código do cálculo (repositório privado), lê as réguas,
  calcula a rodada (~1 min), grava `site/dados/agora.json` e publica o site.
- `.github/guardar_hora.py`: guarda a primeira rodada de cada hora, por 4 dias, para a linha do tempo.

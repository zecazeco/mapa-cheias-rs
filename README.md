# Mapa de cheias do RS

Mapa da água nos rios Taquari, Caí, Sinos, Gravataí, no Delta do Jacuí e no Guaíba, atualizado a cada 15 minutos com
as réguas da ANA e da Defesa Civil.

**Não é alerta oficial.** Em caso de cheia, siga a Defesa Civil.

- `site/`: o site estático (MapLibre GL), publicado no GitHub Pages. Fontes Inter e Cinzel em `site/fontes/` (licença
  SIL OFL 1.1, `site/fontes/OFL.txt`).
- `.github/workflows/rodada.yml`: calcula a rodada e publica o site com o resultado (`dados/agora.json`). Disparado a
  cada 15 min por um agendador externo pela API do GitHub; o agendamento do próprio GitHub fica de reserva.

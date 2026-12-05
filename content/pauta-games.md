# Pauta de Games do BestHard

Usada pela tarefa agendada de Games (uma vez por semana). Diferente da pauta de
hardware, **o tema não é escolhido de antemão**: notícia envelhece, então a
tarefa pesquisa o que está em alta no dia e escolhe o melhor assunto com as
regras abaixo. Esta lista só guarda as regras, os temas fixos opcionais e o
histórico.

Como editar:

- Para dar uma prioridade, escreva um tema na seção "Temas indicados pelo Ronaldo"
  no formato `- [ ] slug | subcategoria | título provisório | ângulo e fontes`.
  Se houver um item `[ ]` ali, a tarefa usa o primeiro. Se não houver, escolhe sozinha.
- Para pular um tema, troque `[ ]` por `[-]`.
- A tarefa troca `[ ]` por `[x]` e registra o artigo em "Publicados pela automação".

## Regras para escolher o tema (quando não há indicação)

1. Só assuntos com **pelo menos 2 veículos independentes** cobrindo no mesmo dia (PC Gamer, VGC, Eurogamer, RPS, IGN) ou fonte oficial do estúdio/loja.
2. Só assuntos com **ângulo de PC ou hardware** (requisitos, desempenho, preço de jogo na Steam, VRAM/RAM/SSD, lançamento no PC).
3. Separar sempre **volume** (quanto se joga/busca), **aceleração** (crescimento sobre o normal) e **repercussão** (quantos veículos). Citar a data da consulta.
4. Evitar: vazamentos e builds vazadas, boatos como tema principal, pirataria/mods sobre material vazado, spoilers pesados, notícias sobre pessoas físicas, política, tragédias.
5. Preço de jogo só da Steam Brasil, lido no dia, com "consultado em DD/MM/AAAA".
6. Nada de captura de tela, arte, trailer ou logo de terceiros. Imagem só se for arte própria.
7. Não repetir assunto já publicado nos últimos 14 dias, a menos que haja fato novo (nesse caso, atualizar o artigo antigo em vez de criar um novo é decisão do Ronaldo: a tarefa só avisa no resumo).

## Fontes de pesquisa (acessíveis pelo ambiente)

- Steam: `https://store.steampowered.com/api/featuredcategories?cc=br&l=portuguese`, `https://api.steampowered.com/ISteamChartsService/GetMostPlayedGames/v1/`, `https://api.steampowered.com/ISteamChartsService/GetGamesByConcurrentPlayers/v1/`, `https://store.steampowered.com/api/appdetails?appids=<id>&cc=br&l=portuguese`
- Google Trends (RSS): `https://trends.google.com/trending/rss?geo=BR` e `?geo=US`
- RSS: `https://www.pcgamer.com/rss/`, `https://www.videogameschronicle.com/feed/`, `https://www.eurogamer.net/feed`, `https://www.rockpapershotgun.com/feed`, `https://www.ign.com/rss/v2/articles/feed`
- Bloqueados para acesso automático em 30/11/2026: SteamDB, TwitchTracker, Reddit (API), página inicial da IGN. Não insistir.

## Temas indicados pelo Ronaldo

(vazio)

## Publicados pela automação

(A tarefa acrescenta uma linha aqui a cada artigo: data, slug e branch.)

- 2026-11-30 · red-dead-redemption-2-recorde-steam-gta-6-pc-2026 · publicado (PR #15), preparado manualmente

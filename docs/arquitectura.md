# Arquitectura e modelo de dados v1 do Just Talk

A aplicação web tem um cliente React com Vite, uma API FastAPI e PostgreSQL 16. A primeira migração já cria a tabela `users`. O restante modelo abaixo orienta a implementação das histórias de jogo, histórico e multijogador. [Plano do Projecto v1.0](gestao/artefactos/04-plano-do-projecto.pdf) · [Migração inicial](../backend/alembic/versions/0001_create_users.py) · [Issue #8](https://github.com/Grupo-IV/just-talk/issues/8)

## Componentes

```mermaid
flowchart LR
    Player["Jogador · navegador"]
    Frontend["React + Vite<br/>publicação em Vercel"]
    Speech["Web Speech API<br/>reconhecimento no navegador"]
    API["FastAPI · Render<br/>validação, regras e pontuação"]
    Data["PostgreSQL 16<br/>Compose em local, Neon em testes"]

    Player --> Frontend
    Frontend <-->|"Microfone e transcrição"| Speech
    Frontend <-->|"REST / HTTPS"| API
    Frontend <-->|"WebSocket / WSS · Duel"| API
    API <-->|"SQLAlchemy + psycopg"| Data
```

| Componente | Responsabilidade |
| --- | --- |
| **Cliente React e Vite** | Apresenta os temas, modos, rondas, feedback e histórico. Envia a transcrição ao backend. |
| **Web Speech API** | Pede permissão de microfone e devolve a transcrição. O navegador pode recorrer a um serviço remoto para reconhecer a voz. O backend do Just Talk recebe o texto necessário à ronda. [Spike de voz #5](https://github.com/Grupo-IV/just-talk/issues/5) |
| **FastAPI** | Expõe REST para contas, catálogo, rondas e histórico. Valida as respostas e calcula a pontuação. O WebSocket previsto para o Duel distribui o estado da sala e os eventos da ronda. [Spike de WebSockets #7](https://github.com/Grupo-IV/just-talk/issues/7) |
| **PostgreSQL 16** | Persiste utilizadores, conteúdo, sessões, rondas e resultados. SQLAlchemy e psycopg ligam a API à base de dados. Alembic versiona o esquema. [Issue #3](https://github.com/Grupo-IV/just-talk/issues/3) |

Numa ronda, o cliente apresenta o desafio e obtém a transcrição do navegador. O backend aplica as regras do modo, calcula a pontuação e devolve o resultado ao cliente. Guardar o resultado por ronda permite apresentar o histórico de sessões. No Duel, a API envia a mesma informação de jogo aos dois jogadores por WebSocket. O contrato de sincronização e reconexão será refinado no spike. [Resultado da ronda #20](https://github.com/Grupo-IV/just-talk/issues/20) · [Marco M4](https://github.com/Grupo-IV/just-talk/milestone/3)

## Modelo de dados inicial

```mermaid
erDiagram
    USERS ||--o{ SESSION_PLAYERS : participa
    THEMES ||--o{ VOCABULARY_ENTRIES : contem
    THEMES ||--o{ SESSIONS : orienta
    SESSIONS ||--o{ SESSION_PLAYERS : inclui
    SESSIONS ||--o{ ROUNDS : agrupa
    ROUNDS ||--o{ ROUND_SCORES : recebe
    SESSION_PLAYERS ||--o{ ROUND_SCORES : obtem
```

| Tabela | Campos e regras iniciais |
| --- | --- |
| `users` | ID, e-mail único, hash da palavra-passe e data de criação. Corresponde à migração inicial. |
| `themes` | ID, identificador único e nome visível do tema. |
| `vocabulary_entries` | ID, tema, termo ou expressão em inglês e variantes aceites. Cada entrada pertence a um tema. |
| `sessions` | ID, tema, modo, estado e datas de início e fim. Uma sessão pode conter várias rondas. |
| `session_players` | ID, sessão e utilizador registado. A combinação sessão e utilizador é única. O TalkBot é identificado pelo modo e pelas regras do servidor. |
| `rounds` | ID, sessão, posição na sessão, desafio e datas de início e fim. A posição é única dentro da sessão. |
| `round_scores` | Ronda, participante e pontos calculados pelo servidor. Cada participante tem, no máximo, um resultado por ronda, e ambos pertencem à mesma sessão. |

## Decisões e ambientes

- **PostgreSQL 16 em todos os ambientes.** Em desenvolvimento, a base corre em Docker Compose. Em testes, o frontend é publicado na Vercel e a API no Render, ligada ao Neon. Para produção, o plano prevê PostgreSQL no Render. A API lê a ligação em `DATABASE_URL`. [Política do quadro](gestao/scrumban.md) · [Ambiente de testes #10](https://github.com/Grupo-IV/just-talk/issues/10)
- **TalkBot por regras no piloto.** O modo VS Computer usa regras de jogo e o dicionário de vocabulário. O backend calcula os resultados. IA generativa e avaliação fonética pertencem ao Projecto Integrador. [Plano do Projecto v1.0](gestao/artefactos/04-plano-do-projecto.pdf)

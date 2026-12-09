# Política do quadro ScrumBan — JUST TALK

Fonte: Plano do Projecto v1.0 (27/11/2026) e Etapa 2 (metodologia ScrumBan).
Quadro: [GitHub Project "Just Talk - Scrumban"](https://github.com/orgs/Grupo-IV/projects/3).
Referência metodológica: Ajay Reddy, *The Scrumban [R]Evolution* (2016) — políticas explícitas,
limitação do WIP, gestão do fluxo e melhoria contínua.

## Papéis

| Papel | Pessoa |
|---|---|
| Product Owner / Gestor de Projecto | Emanuel Carneiro dos Santos (decisão da equipa de 07/12/2026) |
| Professor e aprovador dos marcos | Emanuel Igraça Miguel Tunga |
| Equipa | Carlos Tchípia, Emanuel dos Santos, José Tala |

> Nota: o Plano v1.0 atribui o papel de PO/Gestor a Carlos Tchípia. Actualizar o plano ou esta
> tabela quando a redistribuição de papéis for registada em acta.

## Colunas e critérios de passagem

As colunas do GitHub ficam com os nomes em inglês para não quebrar as automações nativas do
Projects ("Item closed → Done", "PR merged → Done", etc.). Correspondência com o plano:

| GitHub | Plano | Entra quando… | Limite WIP |
|---|---|---|---|
| Backlog | Backlog | a ideia está registada como issue | — |
| Ready | A Fazer | cumpre a Definition of Ready | 8 (repor quando < 5) |
| In progress | Em Progresso | alguém a puxou e a atribuiu a si | **6** (2 por membro) |
| In review | Em Revisão | tem PR aberto e pronto para revisão | **3** |
| Done | Concluído | cumpre a Definition of Done | — |

- **Planeamento sob demanda:** quando **Ready** tiver menos de 5 itens, o PO repõe a coluna
  a partir do Backlog, por ordem de prioridade MoSCoW.
- **Sistema pull:** ninguém empurra trabalho; cada membro puxa o item mais prioritário de Ready.
- **In review limitado a 3:** com 3 pessoas, a revisão é o gargalo provável. Se a coluna encher,
  rever PRs tem prioridade sobre começar trabalho novo ("stop starting, start finishing").
- **Expedite:** bugs de severidade crítica levam a label `expedite`, passam à frente e podem
  exceder o WIP de In progress em 1.

## Definition of Ready

- [ ] História no formato "Como… quero… para que…" ou objectivo técnico claro
- [ ] Critérios de aceitação verificáveis
- [ ] Estimativa ≤ 2 dias (senão, dividir)
- [ ] Campos do board preenchidos: MoSCoW, Area, Estimate, Iteration, Milestone
- [ ] Dependências conhecidas e não bloqueantes

## Definition of Done

1. Código revisto num Pull Request por outro membro.
2. Testes a passar na integração contínua.
3. Critérios de aceitação verificados.
4. Documentação actualizada.
5. Funcionalidade publicada no ambiente de testes.

## Campos do board

| Campo | Valores | Uso |
|---|---|---|
| Status | Backlog, Ready, In progress, In review, Done | coluna do quadro |
| MoSCoW | Must, Should, Could, Won't | prioridade; atraso > 1 semana → reduzir ao conjunto Must. O campo "Priority" nativo do GitHub não é usado |
| Area | Frontend, Backend, DevOps, QA/Testes, UX/UI, Gestão, Documentação | frente de trabalho |
| Estimate | número, em dias de trabalho (0,5 · 1 · 2) | itens > 2 dias são divididos |
| Iteration | Iterações 0–4 e S15 (ver abaixo) | planeamento quinzenal |

Labels do repositório: `tipo: …` (user story, tarefa, bug, spike, documentação), `severidade: …`
(bugs), `bloqueado`, `expedite` e `PI (2.º semestre)` para ideias fora do escopo do piloto.

## Iterações e marcos

| Iteração | Datas | Marco |
|---|---|---|
| 0 — Fundação | 30/11–06/12/2026 (S8) | M2 — 06/12/2026 |
| 1 — Núcleo de voz | 07/12–20/12/2026 (S9–S10) | M3 (v0.1) — 20/12/2026 |
| Pausa festiva (reserva) | 21/12/2026–03/01/2027 | — |
| 2 — Modos e multijogador | 04/01–17/01/2027 (S11–S12) | M4 (v0.2) — 17/01/2027 |
| 3 — TalkBot e ranking | 18/01–24/01/2027 (S13) | M5 (v0.9) — 24/01/2027, congelamento do escopo |
| 4 — Beta e estabilização | 25/01–31/01/2027 (S14) | M6 — 31/01/2027 |
| S15 — Entrega | 01/02–07/02/2027 | M7 (v1.0) — até 05/02/2027 |

## Cadências

- **Daily** de 15 min (dias úteis, canal de voz do Discord), à volta do quadro: o que avançou,
  o que está bloqueado, se o WIP está a ser respeitado.
- **Revisão** no fim de cada iteração, com demonstração ao Professor Tunga.
- **Retrospectiva** em cada iteração, com revisão do registo de riscos e das métricas.
- **Comunicação:** Discord (oficial, com notificações do GitHub); WhatsApp para avisos urgentes,
  parceiros e beta testers.

## Métricas (Insights do GitHub Projects)

| Métrica | Meta |
|---|---|
| Cycle time médio por tarefa | ≤ 4 dias |
| Throughput por iteração | ≥ 10 tarefas |
| Backlog "Must" do MVP concluído | ≥ 90 % em M5 |
| Defeitos críticos abertos | 0 antes de M7 |

O diagrama de fluxo cumulativo (CFD) e o burn-up ficam em **Insights** do Project.

## Decisões de escopo registadas

- **Base de dados:** PostgreSQL 16 em todos os ambientes (Docker Compose local, Neon nos testes,
  Render em produção). A menção a SQLite na apresentação inicial fica substituída.
- **IA:** o TalkBot do piloto (VS Computer) funciona por regras e dicionário. IA generativa e
  avaliação fonética ficam para o 2.º semestre (PI), com a label `PI (2.º semestre)`.
- **Ferramentas:** GitHub Projects para o quadro (não Trello); Discord e WhatsApp para comunicação.

# Política do board Scrumban — JUST TALK

Base: Plano do Projecto v1.0 (27/11/2026), Termo de Abertura e Etapa 2, realinhados ao
**kickoff da execução de 07/12/2026**. Board: [GitHub Project "Just Talk - Scrumban"](https://github.com/orgs/Grupo-IV/projects/3).
Referência: Ajay Reddy, *The Scrumban [R]Evolution* (2016) — políticas explícitas, WIP limits,
gestão do fluxo, classes of service e melhoria contínua.

## Papéis

Somos 3 estudantes: os papéis são oficiais mas não exclusivos. Toda a equipa desenvolve.

| Papel | Quem | Responsabilidade |
|---|---|---|
| Product Owner | Emanuel Carneiro dos Santos | Ordena o Backlog (MoSCoW), faz o Replenishment, aceita o trabalho em Done. Também desenvolve |
| Flow Manager | a definir pela equipa | Saúde do board, WIP limits, bloqueios e métricas de fluxo |
| Team (cross-functional) | Carlos Tchípia, Emanuel dos Santos, José Tala | Puxa trabalho de qualquer Area; cada item tem um único assignee |
| Stakeholder / aprovador | Prof. Emanuel Igraça Miguel Tunga | Valida os marcos nas Iteration Reviews |

O campo **Area** diz o tipo de trabalho (Frontend, Backend…), não quem o faz.

## Workflow e WIP limits

| Coluna | Entra quando… | WIP limit |
|---|---|---|
| Backlog | o pedido está registado como issue | — |
| Ready | cumpre a Definition of Ready | 8 (Replenishment quando < 5) |
| In Progress | alguém o puxou e o atribuiu a si | **6** (2 por pessoa) |
| Review | tem PR aberto e pronto para revisão | **3** |
| Done | cumpre a Definition of Done | — |

- **Pull system:** ninguém empurra trabalho; cada pessoa puxa o item mais prioritário de Ready.
- **Review limitado a 3:** com 3 pessoas a revisão é o gargalo provável. Se encher, rever PRs
  passa à frente de começar trabalho novo (*stop starting, start finishing*).
- **Bloqueios:** label `bloqueado` + comentário com o motivo; tratar na Daily stand-up.

## Classes of Service (campo do board)

| Class of Service | Uso | Política |
|---|---|---|
| Expedite | bug de severidade crítica | passa à frente e pode exceder o WIP de In Progress em 1 |
| Fixed Date | trabalho com data marcada (marcos com o professor) | puxar a tempo de cumprir a data |
| Standard | a maior parte do trabalho | por ordem MoSCoW |
| Intangible | dívida técnica, melhorias | quando houver folga |

## Definition of Ready

- [ ] História "Como… quero… para que…" ou objectivo técnico claro
- [ ] Critérios de aceitação verificáveis
- [ ] Estimate ≤ 2 dias (senão, dividir)
- [ ] Campos preenchidos: MoSCoW, Area, Estimate, Iteration, Class of Service, Milestone
- [ ] Dependências conhecidas e não bloqueantes

## Definition of Done

1. Código revisto num Pull Request por outro membro.
2. Testes a passar no CI.
3. Critérios de aceitação verificados.
4. Documentação actualizada.
5. Funcionalidade publicada no ambiente de testes.

## Campos do board

| Campo | Valores |
|---|---|
| Status | Backlog, Ready, In Progress, Review, Done |
| MoSCoW | Must, Should, Could, Won't (atraso > 1 semana → reduzir ao conjunto Must) |
| Area | Frontend, Backend, DevOps, QA/Testes, UX/UI, Gestão, Documentação |
| Estimate | dias de trabalho (0,5 · 1 · 2) |
| Iteration | ver calendário |
| Class of Service | Expedite, Fixed Date, Standard, Intangible |

O campo "Priority" nativo do GitHub não é usado.

## Calendário (realinhado ao kickoff de 07/12/2026)

GPI tem aulas às **2.ª e 6.ª feiras**: os marcos ficam nas 6.ª feiras, em Iteration Review.

| Iteration | Datas | Marco | Plano v1.0 |
|---|---|---|---|
| Iteration 0 · Fundação | 30/11–06/12/2026 | M1 — plano aprovado (fechado) | 04/12 |
| Iteration 1 · Núcleo de voz | 07/12–20/12/2026 | M2 — fundação técnica, 6.ª 11/12 · M3 — Increment 1 (v0.1), 6.ª 18/12 | 06/12 · 20/12 |
| Pausa (buffer) | 21/12/2026–03/01/2027 | feriados 25/12 e 01/01 | — |
| Iteration 2 · Modos e multijogador | 04/01–17/01/2027 | M4 — Increment 2 (v0.2), 6.ª 15/01 | 17/01 |
| Iteration 3 · TalkBot e ranking | 18/01–24/01/2027 | M5 — MVP (v0.9) + scope freeze, 6.ª 22/01 | 24/01 |
| Iteration 4 · Beta | 25/01–31/01/2027 | M6 — beta concluído, 6.ª 29/01 | 31/01 |
| Release · Entrega e defesa | 01/02–07/02/2027 | M7 — Release (v1.0): defesa 2.ª 01/02, entrega até 4.ª 03/02 | até 05/02 |

Feriados e pontes: 25/12 (Natal), 01/01 (Ano Novo), 04/02 (5.ª, Início da Luta Armada) com
ponte a 05/02, Carnaval 09/02 com ponte a 08/02. O 04/01 é data comemorativa, não feriado.
Confirmar as pontes com o calendário do ISPTEC.

## Cadência

| Quando | Cerimónia |
|---|---|
| 2.ª feira (aula GPI) | **Replenishment**: o PO repõe Ready a partir do Backlog; revisão do board |
| 6.ª feira (aula GPI) | relatório semanal; no fim da iteração, **Iteration Review** (demo ao professor) e **Retrospective** |
| Dias úteis | **Daily stand-up** de 15 min no Discord, à volta do board |

Comunicação: Discord (oficial, com notificações do GitHub); WhatsApp para avisos urgentes,
parceiros e beta testers.

## Métricas (Insights do Project)

| Métrica | Meta |
|---|---|
| Cycle time médio | ≤ 4 dias |
| Lead time | acompanhado no CFD |
| Throughput por iteração | ≥ 10 itens |
| Backlog Must do MVP em Done | ≥ 90 % em M5 |
| Defeitos críticos abertos | 0 antes de M7 |

O Cumulative Flow Diagram (CFD) fica em **Insights**.

## Decisões de escopo registadas

- **Base de dados:** PostgreSQL 16 em todos os ambientes (Docker Compose local, Neon nos testes, Render em produção).
- **IA:** o TalkBot do piloto (VS Computer) funciona por regras e dicionário; IA generativa e avaliação fonética ficam para o PI, com a label `PI (2.º semestre)`.
- **Ferramentas:** GitHub Projects para o board; Discord e WhatsApp para comunicação.

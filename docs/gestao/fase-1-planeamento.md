# Fase 1 da metodologia — Planeamento

Resumo do que o Grupo 4 fez na **fase de Planeamento** do Scrumban, tal como definida na
[Etapa 2](artefactos/02-metodologia-scrumban.pdf): *definir e priorizar o backlog e planear sob
demanda*, produzindo **Product Backlog, user stories priorizadas e Definition of Done**.
Defesa: aula de GPI de 6.ª feira, **11/12/2026**.

## 1. Linha do tempo

| Data | Acontecimento |
|---|---|
| 12/10/2026 | Início do projecto e formação do grupo |
| 23/10/2026 | M0.1 — apresentação da ideia JUST TALK |
| 20/11/2026 | M0.2 — apresentação da metodologia Scrumban (planeado 13/11; atraso de 1 semana) |
| 27/11/2026 | Termo de Abertura e Plano do Projecto v1.0 |
| 07/12/2026 | **Kickoff da execução** |
| 08–09/12/2026 | Repositório, board Scrumban, Product Backlog e calendário montados no GitHub |
| 11/12/2026 | Defesa da fase 1 (Planeamento) e marco M2 |

## 2. Artefactos de gestão

| Artefacto | Conteúdo principal |
|---|---|
| [Termo de Abertura](artefactos/03-termo-de-abertura.pdf) | justificação, objectivos SMART, escopo, PM, patrocinador |
| [Plano do Projecto v1.0](artefactos/04-plano-do-projecto.pdf) | escopo (inclui/não inclui), EAP, cronograma S1–S15, marcos M0–M7, recursos, orçamento, riscos R1–R13, comunicação, RACI, KPI |
| [Etapa 2 — Scrumban](artefactos/02-metodologia-scrumban.pdf) | razões da escolha, regras, fases, artefactos, métricas |

## 3. O que a fase de Planeamento produziu (no GitHub)

| Artefacto Scrumban | Onde está |
|---|---|
| **Product Backlog** | 20 itens: 8 de fundação técnica (M2) e 12 user stories do Increment 1 (M3) — [issues](https://github.com/Grupo-IV/just-talk/issues) |
| **User stories priorizadas** | formato "Como… quero… para que…", critérios de aceitação Dado/Quando/Então, campo **MoSCoW** e **Estimate** ≤ 2 dias |
| **Definition of Done** | [política do board](scrumban.md) e checklist do template de Pull Request |
| Definition of Ready | [política do board](scrumban.md) |
| Board Scrumban | Backlog → Ready → In Progress → Review → Done; WIP limits In Progress 6, Review 3, Ready 8 |
| Classes of Service | Expedite, Fixed Date, Standard, Intangible |
| Iterations e marcos | Iteration 1 (07/12–20/12) … Release (01/02–07/02); M2–M7 nas 6.ª de GPI ([milestones](https://github.com/Grupo-IV/just-talk/milestones)) |
| Cadência | 2.ª Replenishment · 6.ª relatório e Iteration Review/Retrospective · Daily stand-up no Discord |
| Templates | user story, bug, tarefa técnica, spike e Pull Request |

## 4. Decisões tomadas no Planeamento

- **Product Owner:** Emanuel Carneiro dos Santos. Equipa de 3, *cross-functional*: todos desenvolvem.
- **Base de dados:** PostgreSQL 16 em todos os ambientes.
- **IA:** TalkBot do piloto por regras; IA generativa fica para o Projecto Integrador.
- **Ferramentas:** GitHub Projects (board), Discord e WhatsApp (comunicação).
- **Calendário:** marcos realinhados ao kickoff de 07/12 e às aulas de GPI, com feriados (25/12, 01/01, 04/02 e ponte a 05/02).

## 5. Desvios e como os tratámos

- Atraso de 1 semana na Etapa 2 (feriados, ausência do professor): absorvido com a Iteration 0 em
  paralelo e a pausa festiva como reserva (Plano v1.0).
- O kickoff da execução foi a 07/12, depois da data prevista para o M2 (06/12): o M2 passou para
  11/12, a primeira 6.ª de GPI depois do kickoff.

## 6. Próximo passo

Execução da **Iteration 1 · Núcleo de voz**: puxar os itens de Ready (monorepo, PostgreSQL, CI,
spikes de Web Speech API e WebSockets) e chegar ao **M3 — Increment 1 (v0.1)** a 18/12/2026.

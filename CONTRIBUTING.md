# Como contribuir para o JUST TALK

Este guia resume as regras de trabalho do Plano do Projecto (v1.0) e da Etapa 2 (ScrumBan).
A política completa do quadro está em [docs/gestao/scrumban.md](docs/gestao/scrumban.md).

## Fluxo de trabalho

1. **Puxe** a issue de maior prioridade da coluna **Ready** e atribua-a a si (pull system).
   Antes, confirme que não tem já 2 itens em **In Progress** (WIP limit).
2. Crie um branch a partir da `main`:
   - `feature/<n.º-issue>-descricao-curta` para funcionalidades
   - `fix/<n.º-issue>-descricao-curta` para bugs
   - `chore/…`, `docs/…`, `test/…` para o resto
   - Nas branches de issues, use sempre `tipo/número-descricao`. O primeiro push com alterações pode mover a issue para **In progress**. Veja a [automação do quadro](docs/gestao/automacao-do-quadro.md).
3. Faça commits pequenos no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/):
   `feat(voz): captura de áudio com Web Speech API`, `fix(api): …`, `docs: …`, `test: …`, `chore(ci): …`.
4. Abra um Pull Request com o template, escreva `Closes #<n.º>` e mova o cartão para **Review**.
5. Outro membro revê. O PR só entra na `main` com **1 aprovação** e o CI verde.
6. Após o merge, a issue fecha e o cartão passa para **Done**.

## Regras

- A `main` está sempre publicável e protegida: nada entra sem PR.
- Uma tarefa não deve demorar mais de **2 dias**. Se demorar, divida-a.
- Bloqueado? Ponha a label `bloqueado`, comente o motivo e fale na daily.
- Versões marcadas por marco: `v0.1` (M3), `v0.2` (M4), `v0.9` (M5), `v1.0` (M7).
- Bugs: use o template **Bug**, com severidade, passos, navegador e capturas.

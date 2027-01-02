# Automação do quadro

A [issue #32](https://github.com/Grupo-IV/just-talk/issues/32) automatiza a passagem de `Ready` para `In progress` no Project #3. Publique um commit com alterações numa branch com o número da issue e atribua a issue à sua conta. Por exemplo, `feature/42-captura-de-voz` pode mover a #42 quando ela está aberta e em `Ready` e o autor do push é um dos responsáveis.

O workflow `Sinal de trabalho em issue` recebe o push sem credenciais do Project. O workflow `Issue em progresso` executa a partir da branch principal, verifica a issue e compara o commit com a branch principal. A mudança só é feita se o cartão ainda estiver em `Ready`. Se a branch não tiver alterações, ou se o cartão estiver em revisão ou concluído, o workflow termina sem actualizar o quadro.

## Activação

1. Em **Settings → Environments**, confirme que o ambiente `project-automation` aceita apenas a branch `main`.
2. Adicione **PROJECT_TOKEN** como segredo desse ambiente. Use uma credencial dedicada da organização `Grupo-IV`, com leitura e escrita em **Projects** e acesso de leitura às issues do Just Talk. Para um token de acesso pessoal de granularidade fina, seleccione o repositório `just-talk`, limite a validade e siga a política de aprovação da organização. Guarde o segredo apenas nas definições do GitHub.
3. Após o merge dos workflows, faça um push numa branch de uma issue aberta, atribuída a si e em `Ready`. Confirme a execução na aba **Actions** e o estado no Project #3. Sem o segredo, o workflow emite um aviso e deixa o cartão como está.

Antes de abrir o pull request, ligue-o à issue com `Closes #N` e siga o [fluxo de revisão](../../CONTRIBUTING.md).

[Automatizar Projects com GitHub Actions](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/automating-projects-using-actions) · [Restringir ambientes por branch](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments)

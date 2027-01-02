# Spike de Web Speech API

A [issue #5](https://github.com/Grupo-IV/just-talk/issues/5) avalia se o reconhecimento de voz no navegador é suficiente para o núcleo de voz do Just Talk. A [página de teste](../../spikes/web-speech/index.html) permite escolher `en-US` ou `en-GB`, iniciar o microfone e observar a transcrição interina, o resultado final e o valor de `confidence`. O indicador de rede mostra o estado comunicado pelo navegador. A página não guarda as transcrições e o serviço de reconhecimento do navegador pode tratar o áudio remotamente.

## Como executar

Na raiz do repositório, execute `python -m http.server 4173 --bind 127.0.0.1 --directory spikes/web-speech` e abra [http://localhost:4173](http://localhost:4173) em Chrome desktop.

Em Chrome Android, use um endereço HTTPS de teste ou encaminhe a porta 4173 por USB com `adb reverse tcp:4173 tcp:4173` e abra o mesmo endereço `http://localhost:4173` no telefone. Teste primeiro em rede e confirme que o navegador tem permissão de microfone. [Encaminhamento de porta no Android](https://developer.android.com/develop/ui/views/layout/webapps/access-local-server) · [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition)

## Protocolo

1. Registe navegador, versão, dispositivo e variante. Em ambiente silencioso, diga **uma palavra por tentativa**, pela ordem da lista. Compare a primeira transcrição final com a palavra esperada, ignorando maiúsculas e pontuação. Repita a lista por variante em Chrome desktop e Chrome Android.
2. Anote exemplos de texto interino e final e o valor de `confidence`. Calcule a precisão como acertos em 20 tentativas. A meta de 85% corresponde a **17 de 20**. O valor de `confidence` é uma observação do serviço de voz e a precisão é calculada pelas comparações da lista.
3. Teste o microfone com permissão recusada, reponha a permissão e verifique a recuperação. Repita uma tentativa com a ligação de rede desligada, com a página já aberta. Registe a mensagem e o resultado observado.

| Tema | Palavras |
| --- | --- |
| Comida | bread, rice, apple, coffee |
| Viagens | ticket, airport, luggage, hotel |
| Trabalho | office, meeting, salary, deadline |
| Rotina | breakfast, shower, morning, exercise |
| Tecnologia | keyboard, browser, screen, password |

## Registo de resultados

| Navegador e dispositivo | Variante | Acertos / 20 | Interino, final e confidence | Permissão e offline |
| --- | --- | --- | --- | --- |
| Chrome desktop | en-US | Por medir | Por observar com microfone | Por testar |
| Chrome desktop | en-GB | Por medir | Por observar com microfone | Por testar |
| Chrome Android | en-US | Por medir | Por observar com microfone | Por testar |
| Chrome Android | en-GB | Por medir | Por observar com microfone | Por testar |

O teste em iPhone com Safari é exploratório e regista-se à parte, se houver um aparelho disponível. [Registo do replaneamento no Project #3](https://github.com/orgs/Grupo-IV/projects/3)

## Validação técnica

Em Chrome desktop, a página carregou em localhost e detectou a API nativa. Num teste com eventos simulados, a página apresentou texto interino, resultado final e confiança sem duplicar a transcrição. Também apresentou as mensagens de navegador sem suporte, permissão recusada e falha de rede. O quadro de resultados acima deve receber medições com microfone real.

## Recomendação provisória

Usar Chrome desktop e Android como alvos do spike e confirmar ambos com a medição de voz antes de avançar com a aceitação da [issue #14](https://github.com/Grupo-IV/just-talk/issues/14). Se um navegador não oferecer reconhecimento ou se o serviço falhar, mostrar a causa provável, explicar como activar o microfone ou indicar um navegador validado. Se a precisão ficar abaixo da meta, rever o vocabulário e os erros observados antes de definir o suporte do piloto. [Riscos R1 e R2 do Plano v1.0](artefactos/04-plano-do-projecto.pdf)

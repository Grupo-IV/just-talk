const elements = {
  language: document.querySelector('#language'),
  start: document.querySelector('#start'),
  stop: document.querySelector('#stop'),
  connection: document.querySelector('#connection'),
  status: document.querySelector('#status'),
  interim: document.querySelector('#interim'),
  results: document.querySelector('#results'),
}

const recognitionErrors = {
  'audio-capture': 'O navegador não encontrou um microfone disponível.',
  'language-not-supported': 'O serviço não suporta esta variante.',
  'no-speech': 'Nenhuma fala foi detectada. Tente novamente.',
  'not-allowed':
    'O acesso ao microfone foi recusado. Verifique a permissão da página.',
  'service-not-allowed':
    'O navegador bloqueou o serviço de reconhecimento de voz.',
  aborted: 'O reconhecimento foi interrompido.',
  network:
    'O serviço de reconhecimento não respondeu. Verifique a ligação à rede.',
}

function showConnection() {
  elements.connection.textContent = navigator.onLine
    ? 'Ligação do navegador: online.'
    : 'Ligação do navegador: offline.'
}

function recordResults(event, language) {
  const interim = Array.from(event.results)
    .filter((result) => !result.isFinal)
    .map((result) => result[0].transcript)
  elements.interim.textContent = interim.join(' ') || '—'

  for (
    let index = event.resultIndex;
    index < event.results.length;
    index += 1
  ) {
    const result = event.results[index]
    if (!result.isFinal) continue

    const { transcript, confidence } = result[0]
    const value = Number.isFinite(confidence)
      ? confidence.toFixed(2)
      : 'indisponível'
    const item = document.createElement('li')
    item.textContent = `${language} · ${transcript.trim()} · confidence ${value}`
    elements.results.append(item)
  }
}

function configureRecognition(Recognition) {
  const recognition = new Recognition()
  recognition.interimResults = true
  recognition.continuous = false
  recognition.maxAlternatives = 1

  let failed = false
  let receivedFinal = false

  recognition.addEventListener('start', () => {
    elements.stop.disabled = false
    elements.status.textContent = 'A ouvir. Diga uma palavra em inglês.'
  })

  recognition.addEventListener('result', (event) => {
    receivedFinal ||= Array.from(event.results).some((result) => result.isFinal)
    recordResults(event, recognition.lang)
  })

  recognition.addEventListener('error', ({ error }) => {
    failed = true
    elements.status.textContent =
      recognitionErrors[error] ?? `Erro no reconhecimento: ${error}.`
  })

  recognition.addEventListener('end', () => {
    elements.start.disabled = false
    elements.stop.disabled = true
    elements.language.disabled = false
    elements.interim.textContent = '—'
    if (!failed) {
      elements.status.textContent = receivedFinal
        ? 'Transcrição concluída.'
        : 'Reconhecimento terminado sem resultado final.'
    }
  })

  elements.start.addEventListener('click', () => {
    failed = false
    receivedFinal = false
    recognition.lang = elements.language.value
    elements.start.disabled = true
    elements.language.disabled = true
    elements.status.textContent = 'A abrir o microfone…'
    try {
      recognition.start()
    } catch (error) {
      elements.start.disabled = false
      elements.language.disabled = false
      elements.status.textContent = `Não foi possível iniciar o reconhecimento: ${error.name}.`
    }
  })

  elements.stop.addEventListener('click', () => {
    elements.stop.disabled = true
    elements.status.textContent = 'A terminar a transcrição…'
    recognition.stop()
  })

  elements.start.disabled = false
  elements.status.textContent = 'Microfone pronto para iniciar o teste.'
}

window.addEventListener('online', showConnection)
window.addEventListener('offline', showConnection)
showConnection()

const Recognition = window.SpeechRecognition ?? window.webkitSpeechRecognition
if (!window.isSecureContext) {
  elements.status.textContent =
    'Abra esta página por HTTPS ou em localhost para usar o microfone.'
} else if (!Recognition) {
  elements.status.textContent =
    'Este navegador não disponibiliza reconhecimento de voz.'
} else {
  configureRecognition(Recognition)
}

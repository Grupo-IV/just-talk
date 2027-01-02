import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import App from './App.jsx'

test('apresenta o Just Talk na página inicial', () => {
  const page = renderToStaticMarkup(<App />)

  expect(page).toContain('<h1>Just Talk</h1>')
  expect(page).toContain('Prática de conversação em língua inglesa.')
})

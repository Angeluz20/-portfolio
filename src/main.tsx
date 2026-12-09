import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
// import { loadAnalytics } from './analytics'
import '@fontsource-variable/geist'
import '@fontsource-variable/space-grotesk'
import './styles/global.css'

const root = document.getElementById('root')
if (!root) throw new Error('Elemento #root não encontrado')

// loadAnalytics()

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

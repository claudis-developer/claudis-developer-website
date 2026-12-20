import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { routeFromPath } from './site.js'
import './index.css'

const root = document.getElementById('root')
const { language, page } = routeFromPath(window.location.pathname)
const app = (
  <StrictMode>
    <App initialLanguage={language} page={page} />
  </StrictMode>
)

if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}

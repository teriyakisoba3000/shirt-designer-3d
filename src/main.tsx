import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
// font
import '@fontsource/bebas-neue'
import '@fontsource/montserrat'
import '@fontsource/pacifico'
import '@fontsource/anton'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

import { startTransition, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.tsx'

const root = createRoot(document.getElementById('root')!)

// The introduction is already on screen (scripts/prerender.mjs), so render the rest in slices
// that yield to scrolling and taps instead of one long task.
startTransition(() => {
  root.render(
    <StrictMode>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </StrictMode>,
  )
})

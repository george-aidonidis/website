import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

// createRoot (not hydrateRoot) on purpose: the page re-renders over the
// prerendered HTML, so build-time vs visit-time values (years) can't mismatch
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

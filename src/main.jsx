import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './lib/analytics' // first-party lead tracking (reports to the Sapient dashboard)
import './styles/design-tokens.css'
import './index.css'

const root = document.getElementById('root')
if (!root) throw new Error('Root element not found.')

createRoot(root).render(<StrictMode><App /></StrictMode>)

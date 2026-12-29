import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { UpdateButton } from './components/UpdateButton'
import './styles.css'

createRoot(document.getElementById('root')!).render(<StrictMode><UpdateButton /><App /></StrictMode>)

import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import '@fontsource-variable/instrument-sans/wght.css'
import '@fontsource-variable/jetbrains-mono/wght.css'
import './style.css'
import App from './App'
import PixelField from './PixelField'

createRoot(document.getElementById('root')!).render(
  <HashRouter><MotionConfig reducedMotion="user"><PixelField/><App /></MotionConfig></HashRouter>,
)

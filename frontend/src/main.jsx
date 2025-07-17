import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router } from 'react-router'
// import './index.css'
import './index.scss'
import App from './App.jsx'
// export const API_URL = 'http://192.168.1.115:4000/api/api'
// export const API_URL = 'https://myportfolio-1pjx.onrender.com/api'

export const API_URL = import.meta.env.VITE_API_URL;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
);

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Forzar la recarga de estilos
const style = document.createElement('style');
style.textContent = `
  /* Fallback styles */
  .test-class {
    background-color: #2563eb;
    color: white;
    padding: 1rem;
    border-radius: 0.5rem;
  }
`;
document.head.appendChild(style);

console.log('CSS cargado:', document.styleSheets.length);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './app.jsx'
import { ClienteContextProvider } from './context/clientecontext.jsx'
import { OrcamentoContextProvider } from './context/orcamentocontext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClienteContextProvider>
      <OrcamentoContextProvider>
        <App />
      </OrcamentoContextProvider>
    </ClienteContextProvider>
  </StrictMode>,
)

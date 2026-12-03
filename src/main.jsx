import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TemaProvider } from './context/TemaContext'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <TemaProvider>
          <App />
        </TemaProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
)

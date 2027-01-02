import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import { Layout } from './Layout.tsx'
import { startClarity } from './lib/clarity.ts'
import { ExcluirConta } from './pages/ExcluirConta.tsx'
import { Home } from './pages/Home.tsx'
import { Privacidade } from './pages/Privacidade.tsx'
import { Suporte } from './pages/Suporte.tsx'
import { Termos } from './pages/Termos.tsx'

startClarity()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="vaga/:id" element={<Home />} />
          <Route path="privacidade" element={<Privacidade />} />
          <Route path="termos" element={<Termos />} />
          <Route path="suporte" element={<Suporte />} />
          <Route path="excluir-conta" element={<ExcluirConta />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)

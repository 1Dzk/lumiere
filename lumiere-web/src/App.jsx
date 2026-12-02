import { useCallback, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import NavTabs from './components/NavTabs.jsx'
import AuthModal from './components/AuthModal.jsx'
import Footer from './components/Footer.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import { LibraryProvider } from './context/LibraryContext.jsx'
import { ModalProvider } from './context/ModalContext.jsx'
import Home from './pages/Home.jsx'
import TituloDetalhe from './pages/TituloDetalhe.jsx'
import Favoritos from './pages/Favoritos.jsx'
import Desejos from './pages/Desejos.jsx'
import Streamings from './pages/Streamings.jsx'
import Notificacoes from './pages/Notificacoes.jsx'

export default function App() {
  const [menuAberto, setMenuAberto] = useState(false)
  const fecharMenu = useCallback(() => setMenuAberto(false), [])

  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <LibraryProvider>
            <ModalProvider>
              <Header menuAberto={menuAberto} onToggleMenu={() => setMenuAberto((v) => !v)} />
              <NavTabs aberto={menuAberto} onFechar={fecharMenu} />
              <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/titulo/:tipo/:id" element={<TituloDetalhe />} />
                  <Route path="/favoritos" element={<Favoritos />} />
                  <Route path="/desejos" element={<Desejos />} />
                  <Route path="/streamings" element={<Streamings />} />
                  <Route path="/notificacoes" element={<Notificacoes />} />
                </Routes>
              </main>
              <Footer />
              <AuthModal />
            </ModalProvider>
          </LibraryProvider>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

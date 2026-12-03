import { Routes, Route, Link } from 'react-router-dom'
import AnaSayfa from './pages/AnaSayfa'
import UrunlerSayfasi from './pages/UrunlerSayfasi'
import UrunDetay from './pages/UrunDetay'
import './App.css'

function App() {
  return (
    <>
      <nav>
        <Link to="/">Ana sayfa</Link> | <Link to="/urunler">Ürünler</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<AnaSayfa />} />
          <Route path="/urunler" element={<UrunlerSayfasi />} />
          <Route path="/urunler/:id" element={<UrunDetay />} />
          <Route path="*" element={<p>Sayfa bulunamadı</p>} />
        </Routes>
      </main>
    </>
  )
}

export default App

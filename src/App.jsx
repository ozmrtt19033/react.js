import { Routes, Route, Link } from 'react-router-dom'
import AnaSayfa from './pages/AnaSayfa'
import UrunlerSayfasi from './pages/UrunlerSayfasi'
import UrunDetay from './pages/UrunDetay'
import Giris from './pages/Giris'
import './App.css'

function App() {
  return (
    <>
      <nav>
        <Link to="/">Ana sayfa</Link> | <Link to="/urunler">Ürünler</Link> |{' '}
        <Link to="/giris">Giriş</Link>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<AnaSayfa />} />
          <Route path="/urunler" element={<UrunlerSayfasi />} />
          <Route path="/urunler/:id" element={<UrunDetay />} />
          <Route path="/giris" element={<Giris />} />
          <Route path="*" element={<p>Sayfa bulunamadı</p>} />
        </Routes>
      </main>
    </>
  )
}

export default App

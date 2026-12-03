import {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useReducer,
  memo,
} from 'react'
import heroImg from '../assets/hero.png'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import Isimlik from '../components/Isimlik'
import YeniUrun from '../components/YeniUrun'
import Kullanicilar from '../components/Kullanicilar'
import { useToggle } from '../hooks/useToggle'
import { useTema } from '../context/TemaContext'
import { urunlerBaslangic } from '../data/urunler'

const UrunSatiri = memo(function UrunSatiri({ urun, onSil }) {
  console.log('satır çizildi:', urun.ad)
  return (
    <p>
      {urun.ad} - {urun.fiyat} TL{' '}
      <button onClick={() => onSil(urun.id)}>Sil</button>
    </p>
  )
})

function urunReducer(state, action) {
  switch (action.type) {
    case 'ekle':
      return [
        ...state,
        { id: Date.now(), ad: action.ad, fiyat: Number(action.fiyat) },
      ]
    case 'sil':
      return state.filter((u) => u.id !== action.id)
    default:
      return state
  }
}

function sayacReducer(state, action) {
  switch (action.type) {
    case 'artir':
      return { ...state, sayi: state.sayi + 1 }
    case 'azalt':
      return { ...state, sayi: Math.max(0, state.sayi - 1) }
    case 'sifirla':
      return { ...state, sayi: 0 }
    default:
      return state
  }
}

function Sayac() {
  const [state, dispatch] = useReducer(sayacReducer, { sayi: 0 })
  return (
    <div>
      <p>Reducer Sayaç: {state.sayi}</p>
      <button onClick={() => dispatch({ type: 'artir' })}>+</button>
      <button onClick={() => dispatch({ type: 'azalt' })}>-</button>
      <button onClick={() => dispatch({ type: 'sifirla' })}>Sıfırla</button>
    </div>
  )
}

function Onizleme({ isim }) {
  return <p>Merhaba {isim}</p>
}

function TemaButonu() {
  const { karanlik, setKaranlik } = useTema()
  return (
    <button onClick={() => setKaranlik(!karanlik)}>
      {karanlik ? 'Açık temaya geç' : 'Karanlık temaya geç'}
    </button>
  )
}

function AnaSayfa() {
  const [count, setCount] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [girisYapildi, toggleGiris] = useToggle(false)
  const [isim, setIsim] = useState('')
  const [urunler, dispatch] = useReducer(urunReducer, urunlerBaslangic)
  const [arama, setArama] = useState('')

  useEffect(() => {
    document.title = `Sayaç: ${count}`
  }, [count])

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)
    return () => {
      clearInterval(id)
    }
  }, [])

  const filtrelenmis = useMemo(() => {
    console.log('filtre çalıştı')
    return urunler.filter((u) =>
      u.ad.toLowerCase().includes(arama.toLowerCase())
    )
  }, [urunler, arama])

  const sil = useCallback((id) => dispatch({ type: 'sil', id }), [])
  const ekle = useCallback(
    (ad, fiyat) => dispatch({ type: 'ekle', ad, fiyat }),
    []
  )

  return (
    <section id="center">
      <div className="hero">
        <img src={heroImg} className="base" width="170" height="179" alt="" />
        <img src={reactLogo} className="framework" alt="React logo" />
        <img src={viteLogo} className="vite" alt="Vite logo" />
      </div>

      <div>
        <h1>Merhaba Murat</h1>

        <Isimlik isim={isim} onDegistir={setIsim} />
        <Onizleme isim={isim} />
        <TemaButonu />
        <Sayac />

        <p>Sayfa açık kalma süresi: {seconds} saniye</p>

        <div>
          <button onClick={toggleGiris}>
            {girisYapildi ? 'Çıkış yap' : 'Giriş yap'}
          </button>
          <p>{girisYapildi ? 'Hoş geldiniz' : 'Giriş yapmadınız'}</p>
        </div>

        <div>
          <button
            type="button"
            className="counter"
            onClick={() => setCount((c) => c + 1)}
          >
            Sayaç: {count}
          </button>
          {count > 10 && <p>Sayı 10&apos;dan büyük!</p>}
        </div>

        {/* Ürün arama, ekleme ve silme */}
        <div>
          <input
            value={arama}
            onChange={(e) => setArama(e.target.value)}
            placeholder="Ürün ara"
          />
          {filtrelenmis.map((urun) => (
            <UrunSatiri key={urun.id} urun={urun} onSil={sil} />
          ))}
          <YeniUrun ekle={ekle} />
        </div>

        <Kullanicilar />
      </div>
    </section>
  )
}

export default AnaSayfa

import { useState, memo } from 'react'

const YeniUrun = memo(function YeniUrun({ ekle }) {
  const [ad, setAd] = useState('')
  const [fiyat, setFiyat] = useState('')

  function handleEkle() {
    if (!ad.trim()) return
    ekle(ad, fiyat)
    setAd('')
    setFiyat('')
  }

  return (
    <div>
      <input
        value={ad}
        onChange={(e) => setAd(e.target.value)}
        placeholder="Ürün adı"
      />
      <input
        value={fiyat}
        onChange={(e) => setFiyat(e.target.value)}
        placeholder="Ürün fiyatı"
      />
      <button onClick={handleEkle}>Ekle</button>
    </div>
  )
})

export default YeniUrun
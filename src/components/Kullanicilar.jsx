import { useState, useEffect } from 'react'

function Kullanicilar() {
  const [kullanicilar, setKullanicilar] = useState([])
  const [yukleniyor, setYukleniyor] = useState(true)
  const [hata, setHata] = useState(null)

  useEffect(() => {
    let iptal = false

    async function veriCek() {
      try {
        setYukleniyor(true)
        const cevap = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!cevap.ok) {
          throw new Error(`Sunucu hatası: ${cevap.status}`)
        }
        const veri = await cevap.json()
        if (!iptal) setKullanicilar(veri)
      } catch (err) {
        if (!iptal) setHata(err.message)
      } finally {
        if (!iptal) setYukleniyor(false)
      }
    }

    veriCek()

    return () => {
      iptal = true
    }
  }, [])

  if (yukleniyor) return <p>Yükleniyor...</p>
  if (hata) return <p>Hata: {hata}</p>

  return (
    <ul>
      {kullanicilar.map((k) => (
        <li key={k.id}>{k.name}</li>
      ))}
    </ul>
  )
}

export default Kullanicilar
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Giris() {
  const navigate = useNavigate()
  const [kullaniciAdi, setKullaniciAdi] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!kullaniciAdi.trim()) return
    navigate('/', { replace: true })
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Giriş Yap</h2>
      <input
        value={kullaniciAdi}
        onChange={(e) => setKullaniciAdi(e.target.value)}
        placeholder="Kullanıcı adınız"
      />
      <button type="submit">Giriş yap</button>
    </form>
  )
}

export default Giris

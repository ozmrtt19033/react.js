import { useNavigate, useParams } from 'react-router-dom'
import { urunlerBaslangic } from '../data/urunler'

function UrunDetay() {
  const { id } = useParams()
  const navigate = useNavigate()
  const urun = urunlerBaslangic.find((u) => u.id === Number(id))

  if (!urun) {
    return <p>Bu ürün bulunamadı.</p>
  }

  return (
    <div>
      <h2>{urun.ad}</h2>
      <p>Fiyat: {urun.fiyat} TL</p>
      <button onClick={() => navigate(-1)}>Geri dön</button>
      <button onClick={() => navigate('/urunler', { replace: true })}>
        Ürünlere dön
      </button>
    </div>
  )
}

export default UrunDetay

import { Link, useParams } from 'react-router-dom'
import { urunlerBaslangic } from '../data/urunler'

function UrunDetay() {
  const { id } = useParams()
  const urun = urunlerBaslangic.find((u) => u.id === Number(id))

  if (!urun) {
    return <p>Bu ürün bulunamadı.</p>
  }

  return (
    <div>
      <h2>{urun.ad}</h2>
      <p>Fiyat: {urun.fiyat} TL</p>
      <Link to="/urunler">Ürünlere dön</Link>
    </div>
  )
}

export default UrunDetay
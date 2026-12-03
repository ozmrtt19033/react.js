import { Link } from 'react-router-dom'
import { urunlerBaslangic } from '../data/urunler'

function UrunlerSayfasi() {
  return (
    <div>
      <h2>Ürünler</h2>
      <ul>
        {urunlerBaslangic.map((urun) => (
          <li key={urun.id}>
            <Link to={`/urunler/${urun.id}`}>{urun.ad}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UrunlerSayfasi
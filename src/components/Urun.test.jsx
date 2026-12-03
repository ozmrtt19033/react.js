import { render, screen } from '@testing-library/react'
import Urun from './Urun'




describe('Urun', () => {
  it('ürün adını ve fiyatını gösterir', () => {
    render(<Urun ad="Kalem" fiyat={10} />)

    expect(screen.getByText(/Kalem/)).toBeInTheDocument()
    expect(screen.getByText(/10 TL/)).toBeInTheDocument()
  })
})
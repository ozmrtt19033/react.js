import { useKullaniciStore } from '../store/kullaniciStore'

describe('kullaniciStore', () => {
  beforeEach(() => {
    useKullaniciStore.setState({ kullaniciAdi: null })
  })

  it('girisYap kullanıcı adını kaydeder', () => {
    useKullaniciStore.getState().girisYap('Murat')

    expect(useKullaniciStore.getState().kullaniciAdi).toBe('Murat')
  })
})
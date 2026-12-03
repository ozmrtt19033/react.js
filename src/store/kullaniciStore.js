import { create } from 'zustand'

export const useKullaniciStore = create((set) => ({
  kullaniciAdi: null,
  girisYap: (ad) => set({ kullaniciAdi: ad }),
  cikisYap: () => set({ kullaniciAdi: null }),
}))
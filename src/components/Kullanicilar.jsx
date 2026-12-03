import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

async function kullanicilariGetir() {
  const cevap = await fetch('https://jsonplaceholder.typicode.com/users')
  if (!cevap.ok) {
    throw new Error(`Sunucu hatası: ${cevap.status}`)
  }
  return cevap.json()
}

async function kullaniciEkle(yeni) {
  const cevap = await fetch('https://jsonplaceholder.typicode.com/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(yeni),
  })
  if (!cevap.ok) throw new Error('Ekleme başarısız')
  return cevap.json()
}

function Kullanicilar() {
  const queryClient = useQueryClient()

  const { data, isPending, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['kullanicilar'],
    queryFn: kullanicilariGetir,
  })

  const ekleMutation = useMutation({
    mutationFn: kullaniciEkle,
    onSuccess: (gelenVeri) => {
      queryClient.setQueryData(['kullanicilar'], (eskiListe) => [
        ...eskiListe,
        { ...gelenVeri, id: Date.now() },
      ])
    },
  })

  if (isPending) return <p>Yükleniyor...</p>
  if (isError) return <p>Hata: {error.message}</p>

  return (
    <div>
      <button onClick={() => refetch()} disabled={isFetching}>
        Yenile
      </button>
      <button
        onClick={() => ekleMutation.mutate({ name: 'Test Kullanıcı' })}
        disabled={ekleMutation.isPending}
      >
        Kullanıcı ekle
      </button>
      <ul>
        {data.map((k) => (
          <li key={k.id}>{k.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default Kullanicilar

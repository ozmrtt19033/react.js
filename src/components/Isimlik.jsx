import { useRef } from 'react'

function Isimlik({ isim, onDegistir }) {
  const inputRef = useRef(null)

  function temizle() {
    onDegistir('')
    inputRef.current.focus()
  }

  return (
    <>
      <input
        ref={inputRef}
        type="text"
        value={isim}
        onChange={(e) => onDegistir(e.target.value)}
        placeholder="İsminizi yazın"
      />
      <button onClick={temizle}>Temizle</button>
    </>
  )
}

export default Isimlik
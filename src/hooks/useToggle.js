import { useState, useCallback } from 'react'

export function useToggle(baslangic = false) {
  const [acik, setAcik] = useState(baslangic)
  const toggle = useCallback(() => setAcik((a) => !a), [])

  return [acik, toggle]
}


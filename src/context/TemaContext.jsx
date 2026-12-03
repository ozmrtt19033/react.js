import { createContext, useContext, useState } from 'react'

const TemaContext = createContext(null)

export function TemaProvider({ children }) {
  const [karanlik, setKaranlik] = useState(false)

  return (
    <TemaContext.Provider value={{ karanlik, setKaranlik }}>
      {children}
    </TemaContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTema() {
  return useContext(TemaContext)
}
import { renderHook, act } from '@testing-library/react'
import { useToggle } from '../hooks/useToggle'

describe('useToggle', () => {
  it('çağrıldığında değeri tersine çevirir', () => {
    const { result } = renderHook(() => useToggle(false))

    act(() => {
      result.current[1]()
    })

    expect(result.current[0]).toBe(true)
  })
})
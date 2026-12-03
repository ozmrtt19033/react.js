import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import Isimlik from './Isimlik'

describe('Isimlik', () => {
  it('yazı yazılınca onDegistir çağrılır', async () => {
    const user = userEvent.setup()
    const onDegistir = vi.fn()

    render(<Isimlik isim="" onDegistir={onDegistir} />)

    await user.type(screen.getByPlaceholderText('İsminizi yazın'), 'a')

    expect(onDegistir).toHaveBeenCalledWith('a')
  })
})
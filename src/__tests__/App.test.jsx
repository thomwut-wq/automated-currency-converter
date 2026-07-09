import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from '../App.jsx'

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        result: 'success',
        rates: { USD: 1, EUR: 0.5, JPY: 100 },
      }),
    }),
  )
})

describe('<App />', () => {
  it('renders the heading', async () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { name: /currency converter/i }),
    ).toBeInTheDocument()
  })

  it('shows a converted result once rates load', async () => {
    render(<App />)
    const result = await screen.findByTestId('result')
    // Default 1 USD -> EUR at rate 0.5 (flag emoji may appear between)
    await waitFor(() => expect(result).toHaveTextContent(/0\.50.*EUR/))
  })

  it('swaps currencies when the swap button is clicked', async () => {
    render(<App />)
    await screen.findByTestId('result')
    fireEvent.click(screen.getByRole('button', { name: /swap currencies/i }))
    const result = screen.getByTestId('result')
    // Now 1 EUR -> USD at rate 2 (flag emoji may appear between)
    await waitFor(() => expect(result).toHaveTextContent(/2\.00.*USD/))
  })
})

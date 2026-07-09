import { describe, it, expect, vi } from 'vitest'
import {
  convert,
  formatAmount,
  fetchRates,
  MOCK_RATES,
} from '../lib/currency.js'

const rates = { USD: 1, EUR: 0.5, JPY: 100 }

describe('convert', () => {
  it('returns the same amount when currencies match', () => {
    expect(convert(10, 'USD', 'USD', rates)).toBe(10)
  })

  it('converts from the base currency', () => {
    expect(convert(10, 'USD', 'EUR', rates)).toBe(5)
  })

  it('converts between two non-base currencies', () => {
    // 100 EUR -> 200 USD -> 20000 JPY
    expect(convert(100, 'EUR', 'JPY', rates)).toBe(20000)
  })

  it('returns NaN for an unknown currency', () => {
    expect(convert(10, 'USD', 'XXX', rates)).toBeNaN()
  })

  it('returns NaN for a non-numeric amount', () => {
    expect(convert('abc', 'USD', 'EUR', rates)).toBeNaN()
  })
})

describe('formatAmount', () => {
  it('formats finite numbers with two decimals', () => {
    expect(formatAmount(5)).toBe('5.00')
  })

  it('renders a dash for non-finite values', () => {
    expect(formatAmount(NaN)).toBe('—')
  })
})

describe('fetchRates', () => {
  it('returns live rates on a successful response', async () => {
    const fakeFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ result: 'success', rates: { USD: 1, EUR: 0.9 } }),
    })
    const { rates, source } = await fetchRates(fakeFetch)
    expect(source).toBe('live')
    expect(rates.EUR).toBe(0.9)
  })

  it('falls back to mock rates when the request fails', async () => {
    const fakeFetch = vi.fn().mockRejectedValue(new Error('network down'))
    const { rates, source } = await fetchRates(fakeFetch)
    expect(source).toBe('mock')
    expect(rates).toEqual(MOCK_RATES)
  })

  it('falls back to mock rates on a non-OK response', async () => {
    const fakeFetch = vi.fn().mockResolvedValue({ ok: false, status: 429 })
    const { source } = await fetchRates(fakeFetch)
    expect(source).toBe('mock')
  })
})

// Exchange rates are always expressed relative to a base currency.
// The API (https://open.er-api.com/v6/latest/USD) returns a `rates` map of
// currencyCode -> rate, where each rate is "how many units of that currency
// equal 1 unit of the base currency".

export const API_URL = 'https://open.er-api.com/v6/latest/USD'

// Local fallback rates relative to USD, used when the live API is unavailable.
export const MOCK_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 156.8,
  CAD: 1.37,
  AUD: 1.51,
  CHF: 0.89,
  CNY: 7.24,
  INR: 83.4,
  SGD: 1.35,
  HKD: 7.81,
  NZD: 1.64,
  SEK: 10.6,
  KRW: 1365.2,
  BRL: 5.42,
  ZAR: 18.3,
  THB: 36.5,
  MXN: 17.1,
}

export const CURRENCY_NAMES = {
  USD: 'US Dollar',
  EUR: 'Euro',
  GBP: 'British Pound',
  JPY: 'Japanese Yen',
  CAD: 'Canadian Dollar',
  AUD: 'Australian Dollar',
  CHF: 'Swiss Franc',
  CNY: 'Chinese Yuan',
  INR: 'Indian Rupee',
  SGD: 'Singapore Dollar',
  HKD: 'Hong Kong Dollar',
  NZD: 'New Zealand Dollar',
  SEK: 'Swedish Krona',
  KRW: 'South Korean Won',
  BRL: 'Brazilian Real',
  ZAR: 'South African Rand',
  THB: 'Thai Baht',
  MXN: 'Mexican Peso',
}

/**
 * Convert an amount from one currency to another using a rate map that is
 * expressed relative to a common base currency.
 *
 * @param {number} amount - The amount in the source currency.
 * @param {string} from - Source currency code.
 * @param {string} to - Target currency code.
 * @param {Record<string, number>} rates - Map of currency code -> rate vs base.
 * @returns {number} The converted amount, or NaN if inputs are invalid.
 */
export function convert(amount, from, to, rates) {
  const numeric = Number(amount)
  if (!Number.isFinite(numeric)) return NaN
  const fromRate = rates?.[from]
  const toRate = rates?.[to]
  if (!fromRate || !toRate) return NaN
  // Normalise to base currency, then to the target.
  const inBase = numeric / fromRate
  return inBase * toRate
}

/**
 * Format a converted amount for display with sensible precision.
 */
export function formatAmount(value) {
  if (!Number.isFinite(value)) return '—'
  return value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  })
}

/**
 * Fetch live rates from the public API. Falls back to MOCK_RATES on any
 * network error, non-OK response, or malformed payload.
 *
 * @returns {Promise<{ rates: Record<string, number>, source: 'live' | 'mock' }>}
 */
export async function fetchRates(fetchImpl = fetch) {
  try {
    const res = await fetchImpl(API_URL)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    if (!data || data.result === 'error' || !data.rates) {
      throw new Error('Malformed response')
    }
    return { rates: data.rates, source: 'live' }
  } catch (err) {
    return { rates: MOCK_RATES, source: 'mock' }
  }
}

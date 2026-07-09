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

// Flag emoji for common currencies. Falls back to a globe for unknown codes.
export const CURRENCY_FLAGS = {
  USD: '🇺🇸',
  EUR: '🇪🇺',
  GBP: '🇬🇧',
  JPY: '🇯🇵',
  CAD: '🇨🇦',
  AUD: '🇦🇺',
  CHF: '🇨🇭',
  CNY: '🇨🇳',
  INR: '🇮🇳',
  SGD: '🇸🇬',
  HKD: '🇭🇰',
  NZD: '🇳🇿',
  SEK: '🇸🇪',
  KRW: '🇰🇷',
  BRL: '🇧🇷',
  ZAR: '🇿🇦',
  THB: '🇹🇭',
  MXN: '🇲🇽',
}

export function currencyFlag(code) {
  return CURRENCY_FLAGS[code] ?? '🌐'
}

// ISO 3166-1 alpha-2 country codes for flag images from flagcdn.com.
// Maps currency codes to the country/region whose flag best represents them.
export const COUNTRY_CODES = {
  AED: 'ae', AFN: 'af', ALL: 'al', AMD: 'am', ANG: 'cw', AOA: 'ao', ARS: 'ar',
  AUD: 'au', AWG: 'aw', AZN: 'az', BAM: 'ba', BBD: 'bb', BDT: 'bd', BGN: 'bg',
  BHD: 'bh', BIF: 'bi', BMD: 'bm', BND: 'bn', BOB: 'bo', BRL: 'br', BSD: 'bs',
  BTN: 'bt', BWP: 'bw', BYN: 'by', BZD: 'bz', CAD: 'ca', CDF: 'cd', CHF: 'ch',
  CLP: 'cl', CNY: 'cn', COP: 'co', CRC: 'cr', CUP: 'cu', CVE: 'cv', CZK: 'cz',
  DJF: 'dj', DKK: 'dk', DOP: 'do', DZD: 'dz', EGP: 'eg', ERN: 'er', ETB: 'et',
  EUR: 'eu', FJD: 'fj', FKP: 'fk', FOK: 'fo', GBP: 'gb', GEL: 'ge', GGP: 'gg',
  GHS: 'gh', GIP: 'gi', GMD: 'gm', GNF: 'gn', GTQ: 'gt', GYD: 'gy', HKD: 'hk',
  HNL: 'hn', HRK: 'hr', HTG: 'ht', HUF: 'hu', IDR: 'id', ILS: 'il', IMP: 'im',
  INR: 'in', IQD: 'iq', IRR: 'ir', ISK: 'is', JEP: 'je', JMD: 'jm', JOD: 'jo',
  JPY: 'jp', KES: 'ke', KGS: 'kg', KHR: 'kh', KID: 'ki', KMF: 'km', KRW: 'kr',
  KWD: 'kw', KYD: 'ky', KZT: 'kz', LAK: 'la', LBP: 'lb', LKR: 'lk', LRD: 'lr',
  LSL: 'ls', LYD: 'ly', MAD: 'ma', MDL: 'md', MGA: 'mg', MKD: 'mk', MMK: 'mm',
  MNT: 'mn', MOP: 'mo', MRU: 'mr', MUR: 'mu', MVR: 'mv', MWK: 'mw', MXN: 'mx',
  MYR: 'my', MZN: 'mz', NAD: 'na', NGN: 'ng', NIO: 'ni', NOK: 'no', NPR: 'np',
  NZD: 'nz', OMR: 'om', PAB: 'pa', PEN: 'pe', PGK: 'pg', PHP: 'ph', PKR: 'pk',
  PLN: 'pl', PYG: 'py', QAR: 'qa', RON: 'ro', RSD: 'rs', RUB: 'ru', RWF: 'rw',
  SAR: 'sa', SBD: 'sb', SCR: 'sc', SDG: 'sd', SEK: 'se', SGD: 'sg', SHP: 'sh',
  SLE: 'sl', SOS: 'so', SRD: 'sr', SSP: 'ss', STN: 'st', SYP: 'sy', SZL: 'sz',
  THB: 'th', TJS: 'tj', TMT: 'tm', TND: 'tn', TOP: 'to', TRY: 'tr', TTD: 'tt',
  TVD: 'tv', TWD: 'tw', TZS: 'tz', UAH: 'ua', UGX: 'ug', USD: 'us', UYU: 'uy',
  UZS: 'uz', VES: 've', VND: 'vn', VUV: 'vu', WST: 'ws', XAF: 'cf', XCD: 'lc',
  XOF: 'sn', XPF: 'pf', YER: 'ye', ZAR: 'za', ZMW: 'zm', ZWL: 'zw',
}

/**
 * Returns a flag image URL for the given currency code.
 * Uses flagcdn.com which provides flag images by ISO country code.
 * Falls back to null for unknown currencies.
 */
export function flagUrl(code, size = 'w40') {
  const country = COUNTRY_CODES[code]
  if (!country) return null
  return `https://flagcdn.com/${size}/${country}.png`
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

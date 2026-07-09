import { useEffect, useMemo, useState } from 'react'
import {
  convert,
  formatAmount,
  fetchRates,
  CURRENCY_NAMES,
} from './lib/currency.js'

function CurrencySelect({ id, label, value, onChange, currencies }) {
  return (
    <div className="flex-1">
      <label
        htmlFor={id}
        className="block text-xs font-medium uppercase tracking-wide text-slate-500"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-300"
      >
        {currencies.map((code) => (
          <option key={code} value={code}>
            {code} — {CURRENCY_NAMES[code] ?? code}
          </option>
        ))}
      </select>
    </div>
  )
}

export default function App() {
  const [rates, setRates] = useState(null)
  const [source, setSource] = useState('live')
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [amount, setAmount] = useState('1')
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('EUR')

  useEffect(() => {
    let active = true
    setStatus('loading')
    fetchRates()
      .then(({ rates, source }) => {
        if (!active) return
        setRates(rates)
        setSource(source)
        setStatus('ready')
      })
      .catch(() => {
        if (active) setStatus('error')
      })
    return () => {
      active = false
    }
  }, [])

  const currencies = useMemo(
    () => (rates ? Object.keys(rates).sort() : []),
    [rates],
  )

  const result = useMemo(
    () => (rates ? convert(amount, from, to, rates) : NaN),
    [amount, from, to, rates],
  )

  const unitRate = useMemo(
    () => (rates ? convert(1, from, to, rates) : NaN),
    [from, to, rates],
  )

  const swap = () => {
    setFrom(to)
    setTo(from)
  }

  return (
    <div className="flex min-h-full items-center justify-center bg-gradient-to-b from-slate-100 via-slate-50 to-slate-200 p-4">
      <main className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-slate-300">
        <header className="bg-slate-900 px-6 py-6 text-center sm:px-8">
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Currency Converter
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Instant conversion using live exchange rates
          </p>
        </header>
        <div className="p-6 sm:p-8">

        {status === 'loading' && (
          <div
            role="status"
            className="flex flex-col items-center gap-3 py-12 text-slate-500"
          >
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-700" />
            <span>Loading exchange rates…</span>
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="rounded-lg bg-red-50 p-4 text-center text-sm text-red-700"
          >
            Could not load exchange rates. Please refresh to try again.
          </div>
        )}

        {status === 'ready' && rates && (
          <div className="space-y-5">
            <div>
              <label
                htmlFor="amount"
                className="block text-xs font-medium uppercase tracking-wide text-slate-500"
              >
                Amount
              </label>
              <input
                id="amount"
                type="number"
                inputMode="decimal"
                min="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-lg text-slate-900 shadow-sm focus:border-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-300"
              />
            </div>

            <div className="flex items-end gap-2">
              <CurrencySelect
                id="from"
                label="From"
                value={from}
                onChange={setFrom}
                currencies={currencies}
              />
              <button
                type="button"
                onClick={swap}
                aria-label="Swap currencies"
                title="Swap currencies"
                className="mb-1 shrink-0 rounded-lg border border-slate-300 bg-slate-50 p-2 text-slate-600 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-slate-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M7 16V4M7 4L3 8M7 4l4 4" />
                  <path d="M17 8v12M17 20l4-4M17 20l-4-4" />
                </svg>
              </button>
              <CurrencySelect
                id="to"
                label="To"
                value={to}
                onChange={setTo}
                currencies={currencies}
              />
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5 text-center">
              <p className="text-sm text-slate-500">
                {formatAmount(Number(amount) || 0)} {from} =
              </p>
              <p
                data-testid="result"
                className="mt-1 text-3xl font-bold text-slate-900"
              >
                {formatAmount(result)} {to}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                1 {from} = {formatAmount(unitRate)} {to}
              </p>
            </div>

            <p className="text-center text-xs text-slate-400">
              {source === 'live'
                ? 'Rates provided by open.er-api.com'
                : 'Live rates unavailable — showing offline sample rates'}
            </p>
          </div>
        )}
        </div>
      </main>
    </div>
  )
}

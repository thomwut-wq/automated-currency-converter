import { useEffect, useMemo, useRef, useState } from 'react'
import {
  convert,
  formatAmount,
  fetchRates,
  CURRENCY_NAMES,
  flagUrl,
} from './lib/currency.js'

function FlagImage({ code, className = 'h-4 w-6' }) {
  const [error, setError] = useState(false)
  const url = flagUrl(code)
  if (!url || error) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center rounded-[3px] bg-slate-100 text-sm font-semibold text-slate-500 ring-1 ring-black/10 dark:bg-slate-700 dark:text-slate-300 ${className}`}
        title={code}
      >
        {code.slice(0, 2)}
      </span>
    )
  }
  return (
    <img
      src={url}
      alt={`${code} flag`}
      loading="lazy"
      onError={() => setError(true)}
      className={`${className} shrink-0 rounded-[3px] object-cover shadow-sm ring-1 ring-black/10`}
    />
  )
}

function CurrencySelect({ id, label, value, onChange, currencies, dark }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const ref = useRef(null)
  const listRef = useRef(null)

  // Close on outside click
  useEffect(() => {
    if (!open) return
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  // Reset search & scroll to top when opening
  useEffect(() => {
    if (open) {
      setQuery('')
      if (listRef.current) listRef.current.scrollTop = 0
    }
  }, [open])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return currencies
    return currencies.filter(
      (c) =>
        c.toLowerCase().includes(q) ||
        (CURRENCY_NAMES[c] ?? '').toLowerCase().includes(q),
    )
  }, [currencies, query])

  const select = (code) => {
    onChange(code)
    setOpen(false)
  }

  return (
    <div className="relative flex-1" ref={ref}>
      <label
        className={`block text-[11px] font-semibold uppercase tracking-wider ${
          dark ? 'text-slate-400' : 'text-slate-500'
        }`}
      >
        {label}
      </label>
      <button
        type="button"
        id={id}
        onClick={() => setOpen((o) => !o)}
        className={`mt-1.5 flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium shadow-sm transition-all focus:outline-none focus:ring-2 ${
          dark
            ? 'border-slate-700 bg-slate-800/80 text-white focus:border-indigo-500 focus:ring-indigo-500/30'
            : 'border-slate-200 bg-white text-slate-900 focus:border-indigo-500 focus:ring-indigo-500/30'
        }`}
      >
        <FlagImage code={value} />
        <span className="flex-1 text-left">{value}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          } ${dark ? 'text-slate-400' : 'text-slate-400'}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          className={`absolute inset-x-0 top-full z-50 mt-1.5 overflow-hidden rounded-xl border shadow-2xl animate-scale-in ${
            dark
              ? 'border-slate-700 bg-slate-800'
              : 'border-slate-200 bg-white'
          }`}
        >
          {/* Search input */}
          <div className={`border-b p-2 ${dark ? 'border-slate-700' : 'border-slate-100'}`}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search currency…"
              autoFocus
              className={`w-full rounded-lg border px-3 py-1.5 text-sm focus:outline-none focus:ring-1 ${
                dark
                  ? 'border-slate-600 bg-slate-900 text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-indigo-500/30'
                  : 'border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-indigo-500/30'
              }`}
            />
          </div>
          {/* Currency list */}
          <div
            ref={listRef}
            className={`max-h-52 overflow-y-auto ${dark ? 'scrollbar-dark' : ''}`}
          >
            {filtered.length === 0 && (
              <p className={`px-3 py-4 text-center text-sm ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
                No matches
              </p>
            )}
            {filtered.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => select(code)}
                className={`flex w-full items-center gap-3 px-3 py-2 text-left text-sm transition-colors ${
                  code === value
                    ? dark
                      ? 'bg-indigo-600/30 text-white'
                      : 'bg-indigo-50 text-indigo-700'
                    : dark
                      ? 'text-slate-200 hover:bg-slate-700/60'
                      : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <FlagImage code={code} />
                <span className="font-semibold">{code}</span>
                <span className={`truncate text-xs ${dark ? 'text-slate-400' : 'text-slate-400'}`}>
                  {CURRENCY_NAMES[code] ?? code}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className={`group relative flex h-9 w-9 items-center justify-center rounded-full border transition-all hover:scale-110 active:scale-95 ${
        dark
          ? 'border-slate-700 bg-slate-800/80 text-amber-300'
          : 'border-slate-200 bg-white/80 text-slate-600'
      }`}
    >
      <span className="transition-transform duration-500 group-hover:rotate-45">
        {dark ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </span>
    </button>
  )
}

function AuroraBackground({ dark }) {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div
        className={`absolute -left-1/4 -top-1/4 h-[60vh] w-[60vh] rounded-full opacity-40 blur-3xl animate-aurora ${
          dark ? 'bg-indigo-600/30' : 'bg-indigo-400/40'
        }`}
      />
      <div
        className={`absolute -right-1/4 top-1/3 h-[55vh] w-[55vh] rounded-full opacity-40 blur-3xl animate-aurora ${
          dark ? 'bg-fuchsia-600/25' : 'bg-fuchsia-400/35'
        }`}
        style={{ animationDelay: '-4s' }}
      />
      <div
        className={`absolute bottom-0 left-1/3 h-[50vh] w-[50vh] rounded-full opacity-40 blur-3xl animate-aurora ${
          dark ? 'bg-cyan-600/25' : 'bg-cyan-400/35'
        }`}
        style={{ animationDelay: '-8s' }}
      />
    </div>
  )
}

export default function App() {
  const [rates, setRates] = useState(null)
  const [source, setSource] = useState('live')
  const [status, setStatus] = useState('loading')
  const [amount, setAmount] = useState('1')
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('EUR')
  const [dark, setDark] = useState(false)
  const [swapAnim, setSwapAnim] = useState(false)

  // Load theme from localStorage or system preference
  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark') {
      setDark(true)
    } else if (saved === 'light') {
      setDark(false)
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDark(true)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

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
    setSwapAnim(true)
    setTimeout(() => setSwapAnim(false), 500)
    setFrom(to)
    setTo(from)
  }

  return (
    <div
      className={`relative flex min-h-full items-center justify-center p-4 transition-colors duration-500 ${
        dark
          ? 'bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950'
          : 'bg-gradient-to-b from-slate-100 via-indigo-50 to-slate-200'
      }`}
    >
      <AuroraBackground dark={dark} />

      <main
        className={`relative w-full max-w-md overflow-hidden rounded-3xl shadow-2xl ring-1 animate-scale-in ${
          dark
            ? 'glass ring-white/10'
            : 'glass ring-black/5'
        }`}
      >
        {/* Header with gradient */}
        <header className="relative overflow-hidden px-6 py-7 sm:px-8">
          <div
            className={`absolute inset-0 animate-gradient-shift bg-[length:300%_300%] ${
              dark
                ? 'bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900'
                : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600'
            }`}
          />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm ring-1 ring-white/20`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 text-white"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white">
                  Currency Converter
                </h1>
                <p className="text-xs text-white/70">
                  Live exchange rates
                </p>
              </div>
            </div>
            <ThemeToggle dark={dark} onToggle={() => setDark((d) => !d)} />
          </div>
        </header>

        <div className="p-6 sm:p-8">
          {status === 'loading' && (
            <div
              role="status"
              className={`flex flex-col items-center gap-4 py-16 ${
                dark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              <div className="relative h-12 w-12">
                <div
                  className={`absolute inset-0 animate-spin rounded-full border-4 border-transparent ${
                    dark ? 'border-t-indigo-400' : 'border-t-indigo-600'
                  }`}
                />
                <div
                  className={`absolute inset-2 animate-spin-slow rounded-full border-4 border-transparent ${
                    dark ? 'border-b-purple-400' : 'border-b-purple-600'
                  }`}
                />
              </div>
              <span className="text-sm font-medium">Loading exchange rates…</span>
            </div>
          )}

          {status === 'error' && (
            <div
              role="alert"
              className="animate-fade-in rounded-2xl bg-red-50 p-5 text-center text-sm text-red-700 ring-1 ring-red-200 dark:bg-red-900/30 dark:text-red-300 dark:ring-red-800"
            >
              Could not load exchange rates. Please refresh to try again.
            </div>
          )}

          {status === 'ready' && rates && (
            <div className="animate-fade-in-up space-y-5">
              {/* Amount input */}
              <div>
                <label
                  htmlFor="amount"
                  className={`block text-[11px] font-semibold uppercase tracking-wider ${
                    dark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  Amount
                </label>
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
                    <FlagImage code={from} className="h-5 w-7" />
                  </span>
                  <input
                    id="amount"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className={`tnum w-full rounded-xl border px-4 py-3 pl-14 text-2xl font-bold shadow-sm transition-all focus:outline-none focus:ring-2 ${
                      dark
                        ? 'border-slate-700 bg-slate-800/80 text-white focus:border-indigo-500 focus:ring-indigo-500/30'
                        : 'border-slate-200 bg-white text-slate-900 focus:border-indigo-500 focus:ring-indigo-500/30'
                    }`}
                  />
                </div>
              </div>

              {/* From / Swap / To */}
              <div className="flex items-end gap-2">
                <CurrencySelect
                  id="from"
                  label="From"
                  value={from}
                  onChange={setFrom}
                  currencies={currencies}
                  dark={dark}
                />
                <button
                  type="button"
                  onClick={swap}
                  aria-label="Swap currencies"
                  title="Swap currencies"
                  className={`mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all hover:scale-110 active:scale-90 ${
                    swapAnim ? 'rotate-180' : ''
                  } ${
                    dark
                      ? 'border-slate-700 bg-slate-800/80 text-indigo-400 hover:bg-indigo-600 hover:text-white'
                      : 'border-slate-200 bg-white text-indigo-600 hover:bg-indigo-600 hover:text-white'
                  }`}
                  style={{ transitionDuration: '500ms' }}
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
                  dark={dark}
                />
              </div>

              {/* Result card */}
              <div
                className={`relative overflow-hidden rounded-2xl p-6 text-center ${
                  dark
                    ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 ring-1 ring-white/10'
                    : 'bg-gradient-to-br from-indigo-50 to-purple-50 ring-1 ring-indigo-100'
                }`}
              >
                <div
                  className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-30 blur-2xl ${
                    dark ? 'bg-indigo-500' : 'bg-indigo-400'
                  }`}
                />
                <p
                  className={`relative flex items-center justify-center gap-2 text-sm font-medium ${
                    dark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  <FlagImage code={from} className="h-4 w-6" />
                  <span className="tnum">{formatAmount(Number(amount) || 0)} {from} =</span>
                </p>
                <p
                  data-testid="result"
                  className="relative mt-2 flex items-center justify-center gap-2"
                >
                  <span className="tnum gradient-text text-4xl font-extrabold">
                    {formatAmount(result)}
                  </span>
                  <FlagImage code={to} className="h-5 w-7" />
                  <span
                    className={`text-lg font-bold ${
                      dark ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {to}
                  </span>
                </p>
                <div
                  className={`relative mx-auto mt-4 h-px w-3/4 ${
                    dark ? 'bg-white/10' : 'bg-slate-200'
                  }`}
                />
                <p
                  className={`tnum relative mt-3 text-xs ${
                    dark ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  1 {from} = {formatAmount(unitRate)} {to}
                </p>
              </div>

              {/* Source footer */}
              <div className="flex items-center justify-center gap-2">
                <span
                  className={`relative flex h-2 w-2 ${
                    source === 'live' ? '' : 'opacity-50'
                  }`}
                >
                  {source === 'live' && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  )}
                  <span
                    className={`relative inline-flex h-2 w-2 rounded-full ${
                      source === 'live' ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                  />
                </span>
                <p
                  className={`text-xs ${
                    dark ? 'text-slate-500' : 'text-slate-400'
                  }`}
                >
                  {source === 'live'
                    ? 'Live rates · open.er-api.com'
                    : 'Live rates unavailable · showing offline sample rates'}
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

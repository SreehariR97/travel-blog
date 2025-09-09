'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'

type Post = { id: string; title: string; country: string }

function useDebounced<T>(value: T, delay = 250) {
  const [v, setV] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setV(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return v
}

export default function GlobalSearch() {
  const [query, setQuery] = useState('')
  const debounced = useDebounced(query)
  const [results, setResults] = useState<Post[]>([])
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!debounced.trim()) {
      setResults([])
      return
    }
    let cancelled = false
    const fetchResults = async () => {
      const res = await fetch(`/api/posts?q=${encodeURIComponent(debounced)}&sortBy=createdAt`)
      if (!res.ok) return
      const data = (await res.json()) as any[]
      if (!cancelled) setResults(data.slice(0, 5).map((p) => ({ id: p.id, title: p.title, country: p.country })))
    }
    fetchResults()
    return () => {
      cancelled = true
    }
  }, [debounced])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current) return
      if (!containerRef.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('click', onClick)
    return () => window.removeEventListener('click', onClick)
  }, [])

  return (
    <div className="relative" ref={containerRef}>
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setOpen(true)
        }}
        placeholder="Search posts…"
        className="pl-3 pr-10 py-2 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-sm focus:outline-none"
      />
      <button
        onClick={() => setOpen((o) => !o)}
        className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500"
        aria-label="Toggle search results"
      >
        Go
      </button>
      {open && results.length > 0 && (
        <div className="absolute mt-2 w-80 right-0 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-900 rounded-xl shadow-lg z-50 overflow-hidden">
          <ul className="divide-y divide-gray-100 dark:divide-gray-900">
            {results.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/post/${r.id}`}
                  className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-900"
                  onClick={() => setOpen(false)}
                >
                  <span className="truncate text-sm text-gray-900 dark:text-white font-medium">{r.title}</span>
                  <span className="ml-3 text-xs text-gray-500">{r.country}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="px-4 py-2 text-xs text-gray-500">
            Showing {results.length} result{results.length === 1 ? '' : 's'}
          </div>
        </div>
      )}
    </div>
  )
}




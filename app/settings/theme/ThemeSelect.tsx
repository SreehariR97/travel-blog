'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'

export default function ThemeSelect() {
  const [value, setValue] = useState<'light' | 'dark' | 'system'>('system')

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as 'light' | 'dark' | null
    if (stored === 'light' || stored === 'dark') setValue(stored)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (value === 'system') {
      localStorage.removeItem(STORAGE_KEY)
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      root.classList.toggle('dark', systemDark)
      root.style.colorScheme = systemDark ? 'dark' : 'light'
      return
    }
    localStorage.setItem(STORAGE_KEY, value)
    root.classList.toggle('dark', value === 'dark')
    root.style.colorScheme = value === 'dark' ? 'dark' : 'light'
  }, [value])

  return (
    <div className="flex items-center gap-4">
      <label className="text-sm text-gray-600 dark:text-gray-400">Theme</label>
      <select
        value={value}
        onChange={(e) => setValue(e.target.value as any)}
        className="px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 dark:text-white"
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </div>
  )
}



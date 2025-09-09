'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const STORAGE_KEY = 'theme';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState<boolean>(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    const systemDark = typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const enabled = stored ? stored === 'dark' : systemDark;
    setIsDark(enabled);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    // Sync color-scheme for native UI
    root.style.colorScheme = isDark ? 'dark' : 'light';
    try {
      localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {}
  }, [isDark, mounted]);

  return (
    <button
      aria-label="Toggle dark mode"
      onClick={() => setIsDark((v) => !v)}
      className="group relative inline-flex items-center justify-center w-11 h-11 rounded-xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/60 backdrop-blur hover:bg-white dark:hover:bg-gray-900 transition-colors"
    >
      <Sun className={`absolute w-5 h-5 text-gray-700 transition-all ${isDark ? 'opacity-0 scale-75' : 'opacity-100 scale-100'}`} />
      <Moon className={`absolute w-5 h-5 text-gray-300 transition-all ${isDark ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`} />
    </button>
  );
}



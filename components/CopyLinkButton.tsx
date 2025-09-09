'use client'

import { useState } from 'react'

export default function CopyLinkButton({ url, className }: { url?: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  const onClick = async () => {
    try {
      const href = url || window.location.href
      await navigator.clipboard.writeText(href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {}
  }
  return (
    <button onClick={onClick} className={className || 'px-3 py-1 bg-white dark:bg-gray-950 rounded-lg text-xs hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors'}>
      {copied ? 'Copied!' : 'Copy Link'}
    </button>
  )
}




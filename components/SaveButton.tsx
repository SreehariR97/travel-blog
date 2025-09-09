'use client'

import { useEffect, useState } from 'react'
import { Bookmark, BookmarkCheck } from 'lucide-react'

const STORAGE_KEY = 'savedPosts'

function readSaved(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const arr = JSON.parse(raw)
    return Array.isArray(arr) ? (arr as string[]) : []
  } catch {
    return []
  }
}

function writeSaved(ids: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    window.dispatchEvent(new Event('saved-posts-changed'))
  } catch {}
}

export default function SaveButton({ postId, className }: { postId: string; className?: string }) {
  const [saved, setSaved] = useState<boolean>(false)

  useEffect(() => {
    setSaved(readSaved().includes(postId))
    const onChange = () => setSaved(readSaved().includes(postId))
    window.addEventListener('saved-posts-changed', onChange)
    return () => window.removeEventListener('saved-posts-changed', onChange)
  }, [postId])

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const current = new Set(readSaved())
    if (current.has(postId)) current.delete(postId)
    else current.add(postId)
    writeSaved(Array.from(current))
    setSaved((s) => !s)
  }

  return (
    <button
      onClick={toggle}
      aria-pressed={saved}
      title={saved ? 'Saved' : 'Save'}
      className={
        className ||
        'inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 dark:bg-gray-900/70 border border-gray-200 dark:border-gray-800 hover:bg-white dark:hover:bg-gray-900'
      }
    >
      {saved ? <BookmarkCheck className="w-5 h-5 text-gray-900 dark:text-white" /> : <Bookmark className="w-5 h-5 text-gray-700 dark:text-gray-300" />}
    </button>
  )
}




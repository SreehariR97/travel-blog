'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'

export default function DeletePostButton({ id }: { id: string }) {
  const router = useRouter()
  const [confirming, setConfirming] = useState(false)
  const [isPending, startTransition] = useTransition()

  const remove = async () => {
    const res = await fetch(`/api/posts/${id}`, { method: 'DELETE' })
    if (res.ok) {
      startTransition(() => router.refresh())
    }
    setConfirming(false)
  }

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <button onClick={remove} disabled={isPending} className="px-3 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50">Delete</button>
        <button onClick={() => setConfirming(false)} className="px-3 py-2 rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-900">Cancel</button>
      </div>
    )
  }

  return (
    <button onClick={() => setConfirming(true)} className="px-3 py-2 rounded-lg border text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30">Delete</button>
  )
}



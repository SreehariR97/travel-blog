import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import SubmitButton from '@/components/SubmitButton'
import ThemeSelect from './theme/ThemeSelect'
import Link from 'next/link'
import SavedFilterLink from './SavedFilterLink'
import { redirect } from 'next/navigation'

async function deleteAccount() {
  'use server'
  const session = await auth()
  if (!session?.user?.id) redirect('/auth/signin')
  await prisma.user.delete({ where: { id: session.user.id } })
  redirect('/auth/signin')
}

export default async function SettingsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/auth/signin')

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Settings</h1>

        <div className="grid gap-8">
          <section className="bg-white dark:bg-gray-950 rounded-2xl p-6 border border-gray-100 dark:border-gray-900">
            <h2 className="text-xl font-semibold mb-4">Appearance</h2>
            <ThemeSelect />
          </section>

          <section className="bg-white dark:bg-gray-950 rounded-2xl p-6 border border-gray-100 dark:border-gray-900">
            <h2 className="text-xl font-semibold mb-4">Danger zone</h2>
            <form action={deleteAccount}>
              <SubmitButton className="px-6 py-3 rounded-xl bg-red-600 text-white hover:bg-red-700" pendingText="Deleting…">Delete account</SubmitButton>
            </form>
          </section>

          <section className="bg-white dark:bg-gray-950 rounded-2xl p-6 border border-gray-100 dark:border-gray-900">
            <h2 className="text-xl font-semibold mb-4">Saved items</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Open your saved posts.</p>
            <SavedFilterLink />
          </section>
        </div>
      </div>
    </div>
  )
}



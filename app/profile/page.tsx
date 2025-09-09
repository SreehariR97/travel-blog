import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import SubmitButton from '@/components/SubmitButton'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

async function updateProfile(formData: FormData) {
  'use server'
  const session = await auth()
  if (!session?.user?.id) redirect('/auth/signin')

  const name = String(formData.get('name') || '')
  const image = String(formData.get('image') || '')

  await prisma.user.update({
    where: { id: session.user.id },
    data: { name: name || null, image: image || null },
  })
}

async function changePassword(formData: FormData) {
  'use server'
  const session = await auth()
  if (!session?.user?.id) redirect('/auth/signin')

  const current = String(formData.get('current') || '')
  const next = String(formData.get('next') || '')
  if (!current || !next) return

  const user = await prisma.user.findUnique({ where: { id: session.user.id } })
  if (!user) return

  const bcrypt = (await import('bcryptjs')).default
  const ok = await bcrypt.compare(current, user.password)
  if (!ok) return

  const hashed = await bcrypt.hash(next, 10)
  await prisma.user.update({ where: { id: user.id }, data: { password: hashed } })
}

export default async function ProfilePage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/auth/signin')

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { email: true, name: true, image: true, createdAt: true },
  })

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Profile</h1>

        <div className="grid gap-8">
          <section className="bg-white dark:bg-gray-950 rounded-2xl p-6 border border-gray-100 dark:border-gray-900">
            <h2 className="text-xl font-semibold mb-4">Your info</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Email: {user?.email}</p>
            <form action={updateProfile} className="space-y-4">
              <div>
                <label className="block text-sm mb-1">Name</label>
                <input
                  name="name"
                  defaultValue={user?.name || ''}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Avatar URL</label>
                <input
                  name="image"
                  defaultValue={user?.image || ''}
                  placeholder="https://…"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 dark:text-white"
                />
              </div>
              <SubmitButton>Save changes</SubmitButton>
            </form>
          </section>

          <section className="bg-white dark:bg-gray-950 rounded-2xl p-6 border border-gray-100 dark:border-gray-900">
            <h2 className="text-xl font-semibold mb-4">Change password</h2>
            <form action={changePassword} className="space-y-4 max-w-md">
              <div>
                <label className="block text-sm mb-1">Current password</label>
                <input name="current" type="password" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 dark:text-white" />
              </div>
              <div>
                <label className="block text-sm mb-1">New password</label>
                <input name="next" type="password" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 dark:text-white" />
              </div>
              <SubmitButton pendingText="Updating…">Update password</SubmitButton>
            </form>
          </section>
        </div>
      </div>
    </div>
  )
}



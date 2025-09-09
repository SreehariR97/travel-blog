import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import DeletePostButton from './DeletePostButton'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function MyPostsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/auth/signin')

  const posts = await prisma.post.findMany({
    where: { authorId: session.user.id },
    orderBy: { createdAt: 'desc' },
    select: { id: true, title: true, createdAt: true },
  })

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">My Posts</h1>
        {posts.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400">You have not published any posts yet.</p>
        ) : (
          <ul className="space-y-4">
            {posts.map((p) => (
              <li key={p.id} className="flex items-center justify-between bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-900 rounded-xl p-4">
                <div>
                  <Link href={`/post/${p.id}`} className="font-medium text-gray-900 dark:text-white hover:underline">
                    {p.title}
                  </Link>
                  <p className="text-sm text-gray-500">{new Date(p.createdAt).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Link href={`/post/${p.id}/edit`} className="px-3 py-2 rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-900">Edit</Link>
                  <DeletePostButton id={p.id} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}



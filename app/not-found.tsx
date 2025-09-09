import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950 px-4">
      <div className="text-center max-w-lg">
        <div className="text-7xl font-extrabold gradient-text mb-4">404</div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Page not found</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">The page you are looking for doesn’t exist or has been moved.</p>
        <Link href="/" className="px-6 py-3 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">Go home</Link>
      </div>
    </div>
  )
}




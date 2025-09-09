import { prisma } from '@/lib/prisma';
import Image from 'next/image';
import Link from 'next/link';
import SaveButton from '@/components/SaveButton';
import { format } from 'date-fns';
import { Calendar, MapPin, Search } from 'lucide-react';

type SearchParams = {
  country?: string;
  sortBy?: 'date' | 'createdAt';
  page?: string;
  q?: string;
  ids?: string;
};

export default async function TripsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const country = params.country && params.country !== 'all' ? params.country : undefined;
  const sortBy = (params.sortBy as 'date' | 'createdAt') || 'date';
  const page = Math.max(parseInt(params.page || '1', 10) || 1, 1);
  const pageSize = 9;
  const q = params.q?.trim();
  const ids = params.ids?.trim();

  const where = {
    ...(country ? { country } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: 'insensitive' as const } },
            { content: { contains: q, mode: 'insensitive' as const } },
          ],
        }
      : {}),
    ...(ids ? { id: { in: ids.split(',').map((s) => s.trim()).filter(Boolean) } } : {}),
  } as const;

  const orderBy = sortBy === 'date' ? { visitedDate: 'desc' as const } : { createdAt: 'desc' as const };

  const [total, posts, countries] = await Promise.all([
    prisma.post.count({ where }),
    prisma.post.findMany({
      where,
      orderBy,
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: {
        author: {
          select: { id: true, name: true, email: true },
        },
      },
    }),
    prisma.post.groupBy({ by: ['country'] }),
  ]);

  const totalPages = Math.max(Math.ceil(total / pageSize), 1);
  const uniqueCountries = countries.map((c) => c.country).sort();

  const buildQuery = (overrides: Partial<SearchParams>) => {
    const next = new URLSearchParams();
    if (overrides.country ?? country) next.set('country', (overrides.country ?? country) || 'all');
    if (overrides.sortBy ?? sortBy) next.set('sortBy', (overrides.sortBy ?? sortBy) as string);
    if (overrides.q ?? q) next.set('q', (overrides.q ?? q) as string);
    if (overrides.ids ?? ids) next.set('ids', (overrides.ids ?? ids) as string);
    next.set('page', String(overrides.page ?? page));
    return `?${next.toString()}`;
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-5xl font-extrabold mb-8 gradient-text">All Trips</h1>

        {/* Filters */}
        <form className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 mb-10 grid grid-cols-1 md:grid-cols-4 gap-4 gradient-border" action="/trips" method="get">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
            <select
              name="country"
              defaultValue={country || 'all'}
              className="w-full px-4 py-3 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-950 dark:text-white"
            >
              <option value="all">All</option>
              {uniqueCountries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort by</label>
            <select name="sortBy" defaultValue={sortBy} className="w-full px-4 py-3 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-950 dark:text-white">
              <option value="date">Visit Date</option>
              <option value="createdAt">Published</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <input
                type="text"
                name="q"
                defaultValue={q || ''}
                placeholder="Find destinations or stories..."
                className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-950 dark:text-white"
              />
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <input type="hidden" name="page" value="1" />
          <div className="md:col-span-4 flex justify-end">
            <button className="btn-primary" type="submit">Apply</button>
          </div>
        </form>

        {/* Grid */}
        {posts.length === 0 ? (
          <div className="text-center text-gray-600 dark:text-gray-400 py-20">No trips found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => {
              const images = post.images as unknown as string[] | null;
              return (
                <Link key={post.id} href={`/post/${post.id}`} className="group card-hover card-sheen gradient-border bg-white dark:bg-gray-950 rounded-2xl overflow-hidden shadow-lg">
                  <div className="relative h-56 bg-gray-100 overflow-hidden">
                    {images && images.length > 0 ? (
                      <Image src={images[0]} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-400">
                        <MapPin className="w-10 h-10" />
                      </div>
                    )}
                    <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/70 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-sm font-medium text-gray-900">{post.country}</span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <SaveButton postId={post.id} />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">{post.title}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>{format(new Date(post.visitedDate), 'MMMM yyyy')}</span>
                      </div>
                      {post.author && (
                        <div className="flex items-center">
                          <div className="w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs mr-2">
                            {(post.author.name?.[0] || post.author.email[0]).toUpperCase()}
                          </div>
                          <span className="text-gray-600 dark:text-gray-300 font-medium">{post.author.name || post.author.email.split('@')[0]}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-center gap-3 mt-10">
          <Link
            href={buildQuery({ page: String(Math.max(page - 1, 1)) })}
            className={`px-4 py-2 rounded-lg border ${page <= 1 ? 'pointer-events-none opacity-50' : 'hover:bg-gray-50'}`}
          >
            Previous
          </Link>
          <span className="text-gray-600 dark:text-gray-300">Page {page} of {totalPages}</span>
          <Link
            href={buildQuery({ page: String(Math.min(page + 1, totalPages)) })}
            className={`px-4 py-2 rounded-lg border ${page >= totalPages ? 'pointer-events-none opacity-50' : 'hover:bg-gray-50'}`}
          >
            Next
          </Link>
        </div>
      </div>
    </div>
  );
}



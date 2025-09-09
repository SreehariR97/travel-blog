import { prisma } from '@/lib/prisma';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { Calendar, MapPin, ArrowLeft, Edit, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { auth } from '@/lib/auth';
import Comments from './Comments';
import SaveButton from '@/components/SaveButton';
import CopyLinkButton from '@/components/CopyLinkButton';

async function getPost(id: string) {
  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
        }
      }
    }
  });
  
  if (!post) {
    notFound();
  }
  
  return post;
}

export default async function PostDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPost(id);
  const session = await auth();
  const images = post.images as string[];
  const isAuthor = session?.user?.id === post.author.id;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Stories
          </Link>
        </div>

        <article className="bg-white dark:bg-gray-950 rounded-3xl shadow-xl overflow-hidden gradient-border">
          {images && images.length > 0 && (
            <div className="relative h-96 lg:h-[500px] bg-gray-200">
              <Image
                src={images[0]}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute top-4 right-4">
                <SaveButton postId={id} />
              </div>
            </div>
          )}

          <div className="p-8 sm:p-12">
            <div className="flex justify-between items-start mb-8">
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight gradient-text">
                {post.title}
              </h1>
              {isAuthor && (
                <Link
                  href={`/post/${id}/edit`}
                  className="inline-flex items-center px-6 py-3 bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-200 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors font-medium"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Post
                </Link>
              )}
            </div>

            {/* Author and Meta Info */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 mb-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center">
                    {post.author.name?.[0]?.toUpperCase() || post.author.email[0]?.toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-lg">
                      {post.author.name || post.author.email.split('@')[0]}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">Travel Storyteller</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 text-gray-500 dark:text-gray-400">
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2" />
                    <span className="text-lg font-medium">{post.country}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    <span className="text-lg">{format(new Date(post.visitedDate), 'MMMM d, yyyy')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Story Content */}
            <div className="prose prose-lg max-w-none mb-12">
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>

            {/* Photo Gallery */}
            {images && images.length > 1 && (
              <div className="mb-12">
                <h2 className="text-3xl font-extrabold gradient-text mb-8">Photo Gallery</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {images.slice(1).map((image, index) => (
                    <div key={index} className="relative h-64 bg-gray-200 rounded-2xl overflow-hidden group">
                      <Image
                        src={image}
                        alt={`${post.title} - Photo ${index + 2}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Post Footer */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 text-gray-600 dark:text-gray-400">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    Published on {format(new Date(post.createdAt), 'MMMM d, yyyy')}
                  </p>
                  {post.updatedAt !== post.createdAt && (
                    <p className="text-sm mt-1">
                      Last updated on {format(new Date(post.updatedAt), 'MMMM d, yyyy')}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm">Share this story</p>
                  <div className="flex gap-2 mt-2">
                    <CopyLinkButton />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Comments Section */}
        <Comments postId={id} />
      </div>
    </div>
  );
}
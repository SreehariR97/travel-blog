import { prisma } from '@/lib/prisma';
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { Calendar, MapPin, ArrowRight, Compass, Heart } from "lucide-react";
import SaveButton from '@/components/SaveButton';

async function getLatestPosts() {
  const posts = await prisma.post.findMany({
    orderBy: {
      visitedDate: 'desc',
    },
    take: 6,
  });
  return posts;
}

export default async function Home() {
  const posts = await getLatestPosts();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden mesh-bg">
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="space-y-8">
            {/* Main headline */}
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-none tracking-tight">
              <span className="gradient-text">Explore.</span>
              <br />
              <span className="text-gray-900 dark:text-white">Write.</span>
              <br />
              <span className="text-gray-500 dark:text-gray-400">Inspire.</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-2xl sm:text-3xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed">
              Discover the world through authentic stories. Share your journey and inspire others to explore.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
              <Link
                href="/trips"
                className="btn-primary flex items-center gap-3 group"
              >
                Start Exploring
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                href="/new"
                className="btn-secondary flex items-center gap-3"
              >
                <Compass className="w-5 h-5" />
                Share Your Journey
              </Link>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" />
      </section>

      {/* Latest Stories Section */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <div className="max-w-md mx-auto">
                <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-8">
                  <MapPin className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">No stories yet</h3>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                  Be the first to share your travel adventure.
                </p>
                <Link
                  href="/new"
                  className="btn-primary"
                >
                  Create Your First Story
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Section header */}
              <div className="text-center mb-16">
                <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
                  Latest Adventures
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                  Fresh stories from around the world, shared by fellow travelers.
                </p>
              </div>

              {/* Posts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post: any) => {
                  const images = post.images as string[];
                  return (
                    <Link
                      key={post.id}
                      href={`/post/${post.id}`}
                      className="group card-hover card-sheen gradient-border bg-white dark:bg-gray-950 rounded-2xl overflow-hidden shadow-lg"
                    >
                      <div className="relative h-64 bg-gray-100 overflow-hidden">
                        {images && images.length > 0 ? (
                          <Image
                            src={images[0]}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full text-gray-400">
                            <MapPin className="w-12 h-12" />
                          </div>
                        )}
                        
                        {/* Country badge */}
                        <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/70 backdrop-blur-sm px-3 py-1 rounded-full">
                          <span className="text-sm font-medium text-gray-900">{post.country}</span>
                        </div>
                        {/* Save button */}
                        <div className="absolute top-4 right-4">
                          <SaveButton postId={post.id} />
                        </div>
                      </div>
                      
                      <div className="p-8">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
                          {post.title}
                        </h3>
                        
                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2" />
                            <span>{format(new Date(post.visitedDate), 'MMMM yyyy')}</span>
                          </div>
                          {post.author && (
                            <div className="flex items-center">
                              <div className="w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs mr-2">
                                {post.author.name?.[0]?.toUpperCase() || post.author.email[0]?.toUpperCase()}
                              </div>
                              <span className="text-gray-600 font-medium">
                                {post.author.name || post.author.email.split('@')[0]}
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <p className="text-gray-600 dark:text-gray-300 line-clamp-3 leading-relaxed">
                          {post.content}
                        </p>
                        
                        <div className="flex items-center mt-6 text-gray-900 dark:text-gray-100 font-medium group-hover:text-gray-600 dark:group-hover:text-gray-300">
                          Read Story
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* View all button */}
              <div className="text-center mt-16">
                <Link
                  href="/trips"
                  className="btn-secondary"
                >
                  View All Stories
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

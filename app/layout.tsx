import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import Script from "next/script";
import { Home, PlusCircle, Map, Menu, X } from "lucide-react";
import SessionProvider from "@/components/SessionProvider";
import UserMenu from "@/components/UserMenu";
import ThemeToggle from "@/components/ThemeToggle";
import GlobalSearch from "@/components/GlobalSearch";

export const metadata: Metadata = {
  title: "Travel Stories",
  description: "Explore. Write. Inspire. A modern travel blog experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning={true}>
      <body className="bg-white dark:bg-gray-950 font-system antialiased text-gray-900 dark:text-gray-100" suppressHydrationWarning={true}>
        {/* Prevent theme flash */}
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{var d=document.documentElement; d.classList.remove('dark'); var s=localStorage.getItem('theme'); var m=window.matchMedia('(prefers-color-scheme: dark)').matches; if((!s&&m)||s==='dark'){ d.classList.add('dark'); } d.style.colorScheme = d.classList.contains('dark') ? 'dark' : 'light'; }catch(e){}`}
        </Script>
        <SessionProvider>
          <div className="min-h-screen flex flex-col">
            {/* Navigation */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-950/70 backdrop-blur-xl border-b border-gray-100 dark:border-gray-900">
              <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
                  {/* Logo */}
                  <Link 
                    href="/" 
                    className="text-xl font-semibold text-gray-900 dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-300"
                  >
                    Travel Stories
                  </Link>
                  
                   {/* Desktop Navigation */}
                  <div className="hidden md:flex items-center space-x-12">
                    <nav className="flex items-center space-x-8">
                      <Link
                        href="/"
                        className="text-gray-900 dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-300 font-medium"
                      >
                        Home
                      </Link>
                      <Link
                        href="/trips"
                        className="text-gray-900 dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-300 font-medium"
                      >
                        Trips
                      </Link>
                       <GlobalSearch />
                      <Link
                        href="/new"
                        className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-all duration-300 font-medium dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
                      >
                        New Post
                      </Link>
                    </nav>
                    
                    {/* User Menu */}
                    <div className="flex items-center gap-3">
                      <ThemeToggle />
                      <UserMenu />
                    </div>
                  </div>

                  {/* Mobile menu button */}
                  <button className="md:hidden p-2 text-gray-900 dark:text-white">
                    <Menu className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </header>

            {/* Main content with padding for fixed header */}
            <main className="flex-1 pt-16">
              {children}
            </main>

          {/* Footer */}
          <footer className="bg-gray-900 text-white dark:bg-gray-950 dark:text-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                  <h3 className="text-2xl font-semibold mb-4">Travel Stories</h3>
                  <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                    Explore the world through authentic travel experiences. 
                    Share your journey and inspire others to discover new destinations.
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4 text-gray-300">Explore</h4>
                  <ul className="space-y-2">
                    <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Latest Stories</Link></li>
                    <li><Link href="/trips" className="text-gray-400 hover:text-white transition-colors">All Destinations</Link></li>
                    <li><Link href="/new" className="text-gray-400 hover:text-white transition-colors">Share Your Trip</Link></li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-4 text-gray-300">Connect</h4>
                  <ul className="space-y-2">
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-white transition-colors">YouTube</a></li>
                  </ul>
                </div>
              </div>
              
              <div className="border-t border-gray-800 mt-12 pt-8 text-center">
                <p className="text-gray-400">
                  © 2024 Travel Stories. Designed with passion for wanderers.
                </p>
              </div>
            </div>
          </footer>
          </div>
        </SessionProvider>
      </body>
    </html>
  );
}

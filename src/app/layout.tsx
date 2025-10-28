import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Dummy Data Blog',
  description: 'Blog with dummy data built with Next.js 13+, TypeScript, and Tailwind CSS',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">

        {/* Navigation Bar */}
        <header className="bg-white shadow-md fixed w-full top-0 z-10">
          <nav className="max-w-5xl mx-auto flex items-center justify-between p-4">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              My Blog
            </Link>

            <ul className="flex gap-6 text-gray-700">
              <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
              <li><Link href="#" className="hover:text-blue-600">About</Link></li>
              <li><Link href="#" className="hover:text-blue-600">Contact</Link></li>
            </ul>
          </nav>
        </header>

        {/* Main Content */}
        <main className="max-w-5xl mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-200 text-center py-4 bottom-0 w-full">
          <p className="text-gray-600">Iyanuoluwa Pelumi @ Dummy Data Blog. All rights reserved.</p>
        </footer>
      </body>
    </html>
  )
}
